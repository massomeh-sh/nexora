const asyncHandler = require('express-async-handler');
const Cart = require('../models/Cart');
const Order = require('../models/Order');
const Product = require('../models/Product');
const mongoose = require('mongoose');
const { removeFiles } = require('../middleware/reviewUpload');
const Counter = require('../models/Counter');

// ---------------------------------------------------------------------------
// تنظیمات ثابت (باید با فرانت CheckoutPage.tsx یکی باشه)
// ---------------------------------------------------------------------------
const FREE_SHIPPING_THRESHOLD = 1000000; // بالای ۱ میلیون تومان ارسال عادی رایگانه

const PAYMENT_METHODS = ['zarinpal', 'cash_on_delivery']; // همان enum مدل Order

const PROVINCES = [
    'آذربایجان شرقی', 'آذربایجان غربی', 'اردبیل', 'اصفهان', 'البرز', 'ایلام',
    'بوشهر', 'تهران', 'چهارمحال و بختیاری', 'خراسان جنوبی', 'خراسان رضوی',
    'خراسان شمالی', 'خوزستان', 'زنجان', 'سمنان', 'سیستان و بلوچستان', 'فارس',
    'قزوین', 'قم', 'کردستان', 'کرمان', 'کرمانشاه', 'کهگیلویه و بویراحمد',
    'گلستان', 'گیلان', 'لرستان', 'مازندران', 'مرکزی', 'هرمزگان', 'همدان', 'یزد',
];

const getCartVariantId = (item) => item.variantId || null;

const getVariantColor = (variant) => ({
    color: variant.colorName || '',
    colorCode: variant.colorHex || '',
});


// شماره‌ی سفارش پشت‌سرهم و اتمیک (از ۱۰۰۰۰۱ شروع می‌شه)
const getNextOrderNumber = async () => {
    const counter = await Counter.findOneAndUpdate(
        { _id: 'order' },
        { $inc: { seq: 1 } },
        { new: true, upsert: true }
    );
    return 100000 + counter.seq;
};

// برگرداندن موجودی: اگر آیتم واریانت دارد از موجودی همان رنگ، وگرنه از موجودی کل محصول
const restoreStock = async (reserved) => {
    await Promise.all(
        reserved.map((r) =>
            r.variantId
                ? Product.updateOne(
                    { _id: r.product, 'variants._id': r.variantId },
                    { $inc: { 'variants.$.stock': r.quantity } }
                )
                : Product.updateOne({ _id: r.product }, { $inc: { stock: r.quantity } })
        )
    );
};


const getEffectivePrice = (product) =>
    product.discountPrice > 0 ? product.discountPrice : product.price;

// قیمت ارسال همیشه سمت سرور حساب می‌شه، نه از ورودی کاربر
const calcShippingPrice = (itemsPrice) =>
    itemsPrice > FREE_SHIPPING_THRESHOLD ? 0 : 120_000;

// ---------------------------------------------------------------------------
// اعتبارسنجی ورودی چک‌اوت
// ---------------------------------------------------------------------------
const toLatinDigits = (s) =>
    s
        .replace(/[۰-۹]/g, (d) => String('۰۱۲۳۴۵۶۷۸۹'.indexOf(d)))
        .replace(/[٠-٩]/g, (d) => String('٠١٢٣٤٥٦٧٨٩'.indexOf(d)));

const isText = (v) => typeof v === 'string';

// خروجی: { error } یا { data } ؛ فقط فیلدهای مجاز ذخیره می‌شن
const validateCheckoutBody = (body) => {
    const { shippingAddress: a, paymentMethod, note = '' } = body || {};

    if (!a || typeof a !== 'object' || Array.isArray(a)) {
        return { error: 'آدرس ارسال الزامی است' };
    }

    const fullName = isText(a.fullName) ? a.fullName.trim() : '';
    const receiverPhone = isText(a.receiverPhone) ? toLatinDigits(a.receiverPhone).trim() : '';
    const province = isText(a.province) ? a.province.trim() : '';
    const city = isText(a.city) ? a.city.trim() : '';
    const postalCode = isText(a.postalCode) ? toLatinDigits(a.postalCode).trim() : '';
    const address = isText(a.address) ? a.address.trim() : '';

    if (fullName.length < 3 || fullName.length > 60) return { error: 'نام و نام خانوادگی معتبر نیست' };
    if (!/^(\+98|0)?9\d{9}$/.test(receiverPhone)) return { error: 'شماره موبایل معتبر نیست' };
    if (!PROVINCES.includes(province)) return { error: 'استان معتبر نیست' };
    if (city.length < 2 || city.length > 50) return { error: 'شهر معتبر نیست' };
    if (!/^\d{9,10}$/.test(postalCode)) return { error: 'کد پستی باید 9 یا 10 رقم باشد' };
    if (address.length < 10 || address.length > 300) return { error: 'آدرس باید بین ۱۰ تا ۳۰۰ کاراکتر باشد' };

    if (!isText(paymentMethod) || !PAYMENT_METHODS.includes(paymentMethod)) {
        return { error: 'روش پرداخت معتبر نیست' };
    }
    if (!isText(note) || note.length > 200) return { error: 'توضیحات سفارش حداکثر ۲۰۰ کاراکتر است' };

    return {
        data: {
            shippingAddress: { fullName, receiverPhone, province, city, postalCode, address },
            paymentMethod,
            note: note.trim(),
        },
    };
};

// برگردوندن آیتم‌های سبد در صورت شکست ثبت سفارش
const restoreCart = async (userId, items) => {
    if (!items.length) return;
    await Cart.updateOne(
        { user: userId },
        { $push: { items: { $each: items } } }
    );
};

// @desc    ثبت سفارش جدید بر اساس سبد خرید فعلی
// @route   POST /api/orders
// @access  Private
// body:    { shippingAddress: { fullName, receiverPhone, province, city, postalCode, address },
//            paymentMethod: 'zarinpal' | 'cash_on_delivery', note? }
const createOrder = asyncHandler(async (req, res) => {
    const { error: validationError, data: checkout } = validateCheckoutBody(req.body);
    if (validationError) {
        res.status(400);
        throw new Error(validationError);
    }
    const { shippingAddress, paymentMethod, note } = checkout;

    const cart = await Cart.findOneAndUpdate(
        { user: req.user._id, 'items.0': { $exists: true } },
        { $set: { items: [] } },
        { new: false }
    ).populate('items.product');

    if (!cart) {
        res.status(400);
        throw new Error('سبد خرید شما خالی است');
    }

    const originalItems = cart.items.map((item) => {
        const plain = item.toObject();
        return { ...plain, product: item.product?._id || plain.product };
    });

    const reserved = [];

    try {
        if (cart.items.some((item) => !item.product)) {
            res.status(400);
            throw new Error('یکی از محصولات سبد خرید دیگر موجود نیست');
        }

        const orderItems = cart.items.map((item) => {
            const product = item.product;
            const variantId = getCartVariantId(item);


            let variant = null;
            if (variantId) {
                variant = product.variants?.find(
                    (v) => v._id.toString() === variantId.toString()
                );
                if (!variant) {
                    res.status(400);
                    throw new Error(`رنگ انتخاب‌شده برای «${product.name}» دیگر موجود نیست`);
                }
            }

            return {
                product: product._id,
                variantId: variant ? variant._id : undefined,
                ...(variant ? getVariantColor(variant) : {}),
                name: product.name,
                brand: product.brand || '',
                image: variant?.images?.[0] || product.images?.[0] || '',
                quantity: item.quantity,
                price: getEffectivePrice(product),
                originalPrice: product.price,

            };
        });

        // کم کردن موجودی (atomic): از موجودی رنگ انتخاب‌شده، یا از موجودی کل اگر محصول رنگ ندارد
        for (const item of cart.items) {
            const variantId = getCartVariantId(item);

            const result = variantId
                ? await Product.updateOne(
                    {
                        _id: item.product._id,
                        variants: {
                            $elemMatch: { _id: variantId, stock: { $gte: item.quantity } },
                        },
                    },
                    { $inc: { 'variants.$.stock': -item.quantity } }
                )
                : await Product.updateOne(
                    { _id: item.product._id, stock: { $gte: item.quantity } },
                    { $inc: { stock: -item.quantity } }
                );

            if (result.modifiedCount === 0) {
                res.status(400);
                throw new Error(`موجودی محصول «${item.product.name}» کافی نیست`);
            }

            reserved.push({
                product: item.product._id,
                variantId: variantId || undefined,
                quantity: item.quantity,
            });
        }

        const itemsPrice = orderItems.reduce(
            (acc, item) => acc + item.price * item.quantity,
            0
        );
        const shippingPrice = calcShippingPrice(itemsPrice);
        const totalPrice = itemsPrice + shippingPrice;


        const orderNumber = await getNextOrderNumber();

        const order = await Order.create({
            user: req.user._id,
            orderNumber,
            items: orderItems,
            shippingAddress,
            paymentMethod,
            note,
            itemsPrice,
            shippingPrice,
            totalPrice,
        });


        res.status(201).json({ success: true, data: order });
    } catch (error) {
        await restoreStock(reserved).catch((e) =>
            console.error('restoreStock failed:', e)
        );
        await restoreCart(req.user._id, originalItems).catch((e) =>
            console.error('restoreCart failed:', e)
        );
        throw error;
    }
});

// @route   GET /api/orders/my
// @access  Private
const getMyOrders = asyncHandler(async (req, res) => {
    const noNumber = { $or: [{ orderNumber: { $exists: false } }, { orderNumber: null }] };

    // سفارش‌های قدیمی بدون شماره، همین‌جا یک‌بار شماره می‌گیرند
    const missing = await Order.find({ user: req.user._id, ...noNumber })
        .sort({ createdAt: 1 })
        .select('_id');

    for (const o of missing) {
        const asyncHandler = require('express-async-handler');
        const Cart = require('../models/Cart');
        const Order = require('../models/Order');
        const Product = require('../models/Product');
        const mongoose = require('mongoose');
        const { removeFiles } = require('../middleware/reviewUpload');
        const Counter = require('../models/Counter');

        // ---------------------------------------------------------------------------
        // تنظیمات ثابت (باید با فرانت CheckoutPage.tsx یکی باشه)
        // ---------------------------------------------------------------------------
        const FREE_SHIPPING_THRESHOLD = 1000000; // بالای ۱ میلیون تومان ارسال عادی رایگانه

        const PAYMENT_METHODS = ['zarinpal', 'cash_on_delivery']; // همان enum مدل Order

        const PROVINCES = [
            'آذربایجان شرقی', 'آذربایجان غربی', 'اردبیل', 'اصفهان', 'البرز', 'ایلام',
            'بوشهر', 'تهران', 'چهارمحال و بختیاری', 'خراسان جنوبی', 'خراسان رضوی',
            'خراسان شمالی', 'خوزستان', 'زنجان', 'سمنان', 'سیستان و بلوچستان', 'فارس',
            'قزوین', 'قم', 'کردستان', 'کرمان', 'کرمانشاه', 'کهگیلویه و بویراحمد',
            'گلستان', 'گیلان', 'لرستان', 'مازندران', 'مرکزی', 'هرمزگان', 'همدان', 'یزد',
        ];

        const getCartVariantId = (item) => item.variantId || null;

        const getVariantColor = (variant) => ({
            color: variant.colorName || '',
            colorCode: variant.colorHex || '',
        });


        // شماره‌ی سفارش پشت‌سرهم و اتمیک (از ۱۰۰۰۰۱ شروع می‌شه)
        const getNextOrderNumber = async () => {
            const counter = await Counter.findOneAndUpdate(
                { _id: 'order' },
                { $inc: { seq: 1 } },
                { new: true, upsert: true }
            );
            return 100000 + counter.seq;
        };

        // برگرداندن موجودی: اگر آیتم واریانت دارد از موجودی همان رنگ، وگرنه از موجودی کل محصول
        const restoreStock = async (reserved) => {
            await Promise.all(
                reserved.map((r) =>
                    r.variantId
                        ? Product.updateOne(
                            { _id: r.product, 'variants._id': r.variantId },
                            { $inc: { 'variants.$.stock': r.quantity } }
                        )
                        : Product.updateOne({ _id: r.product }, { $inc: { stock: r.quantity } })
                )
            );
        };


        const getEffectivePrice = (product) =>
            product.discountPrice > 0 ? product.discountPrice : product.price;

        // قیمت ارسال همیشه سمت سرور حساب می‌شه، نه از ورودی کاربر
        const calcShippingPrice = (itemsPrice) =>
            itemsPrice > FREE_SHIPPING_THRESHOLD ? 0 : 120_000;

        // ---------------------------------------------------------------------------
        // اعتبارسنجی ورودی چک‌اوت
        // ---------------------------------------------------------------------------
        const toLatinDigits = (s) =>
            s
                .replace(/[۰-۹]/g, (d) => String('۰۱۲۳۴۵۶۷۸۹'.indexOf(d)))
                .replace(/[٠-٩]/g, (d) => String('٠١٢٣٤٥٦٧٨٩'.indexOf(d)));

        const isText = (v) => typeof v === 'string';

        // خروجی: { error } یا { data } ؛ فقط فیلدهای مجاز ذخیره می‌شن
        const validateCheckoutBody = (body) => {
            const { shippingAddress: a, paymentMethod, note = '' } = body || {};

            if (!a || typeof a !== 'object' || Array.isArray(a)) {
                return { error: 'آدرس ارسال الزامی است' };
            }

            const fullName = isText(a.fullName) ? a.fullName.trim() : '';
            const receiverPhone = isText(a.receiverPhone) ? toLatinDigits(a.receiverPhone).trim() : '';
            const province = isText(a.province) ? a.province.trim() : '';
            const city = isText(a.city) ? a.city.trim() : '';
            const postalCode = isText(a.postalCode) ? toLatinDigits(a.postalCode).trim() : '';
            const address = isText(a.address) ? a.address.trim() : '';

            if (fullName.length < 3 || fullName.length > 60) return { error: 'نام و نام خانوادگی معتبر نیست' };
            if (!/^(\+98|0)?9\d{9}$/.test(receiverPhone)) return { error: 'شماره موبایل معتبر نیست' };
            if (!PROVINCES.includes(province)) return { error: 'استان معتبر نیست' };
            if (city.length < 2 || city.length > 50) return { error: 'شهر معتبر نیست' };
            if (!/^\d{9,10}$/.test(postalCode)) return { error: 'کد پستی باید 9 یا 10 رقم باشد' };
            if (address.length < 10 || address.length > 300) return { error: 'آدرس باید بین ۱۰ تا ۳۰۰ کاراکتر باشد' };

            if (!isText(paymentMethod) || !PAYMENT_METHODS.includes(paymentMethod)) {
                return { error: 'روش پرداخت معتبر نیست' };
            }
            if (!isText(note) || note.length > 200) return { error: 'توضیحات سفارش حداکثر ۲۰۰ کاراکتر است' };

            return {
                data: {
                    shippingAddress: { fullName, receiverPhone, province, city, postalCode, address },
                    paymentMethod,
                    note: note.trim(),
                },
            };
        };

        // برگردوندن آیتم‌های سبد در صورت شکست ثبت سفارش
        const restoreCart = async (userId, items) => {
            if (!items.length) return;
            await Cart.updateOne(
                { user: userId },
                { $push: { items: { $each: items } } }
            );
        };

        // @desc    ثبت سفارش جدید بر اساس سبد خرید فعلی
        // @route   POST /api/orders
        // @access  Private
        // body:    { shippingAddress: { fullName, receiverPhone, province, city, postalCode, address },
        //            paymentMethod: 'zarinpal' | 'cash_on_delivery', note? }
        const createOrder = asyncHandler(async (req, res) => {
            const { error: validationError, data: checkout } = validateCheckoutBody(req.body);
            if (validationError) {
                res.status(400);
                throw new Error(validationError);
            }
            const { shippingAddress, paymentMethod, note } = checkout;

            const cart = await Cart.findOneAndUpdate(
                { user: req.user._id, 'items.0': { $exists: true } },
                { $set: { items: [] } },
                { new: false }
            ).populate('items.product');

            if (!cart) {
                res.status(400);
                throw new Error('سبد خرید شما خالی است');
            }

            const originalItems = cart.items.map((item) => {
                const plain = item.toObject();
                return { ...plain, product: item.product?._id || plain.product };
            });

            const reserved = [];

            try {
                if (cart.items.some((item) => !item.product)) {
                    res.status(400);
                    throw new Error('یکی از محصولات سبد خرید دیگر موجود نیست');
                }

                const orderItems = cart.items.map((item) => {
                    const product = item.product;
                    const variantId = getCartVariantId(item);


                    let variant = null;
                    if (variantId) {
                        variant = product.variants?.find(
                            (v) => v._id.toString() === variantId.toString()
                        );
                        if (!variant) {
                            res.status(400);
                            throw new Error(`رنگ انتخاب‌شده برای «${product.name}» دیگر موجود نیست`);
                        }
                    }

                    return {
                        product: product._id,
                        variantId: variant ? variant._id : undefined,
                        ...(variant ? getVariantColor(variant) : {}),
                        name: product.name,
                        brand: product.brand || '',
                        image: variant?.images?.[0] || product.images?.[0] || '',
                        quantity: item.quantity,
                        price: getEffectivePrice(product),
                        originalPrice: product.price,

                    };
                });

                // کم کردن موجودی (atomic): از موجودی رنگ انتخاب‌شده، یا از موجودی کل اگر محصول رنگ ندارد
                for (const item of cart.items) {
                    const variantId = getCartVariantId(item);

                    const result = variantId
                        ? await Product.updateOne(
                            {
                                _id: item.product._id,
                                variants: {
                                    $elemMatch: { _id: variantId, stock: { $gte: item.quantity } },
                                },
                            },
                            { $inc: { 'variants.$.stock': -item.quantity } }
                        )
                        : await Product.updateOne(
                            { _id: item.product._id, stock: { $gte: item.quantity } },
                            { $inc: { stock: -item.quantity } }
                        );

                    if (result.modifiedCount === 0) {
                        res.status(400);
                        throw new Error(`موجودی محصول «${item.product.name}» کافی نیست`);
                    }

                    reserved.push({
                        product: item.product._id,
                        variantId: variantId || undefined,
                        quantity: item.quantity,
                    });
                }

                const itemsPrice = orderItems.reduce(
                    (acc, item) => acc + item.price * item.quantity,
                    0
                );
                const shippingPrice = calcShippingPrice(itemsPrice);
                const totalPrice = itemsPrice + shippingPrice;


                const orderNumber = await getNextOrderNumber();

                const order = await Order.create({
                    user: req.user._id,
                    orderNumber,
                    items: orderItems,
                    shippingAddress,
                    paymentMethod,
                    note,
                    itemsPrice,
                    shippingPrice,
                    totalPrice,
                });


                res.status(201).json({ success: true, data: order });
            } catch (error) {
                await restoreStock(reserved).catch((e) =>
                    console.error('restoreStock failed:', e)
                );
                await restoreCart(req.user._id, originalItems).catch((e) =>
                    console.error('restoreCart failed:', e)
                );
                throw error;
            }
        });

        // @route   GET /api/orders/my
        // @access  Private
        const getMyOrders = asyncHandler(async (req, res) => {
            const noNumber = { $or: [{ orderNumber: { $exists: false } }, { orderNumber: null }] };

            // سفارش‌های قدیمی بدون شماره، همین‌جا یک‌بار شماره می‌گیرند
            const missing = await Order.find({ user: req.user._id, ...noNumber })
                .sort({ createdAt: 1 })
                .select('_id');

            for (const o of missing) {
                const orderNumber = await getNextOrderNumber();
                await Order.updateOne({ _id: o._id, ...noNumber }, { $set: { orderNumber } });
            }

            const orders = await Order.find({ user: req.user._id })
                .select('-shippingAddress -user -__v')
                .sort({ createdAt: -1 });

            res.json({ success: true, count: orders.length, data: orders });
        });

        // @desc    گرفتن جزئیات یک سفارش
        // @route   GET /api/orders/:id
        // @access  Private
        const getOrderById = asyncHandler(async (req, res) => {
            const order = await Order.findById(req.params.id);

            if (!order) {
                res.status(404);
                throw new Error('سفارش یافت نشد');
            }

            if (order.user.toString() !== req.user._id.toString()) {
                res.status(403);
                throw new Error('شما اجازه مشاهده این سفارش را ندارید');
            }

            const userId = req.user._id.toString();
            const productIds = order.items.map((i) => i.product);

            const products = await Product.find({ _id: { $in: productIds } })
                .select('reviews.user reviews.rating reviews.comment reviews.images')
                .lean();

            const myReviewByProduct = new Map();
            products.forEach((p) => {
                const mine = (p.reviews || []).find((r) => r.user.toString() === userId);
                if (mine) myReviewByProduct.set(p._id.toString(), mine);
            });

            const orderIsCancellable =
                !order.isPaid && ['pending', 'processing'].includes(order.status);

            const data = order.toObject();

            // مبلغ‌های لغوشده و قابل پرداخت (قیمت‌های ذخیره‌شده‌ی سفارش تغییر نمی‌کنن)
            const wholeOrderCancelled = order.status === 'cancelled';
            const sumItems = (list) => list.reduce((acc, i) => acc + i.price * i.quantity, 0);

            const activeList = wholeOrderCancelled ? [] : data.items.filter((i) => !i.cancelled);
            const cancelledList = wholeOrderCancelled
                ? data.items
                : data.items.filter((i) => i.cancelled);

            const activeItemsPrice = sumItems(activeList);
            data.cancelledItemsPrice = sumItems(cancelledList);
            data.payableShippingPrice = activeList.length ? calcShippingPrice(activeItemsPrice) : 0;
            data.payablePrice = activeList.length ? activeItemsPrice + data.payableShippingPrice : 0;

            data.items = data.items.map((item) => {
                const mine = myReviewByProduct.get(item.product.toString());
                return {
                    ...item,
                    myRating: mine ? mine.rating : 0,
                    reviewed: Boolean(
                        item.reviewed || (mine && (mine.comment || (mine.images && mine.images.length)))
                    ),
                    canCancel: orderIsCancellable && !item.cancelled,
                };
            });

            res.json({ success: true, data });
        });

        // وضعیت‌هایی که از هر وضعیت می‌شود به آن‌ها رفت
        const ALLOWED_TRANSITIONS = {
            pending: ['processing', 'cancelled'],
            processing: ['shipped', 'cancelled'],
            shipped: ['delivered'],
            delivered: ['returned'],
            cancelled: [],
            returned: [],
        };

        // @desc    تغییر وضعیت سفارش (ادمین)
        // @route   PUT /api/orders/:id/status
        // @access  Private/Admin
        const updateOrderStatus = asyncHandler(async (req, res) => {
            const { status } = req.body;
            const order = await Order.findById(req.params.id);

            if (!order) {
                res.status(404);
                throw new Error('سفارش یافت نشد');
            }

            if (!ALLOWED_TRANSITIONS[order.status]?.includes(status)) {
                res.status(400);
                throw new Error(`تغییر وضعیت از «${order.status}» به «${status}» مجاز نیست`);
            }

            // لغو یا مرجوعی: موجودی انبار برمی‌گردد
            // (چون هر سفارش فقط یک‌بار می‌تواند به این وضعیت‌ها برسد، دوبار برگردانده نمی‌شود)
            if (status === 'cancelled' || status === 'returned') {
                await restoreStock(order.items.filter((i) => !i.cancelled));
            }

            order.status = status;
            await order.save();

            res.json({ success: true, data: order });
        });


        // @desc    ثبت نظر و امتیاز برای یکی از محصولات یک سفارش (با عکس اختیاری)
        // @route   POST /api/orders/:orderId/items/:itemId/review
        // @access  Private
        // body:    multipart/form-data { rating, comment?, isAnonymous?, images? (حداکثر ۳ فایل) }
        const createOrderItemReview = asyncHandler(async (req, res) => {
            const files = req.files || [];

            // هر خطایی پیش بیاد، عکس‌های آپلودشده پاک می‌شن
            const fail = (status, message) => {
                removeFiles(files);
                res.status(status);
                throw new Error(message);
            };

            const { orderId, itemId } = req.params;
            if (!mongoose.Types.ObjectId.isValid(orderId) || !mongoose.Types.ObjectId.isValid(itemId)) {
                fail(400, 'شناسه نامعتبر است');
            }

            const numericRating = Number(req.body.rating);
            if (!Number.isFinite(numericRating) || numericRating < 1 || numericRating > 5) {
                fail(400, 'امتیاز باید عددی بین ۱ تا ۵ باشد');
            }

            const comment = typeof req.body.comment === 'string' ? req.body.comment.trim() : '';
            if (comment.length > 1000) {
                fail(400, 'متن نظر حداکثر ۱۰۰۰ کاراکتر است');
            }

            const isAnonymous = req.body.isAnonymous === true || req.body.isAnonymous === 'true';

            const order = await Order.findById(orderId);
            if (!order) fail(404, 'سفارش یافت نشد');
            if (order.user.toString() !== req.user._id.toString()) {
                fail(403, 'شما اجازه ثبت نظر برای این سفارش را ندارید');
            }
            if (order.status !== 'delivered') {
                fail(400, 'فقط بعد از تحویل سفارش می‌توانید نظر ثبت کنید');
            }

            const item = order.items.id(itemId);
            if (!item) fail(404, 'آیتم سفارش یافت نشد');
            if (item.cancelled) fail(400, 'این کالا لغو شده است');
            if (item.reviewed) fail(400, 'برای این محصول قبلاً نظر ثبت کرده‌اید');

            const product = await Product.findById(item.product);
            if (!product) fail(404, 'این محصول دیگر موجود نیست');

            const existing = product.reviews.find(
                (r) => r.user.toString() === req.user._id.toString()
            );
            const isRatingOnly =
                existing && !existing.comment && !(existing.images && existing.images.length);

            if (existing && !isRatingOnly) {
                // قبلاً نظر کامل داده؛ فقط وضعیت آیتم رو هماهنگ می‌کنیم
                item.reviewed = true;
                await order.save();
                fail(400, 'شما قبلاً برای این محصول نظر ثبت کرده‌اید');
            }

            const imagePaths = files.map((f) => `/uploads/${f.filename}`);

            if (existing) {
                // قبلاً فقط امتیاز داده بود؛ حالا رکوردش کامل می‌شه
                existing.rating = numericRating;
                existing.comment = comment;
                existing.isAnonymous = isAnonymous;
                existing.images = imagePaths;
                existing.order = order._id;
            } else {
                product.reviews.push({
                    user: req.user._id,
                    name: req.user.name,
                    rating: numericRating,
                    comment,
                    isAnonymous,
                    images: imagePaths,
                    order: order._id,
                });
            }

            product.numReviews = product.reviews.length;
            product.rating =
                product.reviews.reduce((acc, r) => acc + r.rating, 0) / product.reviews.length;

            try {
                await product.save();
            } catch (err) {
                removeFiles(files);
                throw err;
            }

            item.reviewed = true;
            await order.save();

            res.status(201).json({ success: true, message: 'نظر شما ثبت شد' });
        });



        // @desc    ثبت یا تغییر فقط امتیاز یک محصول از سفارش (بدون متن)
        // @route   PUT /api/orders/:orderId/items/:itemId/rating
        // @access  Private
        // body:    { rating: 1..5 }
        const rateOrderItem = asyncHandler(async (req, res) => {
            const { orderId, itemId } = req.params;

            if (!mongoose.Types.ObjectId.isValid(orderId) || !mongoose.Types.ObjectId.isValid(itemId)) {
                res.status(400);
                throw new Error('شناسه نامعتبر است');
            }

            const numericRating = Number(req.body.rating);
            if (!Number.isFinite(numericRating) || numericRating < 1 || numericRating > 5) {
                res.status(400);
                throw new Error('امتیاز باید عددی بین ۱ تا ۵ باشد');
            }

            const order = await Order.findById(orderId);
            if (!order) {
                res.status(404);
                throw new Error('سفارش یافت نشد');
            }
            if (order.user.toString() !== req.user._id.toString()) {
                res.status(403);
                throw new Error('شما اجازه ثبت امتیاز برای این سفارش را ندارید');
            }
            if (order.status !== 'delivered') {
                res.status(400);
                throw new Error('فقط بعد از تحویل سفارش می‌توانید امتیاز بدهید');
            }

            const item = order.items.id(itemId);
            if (!item) {
                res.status(404);
                throw new Error('آیتم سفارش یافت نشد');
            }

            if (item.cancelled) {
                res.status(400);
                throw new Error('این کالا لغو شده است');
            }

            const product = await Product.findById(item.product);
            if (!product) {
                res.status(404);
                throw new Error('این محصول دیگر موجود نیست');
            }

            const existing = product.reviews.find(
                (r) => r.user.toString() === req.user._id.toString()
            );

            if (existing) {
                // کاربر قبلاً امتیاز یا نظر داده؛ فقط امتیاز عوض می‌شه
                existing.rating = numericRating;
            } else {
                product.reviews.push({
                    user: req.user._id,
                    name: req.user.name,
                    rating: numericRating,
                    comment: '',
                    isAnonymous: true, // امتیاز بدون متن، اسم کاربر نمایش داده نمی‌شه
                    images: [],
                    order: order._id,
                });
            }

            product.numReviews = product.reviews.length;
            product.rating =
                product.reviews.reduce((acc, r) => acc + r.rating, 0) / product.reviews.length;

            await product.save();

            res.json({
                success: true,
                data: {
                    myRating: numericRating,
                    productRating: product.rating,
                    numReviews: product.numReviews,
                },
            });
        });


        // @desc    لغو سفارش توسط خود کاربر (فقط سفارش پرداخت‌نشده و در حال انجام)
        // @route   PUT /api/orders/:id/cancel
        // @access  Private
        const cancelMyOrder = asyncHandler(async (req, res) => {
            const { id } = req.params;

            if (!mongoose.Types.ObjectId.isValid(id)) {
                res.status(400);
                throw new Error('شناسه سفارش نامعتبر است');
            }

            // تغییر وضعیت اتمیک: فقط اگر سفارش مال همین کاربر، پرداخت‌نشده و هنوز ارسال نشده باشه
            const order = await Order.findOneAndUpdate(
                {
                    _id: id,
                    user: req.user._id,
                    isPaid: false,
                    status: { $in: ['pending', 'processing'] },
                },
                { $set: { status: 'cancelled' } },
                { new: true }
            );

            if (!order) {
                // دلیل رد شدن رو پیدا می‌کنیم تا پیام درست بدیم
                const existing = await Order.findById(id).select('user status isPaid');

                if (!existing || existing.user.toString() !== req.user._id.toString()) {
                    res.status(404);
                    throw new Error('سفارش یافت نشد');
                }
                if (existing.isPaid) {
                    res.status(400);
                    throw new Error('سفارش پرداخت‌شده قابل لغو نیست');
                }
                if (existing.status === 'cancelled') {
                    res.status(400);
                    throw new Error('این سفارش قبلاً لغو شده است');
                }
                res.status(400);
                throw new Error('این سفارش دیگر قابل لغو نیست');
            }

            // برگرداندن موجودی انبار
            try {
                await restoreStock(order.items.filter((i) => !i.cancelled));
            } catch (e) {
                console.error('restoreStock failed on cancel:', order._id, e);
            }

            res.json({ success: true, data: order });
        });


        // @desc    لغو یک کالا از سفارش (فقط سفارش پرداخت‌نشده و هنوز ارسال‌نشده)
        // @route   PUT /api/orders/:orderId/items/:itemId/cancel
        // @access  Private
        const cancelOrderItem = asyncHandler(async (req, res) => {
            const { orderId, itemId } = req.params;

            if (!mongoose.Types.ObjectId.isValid(orderId) || !mongoose.Types.ObjectId.isValid(itemId)) {
                res.status(400);
                throw new Error('شناسه نامعتبر است');
            }

            // علامت‌گذاری اتمیک: اگه کاربر دوبار پشت سر هم بزنه، موجودی فقط یک‌بار برمی‌گرده
            const order = await Order.findOneAndUpdate(
                {
                    _id: orderId,
                    user: req.user._id,
                    isPaid: false,
                    status: { $in: ['pending', 'processing'] },
                    items: {
                        $elemMatch: {
                            _id: new mongoose.Types.ObjectId(itemId),
                            cancelled: { $ne: true },
                        },
                    },
                },
                { $set: { 'items.$.cancelled': true } },
                { new: true }
            );

            if (!order) {
                // دلیل رد شدن رو پیدا می‌کنیم تا پیام درست بدیم
                const existing = await Order.findById(orderId);

                if (!existing || existing.user.toString() !== req.user._id.toString()) {
                    res.status(404);
                    throw new Error('سفارش یافت نشد');
                }

                const existingItem = existing.items.id(itemId);
                if (!existingItem) {
                    res.status(404);
                    throw new Error('کالا در این سفارش یافت نشد');
                }
                if (existingItem.cancelled) {
                    res.status(400);
                    throw new Error('این کالا قبلاً لغو شده است');
                }
                if (existing.isPaid) {
                    res.status(400);
                    throw new Error('سفارش پرداخت‌شده قابل لغو نیست');
                }
                res.status(400);
                throw new Error('این سفارش دیگر قابل لغو نیست');
            }

            const item = order.items.id(itemId);

            // برگرداندن موجودی فقط برای همین کالا
            try {
                await restoreStock([item]);
            } catch (e) {
                console.error('restoreStock failed on item cancel:', order._id, itemId, e);
            }

            // اگه همه‌ی کالاها لغو شدن، کل سفارش لغو می‌شه (قیمت‌های ثبت‌شده تغییر نمی‌کنن)
            const activeItems = order.items.filter((i) => !i.cancelled);
            if (activeItems.length === 0) {
                order.status = 'cancelled';
            }

            await order.save();

            res.json({ success: true, data: order });
        });


        module.exports = {
            createOrder,
            cancelMyOrder,
            getMyOrders,
            getOrderById,
            updateOrderStatus,
            createOrderItemReview,
            rateOrderItem,
            cancelOrderItem,
        }; b
        const orderNumber = await getNextOrderNumber();
        await Order.updateOne({ _id: o._id, ...noNumber }, { $set: { orderNumber } });
    }

    const orders = await Order.find({ user: req.user._id })
        .select('-shippingAddress -user -__v')
        .sort({ createdAt: -1 });

    res.json({ success: true, count: orders.length, data: orders });
});

// @desc    گرفتن جزئیات یک سفارش
// @route   GET /api/orders/:id
// @access  Private
const getOrderById = asyncHandler(async (req, res) => {
    const order = await Order.findById(req.params.id);

    if (!order) {
        res.status(404);
        throw new Error('سفارش یافت نشد');
    }

    if (order.user.toString() !== req.user._id.toString()) {
        res.status(403);
        throw new Error('شما اجازه مشاهده این سفارش را ندارید');
    }

    const userId = req.user._id.toString();
    const productIds = order.items.map((i) => i.product);

    const products = await Product.find({ _id: { $in: productIds } })
        .select('reviews.user reviews.rating reviews.comment reviews.images')
        .lean();

    const myReviewByProduct = new Map();
    products.forEach((p) => {
        const mine = (p.reviews || []).find((r) => r.user.toString() === userId);
        if (mine) myReviewByProduct.set(p._id.toString(), mine);
    });

    const orderIsCancellable =
        !order.isPaid && ['pending', 'processing'].includes(order.status);

    const data = order.toObject();

    // مبلغ‌های لغوشده و قابل پرداخت (قیمت‌های ذخیره‌شده‌ی سفارش تغییر نمی‌کنن)
    const wholeOrderCancelled = order.status === 'cancelled';
    const sumItems = (list) => list.reduce((acc, i) => acc + i.price * i.quantity, 0);

    const activeList = wholeOrderCancelled ? [] : data.items.filter((i) => !i.cancelled);
    const cancelledList = wholeOrderCancelled
        ? data.items
        : data.items.filter((i) => i.cancelled);

    const activeItemsPrice = sumItems(activeList);
    data.cancelledItemsPrice = sumItems(cancelledList);
    data.payableShippingPrice = activeList.length ? calcShippingPrice(activeItemsPrice) : 0;
    data.payablePrice = activeList.length ? activeItemsPrice + data.payableShippingPrice : 0;

    data.items = data.items.map((item) => {
        const mine = myReviewByProduct.get(item.product.toString());
        return {
            ...item,
            myRating: mine ? mine.rating : 0,
            reviewed: Boolean(
                item.reviewed || (mine && (mine.comment || (mine.images && mine.images.length)))
            ),
            canCancel: orderIsCancellable && !item.cancelled,
        };
    });

    res.json({ success: true, data });
});

// وضعیت‌هایی که از هر وضعیت می‌شود به آن‌ها رفت
const ALLOWED_TRANSITIONS = {
    pending: ['processing', 'cancelled'],
    processing: ['shipped', 'cancelled'],
    shipped: ['delivered'],
    delivered: ['returned'],
    cancelled: [],
    returned: [],
};

// @desc    تغییر وضعیت سفارش (ادمین)
// @route   PUT /api/orders/:id/status
// @access  Private/Admin
const updateOrderStatus = asyncHandler(async (req, res) => {
    const { status } = req.body;
    const order = await Order.findById(req.params.id);

    if (!order) {
        res.status(404);
        throw new Error('سفارش یافت نشد');
    }

    if (!ALLOWED_TRANSITIONS[order.status]?.includes(status)) {
        res.status(400);
        throw new Error(`تغییر وضعیت از «${order.status}» به «${status}» مجاز نیست`);
    }

    // لغو یا مرجوعی: موجودی انبار برمی‌گردد
    // (چون هر سفارش فقط یک‌بار می‌تواند به این وضعیت‌ها برسد، دوبار برگردانده نمی‌شود)
    if (status === 'cancelled' || status === 'returned') {
        await restoreStock(order.items.filter((i) => !i.cancelled));
    }

    order.status = status;
    await order.save();

    res.json({ success: true, data: order });
});


// @desc    ثبت نظر و امتیاز برای یکی از محصولات یک سفارش (با عکس اختیاری)
// @route   POST /api/orders/:orderId/items/:itemId/review
// @access  Private
// body:    multipart/form-data { rating, comment?, isAnonymous?, images? (حداکثر ۳ فایل) }
const createOrderItemReview = asyncHandler(async (req, res) => {
    const files = req.files || [];

    // هر خطایی پیش بیاد، عکس‌های آپلودشده پاک می‌شن
    const fail = (status, message) => {
        removeFiles(files);
        res.status(status);
        throw new Error(message);
    };

    const { orderId, itemId } = req.params;
    if (!mongoose.Types.ObjectId.isValid(orderId) || !mongoose.Types.ObjectId.isValid(itemId)) {
        fail(400, 'شناسه نامعتبر است');
    }

    const numericRating = Number(req.body.rating);
    if (!Number.isFinite(numericRating) || numericRating < 1 || numericRating > 5) {
        fail(400, 'امتیاز باید عددی بین ۱ تا ۵ باشد');
    }

    const comment = typeof req.body.comment === 'string' ? req.body.comment.trim() : '';
    if (comment.length > 1000) {
        fail(400, 'متن نظر حداکثر ۱۰۰۰ کاراکتر است');
    }

    const isAnonymous = req.body.isAnonymous === true || req.body.isAnonymous === 'true';

    const order = await Order.findById(orderId);
    if (!order) fail(404, 'سفارش یافت نشد');
    if (order.user.toString() !== req.user._id.toString()) {
        fail(403, 'شما اجازه ثبت نظر برای این سفارش را ندارید');
    }
    if (order.status !== 'delivered') {
        fail(400, 'فقط بعد از تحویل سفارش می‌توانید نظر ثبت کنید');
    }

    const item = order.items.id(itemId);
    if (!item) fail(404, 'آیتم سفارش یافت نشد');
    if (item.cancelled) fail(400, 'این کالا لغو شده است');
    if (item.reviewed) fail(400, 'برای این محصول قبلاً نظر ثبت کرده‌اید');

    const product = await Product.findById(item.product);
    if (!product) fail(404, 'این محصول دیگر موجود نیست');

    const existing = product.reviews.find(
        (r) => r.user.toString() === req.user._id.toString()
    );
    const isRatingOnly =
        existing && !existing.comment && !(existing.images && existing.images.length);

    if (existing && !isRatingOnly) {
        // قبلاً نظر کامل داده؛ فقط وضعیت آیتم رو هماهنگ می‌کنیم
        item.reviewed = true;
        await order.save();
        fail(400, 'شما قبلاً برای این محصول نظر ثبت کرده‌اید');
    }

    const imagePaths = files.map((f) => `/uploads/${f.filename}`);

    if (existing) {
        // قبلاً فقط امتیاز داده بود؛ حالا رکوردش کامل می‌شه
        existing.rating = numericRating;
        existing.comment = comment;
        existing.isAnonymous = isAnonymous;
        existing.images = imagePaths;
        existing.order = order._id;
    } else {
        product.reviews.push({
            user: req.user._id,
            name: req.user.name,
            rating: numericRating,
            comment,
            isAnonymous,
            images: imagePaths,
            order: order._id,
        });
    }

    product.numReviews = product.reviews.length;
    product.rating =
        product.reviews.reduce((acc, r) => acc + r.rating, 0) / product.reviews.length;

    try {
        await product.save();
    } catch (err) {
        removeFiles(files);
        throw err;
    }

    item.reviewed = true;
    await order.save();

    res.status(201).json({ success: true, message: 'نظر شما ثبت شد' });
});



// @desc    ثبت یا تغییر فقط امتیاز یک محصول از سفارش (بدون متن)
// @route   PUT /api/orders/:orderId/items/:itemId/rating
// @access  Private
// body:    { rating: 1..5 }
const rateOrderItem = asyncHandler(async (req, res) => {
    const { orderId, itemId } = req.params;

    if (!mongoose.Types.ObjectId.isValid(orderId) || !mongoose.Types.ObjectId.isValid(itemId)) {
        res.status(400);
        throw new Error('شناسه نامعتبر است');
    }

    const numericRating = Number(req.body.rating);
    if (!Number.isFinite(numericRating) || numericRating < 1 || numericRating > 5) {
        res.status(400);
        throw new Error('امتیاز باید عددی بین ۱ تا ۵ باشد');
    }

    const order = await Order.findById(orderId);
    if (!order) {
        res.status(404);
        throw new Error('سفارش یافت نشد');
    }
    if (order.user.toString() !== req.user._id.toString()) {
        res.status(403);
        throw new Error('شما اجازه ثبت امتیاز برای این سفارش را ندارید');
    }
    if (order.status !== 'delivered') {
        res.status(400);
        throw new Error('فقط بعد از تحویل سفارش می‌توانید امتیاز بدهید');
    }

    const item = order.items.id(itemId);
    if (!item) {
        res.status(404);
        throw new Error('آیتم سفارش یافت نشد');
    }

    if (item.cancelled) {
        res.status(400);
        throw new Error('این کالا لغو شده است');
    }

    const product = await Product.findById(item.product);
    if (!product) {
        res.status(404);
        throw new Error('این محصول دیگر موجود نیست');
    }

    const existing = product.reviews.find(
        (r) => r.user.toString() === req.user._id.toString()
    );

    if (existing) {
        // کاربر قبلاً امتیاز یا نظر داده؛ فقط امتیاز عوض می‌شه
        existing.rating = numericRating;
    } else {
        product.reviews.push({
            user: req.user._id,
            name: req.user.name,
            rating: numericRating,
            comment: '',
            isAnonymous: true, // امتیاز بدون متن، اسم کاربر نمایش داده نمی‌شه
            images: [],
            order: order._id,
        });
    }

    product.numReviews = product.reviews.length;
    product.rating =
        product.reviews.reduce((acc, r) => acc + r.rating, 0) / product.reviews.length;

    await product.save();

    res.json({
        success: true,
        data: {
            myRating: numericRating,
            productRating: product.rating,
            numReviews: product.numReviews,
        },
    });
});


// @desc    لغو سفارش توسط خود کاربر (فقط سفارش پرداخت‌نشده و در حال انجام)
// @route   PUT /api/orders/:id/cancel
// @access  Private
const cancelMyOrder = asyncHandler(async (req, res) => {
    const { id } = req.params;

    if (!mongoose.Types.ObjectId.isValid(id)) {
        res.status(400);
        throw new Error('شناسه سفارش نامعتبر است');
    }

    // تغییر وضعیت اتمیک: فقط اگر سفارش مال همین کاربر، پرداخت‌نشده و هنوز ارسال نشده باشه
    const order = await Order.findOneAndUpdate(
        {
            _id: id,
            user: req.user._id,
            isPaid: false,
            status: { $in: ['pending', 'processing'] },
        },
        { $set: { status: 'cancelled' } },
        { new: true }
    );

    if (!order) {
        // دلیل رد شدن رو پیدا می‌کنیم تا پیام درست بدیم
        const existing = await Order.findById(id).select('user status isPaid');

        if (!existing || existing.user.toString() !== req.user._id.toString()) {
            res.status(404);
            throw new Error('سفارش یافت نشد');
        }
        if (existing.isPaid) {
            res.status(400);
            throw new Error('سفارش پرداخت‌شده قابل لغو نیست');
        }
        if (existing.status === 'cancelled') {
            res.status(400);
            throw new Error('این سفارش قبلاً لغو شده است');
        }
        res.status(400);
        throw new Error('این سفارش دیگر قابل لغو نیست');
    }

    // برگرداندن موجودی انبار
    try {
        await restoreStock(order.items.filter((i) => !i.cancelled));
    } catch (e) {
        console.error('restoreStock failed on cancel:', order._id, e);
    }

    res.json({ success: true, data: order });
});


// @desc    لغو یک کالا از سفارش (فقط سفارش پرداخت‌نشده و هنوز ارسال‌نشده)
// @route   PUT /api/orders/:orderId/items/:itemId/cancel
// @access  Private
const cancelOrderItem = asyncHandler(async (req, res) => {
    const { orderId, itemId } = req.params;

    if (!mongoose.Types.ObjectId.isValid(orderId) || !mongoose.Types.ObjectId.isValid(itemId)) {
        res.status(400);
        throw new Error('شناسه نامعتبر است');
    }

    // علامت‌گذاری اتمیک: اگه کاربر دوبار پشت سر هم بزنه، موجودی فقط یک‌بار برمی‌گرده
    const order = await Order.findOneAndUpdate(
        {
            _id: orderId,
            user: req.user._id,
            isPaid: false,
            status: { $in: ['pending', 'processing'] },
            items: {
                $elemMatch: {
                    _id: new mongoose.Types.ObjectId(itemId),
                    cancelled: { $ne: true },
                },
            },
        },
        { $set: { 'items.$.cancelled': true } },
        { new: true }
    );

    if (!order) {
        // دلیل رد شدن رو پیدا می‌کنیم تا پیام درست بدیم
        const existing = await Order.findById(orderId);

        if (!existing || existing.user.toString() !== req.user._id.toString()) {
            res.status(404);
            throw new Error('سفارش یافت نشد');
        }

        const existingItem = existing.items.id(itemId);
        if (!existingItem) {
            res.status(404);
            throw new Error('کالا در این سفارش یافت نشد');
        }
        if (existingItem.cancelled) {
            res.status(400);
            throw new Error('این کالا قبلاً لغو شده است');
        }
        if (existing.isPaid) {
            res.status(400);
            throw new Error('سفارش پرداخت‌شده قابل لغو نیست');
        }
        res.status(400);
        throw new Error('این سفارش دیگر قابل لغو نیست');
    }

    const item = order.items.id(itemId);

    // برگرداندن موجودی فقط برای همین کالا
    try {
        await restoreStock([item]);
    } catch (e) {
        console.error('restoreStock failed on item cancel:', order._id, itemId, e);
    }

    // اگه همه‌ی کالاها لغو شدن، کل سفارش لغو می‌شه (قیمت‌های ثبت‌شده تغییر نمی‌کنن)
    const activeItems = order.items.filter((i) => !i.cancelled);
    if (activeItems.length === 0) {
        order.status = 'cancelled';
    }

    await order.save();

    res.json({ success: true, data: order });
});


module.exports = {
    createOrder,
    cancelMyOrder,
    getMyOrders,
    getOrderById,
    updateOrderStatus,
    createOrderItemReview,
    rateOrderItem,
    cancelOrderItem,
};