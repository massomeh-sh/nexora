const mongoose = require("mongoose");
const User = require("../models/User");
const Order = require("../models/Order");
const Product = require("../models/Product");
const Counter = require("../models/Counter");
const Wishlist = require("../models/Wishlist");
const Cart = require("../models/Cart");
const { clearTokenCookie } = require("../utils/tokenCookie");

const WISHLIST_POPULATE_FIELDS =
    "name images price discountPrice stock unit brand rating numReviews description shortDescription variants";

const catchAsync = (fn) => (req, res, next) =>
    Promise.resolve(fn(req, res, next)).catch(next);

const pick = (obj, fields) =>
    fields.reduce(
        (acc, f) => (obj[f] !== undefined ? { ...acc, [f]: obj[f] } : acc),
        {},
    );

const ADDRESS_FIELDS = [
    "addressName",
    "receiverName",
    "receiverPhone",
    "province",
    "city",
    "detail",
    "postalCode",
    "position",
    "isDefault",
];

// قیمت نهایی محصول (اگر تخفیف معتبر داشت، قیمت با تخفیف)
const finalPrice = (p) =>
    p.discountPrice && p.discountPrice > 0 && p.discountPrice < p.price
        ? p.discountPrice
        : p.price || 0;

// ---------- حساب کاربری ----------

// GET /api/users/me
exports.getMe = catchAsync(async (req, res) => {
    const user = await User.findById(req.user._id);
    res.json({ success: true, user });
});

// PUT /api/users/me
exports.updateMe = catchAsync(async (req, res) => {
    const updates = pick(req.body, ["firstName", "lastName", "phone"]);
    const user = await User.findByIdAndUpdate(req.user._id, updates, {
        new: true,
        runValidators: true,
    });
    res.json({ success: true, user });
});

// PUT /api/users/me/password
exports.changePassword = catchAsync(async (req, res) => {
    const { currentPassword, newPassword } = req.body;
    if (!currentPassword || !newPassword || newPassword.length < 6) {
        return res.status(400).json({
            success: false,
            message: "رمز عبور جدید باید حداقل ۶ کاراکتر باشد",
        });
    }
    const user = await User.findById(req.user._id).select("+password");
    if (!(await user.matchPassword(currentPassword))) {
        return res
            .status(400)
            .json({ success: false, message: "رمز عبور فعلی اشتباه است" });
    }
    user.password = newPassword;
    await user.save();
    res.json({ success: true, message: "رمز عبور تغییر کرد" });
});

// ---------- خلاصه فعالیت‌ها ----------

// GET /api/users/me/summary
exports.getSummary = catchAsync(async (req, res) => {
    const rows = await Order.aggregate([
        { $match: { user: req.user._id } },
        { $group: { _id: "$status", count: { $sum: 1 } } },
    ]);
    const byStatus = rows.reduce((acc, r) => ({ ...acc, [r._id]: r.count }), {});
    const n = (s) => byStatus[s] || 0;

    const wishlist = await Wishlist.findOne({ user: req.user._id }).select(
        "products",
    );

    res.json({
        success: true,
        summary: {
            ordersInProgress: n("pending") + n("processing") + n("shipped"),
            ordersDelivered: n("delivered"),
            ordersCancelled: n("cancelled"),
            ordersReturned: n("returned"),
            wishlistCount: wishlist ? wishlist.products.length : 0,
        },
    });
});

// ---------- سفارش‌های من ----------

const ORDER_TABS = {
    current: ["pending", "processing", "shipped"],
    delivered: ["delivered"],
    returned: ["returned"],
    cancelled: ["cancelled"],
};

// GET /api/users/me/orders?tab=current|delivered|returned|cancelled&q=...
exports.getMyOrders = catchAsync(async (req, res) => {
    const { tab = "current", q } = req.query;

    const statuses = ORDER_TABS[tab];
    if (!statuses) {
        return res
            .status(400)
            .json({ success: false, message: "وضعیت سفارش نامعتبر است" });
    }

    res.set("Cache-Control", "no-store");

    // سفارش‌های قدیمی بدون شماره، همین‌جا یک‌بار شماره می‌گیرند
    const noNumber = {
        $or: [{ orderNumber: { $exists: false } }, { orderNumber: null }],
    };
    const missing = await Order.find({ user: req.user._id, ...noNumber })
        .sort({ createdAt: 1 })
        .select("_id")
        .lean();

    for (const o of missing) {
        const counter = await Counter.findOneAndUpdate(
            { _id: "order" },
            { $inc: { seq: 1 } },
            { new: true, upsert: true },
        );
        await Order.updateOne(
            { _id: o._id, ...noNumber },
            { $set: { orderNumber: 100000 + counter.seq } },
        );
    }

    const filter = { user: req.user._id, status: { $in: statuses } };

    // جستجو: بر اساس شماره سفارش، شناسه‌ی سفارش یا نام محصولات داخل سفارش
    if (q && q.trim()) {
        const term = q.trim();
        const safe = term.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");

        const or = [{ "items.name": { $regex: safe, $options: "i" } }];
        if (/^\d+$/.test(term)) or.push({ orderNumber: Number(term) });
        if (mongoose.isValidObjectId(term)) or.push({ _id: term });

        filter.$or = or;
    }

    const orders = await Order.find(filter)
        .select(
            "orderNumber items shippingAddress paymentMethod isPaid paidAt itemsPrice shippingPrice totalPrice status createdAt",
        )
        .sort({ createdAt: -1 })
        .lean();

    res.json({ success: true, count: orders.length, orders });
});


// ---------- نظرهای من ----------

const REVIEW_TABS = ["pending", "comments", "questions"];

// GET /api/users/me/reviews?activeTab=pending|comments|questions
exports.getMyReviews = catchAsync(async (req, res) => {
    const { activeTab = "pending" } = req.query;

    if (!REVIEW_TABS.includes(activeTab)) {
        return res
            .status(400)
            .json({ success: false, message: "تب نامعتبر است" });
    }

    res.set("Cache-Control", "no-store");
    const userId = req.user._id;

    // تب «در انتظار ثبت نظر»: محصولات سفارش‌های تحویل‌شده که هنوز نظر نداده
    if (activeTab === "pending") {
        const orders = await Order.find({ user: userId, status: "delivered" })
            .select("items.product")
            .lean();

        const productIds = [
            ...new Set(
                orders.flatMap((o) =>
                    o.items
                        .map((i) => (i.product ? i.product.toString() : null))
                        .filter(Boolean),
                ),
            ),
        ];

        const products = await Product.find({
            _id: { $in: productIds },
            "reviews.user": { $ne: userId },
        })
            .select("name images")
            .lean();

        const items = products.map((p) => ({
            productId: p._id,
            productName: p.name,
            productImage: p.images && p.images.length ? p.images[0] : null,
        }));

        return res.json({ success: true, activeTab, count: items.length, items });
    }

    // تب «نظرها»: نظرهایی که کاربر ثبت کرده
    if (activeTab === "comments") {
        const count = (f) => ({
            $cond: [{ $isArray: f }, { $size: f }, { $ifNull: [f, 0] }],
        });

        const items = await Product.aggregate([
            { $match: { "reviews.user": userId } },
            { $unwind: "$reviews" },
            { $match: { "reviews.user": userId } },
            {
                $project: {
                    _id: "$reviews._id",
                    productId: "$_id",
                    productName: "$name",
                    productImage: { $arrayElemAt: ["$images", 0] },
                    rating: "$reviews.rating",
                    comment: "$reviews.comment",
                    isAnonymous: "$reviews.isAnonymous",
                    likes: count("$reviews.likes"),
                    dislikes: count("$reviews.dislikes"),
                    createdAt: "$reviews.createdAt",
                },
            },
            { $sort: { createdAt: -1 } },
        ]);

        return res.json({ success: true, activeTab, count: items.length, items });
    }

    // تب «پرسش‌ها»: پرسش‌هایی که کاربر پرسیده (داخل Product.questions)
    const items = await Product.aggregate([
        { $match: { "questions.user": userId } },
        { $unwind: "$questions" },
        { $match: { "questions.user": userId } },
        {
            $project: {
                _id: "$questions._id",
                productId: "$_id",
                productName: "$name",
                productImage: { $arrayElemAt: ["$images", 0] },
                question: "$questions.question",
                answer: "$questions.answer",
                createdAt: "$questions.createdAt",
            },
        },
        { $sort: { createdAt: -1 } },
    ]);

    res.json({ success: true, activeTab, count: items.length, items });
});

// ---------- ویرایش و حذف نظر ----------

const countOf = (v) => (Array.isArray(v) ? v.length : v || 0);

// میانگین امتیاز و تعداد نظرهای محصول را دوباره حساب می‌کند
const recalcProductRating = (product) => {
    const total = product.reviews.length;
    const sum = product.reviews.reduce((acc, r) => acc + (r.rating || 0), 0);
    product.numReviews = total;
    product.rating = total ? Math.round((sum / total) * 10) / 10 : 0;
};

// محصولی را پیدا می‌کند که نظر مورد نظر متعلق به همین کاربر در آن است
const findProductByMyReview = (reviewId, userId) =>
    Product.findOne({
        reviews: { $elemMatch: { _id: reviewId, user: userId } },
    });

// PUT /api/users/me/reviews/:reviewId   body: { rating, comment, isAnonymous }
exports.updateMyReview = catchAsync(async (req, res) => {
    const { reviewId } = req.params;
    if (!mongoose.isValidObjectId(reviewId)) {
        return res
            .status(400)
            .json({ success: false, message: "شناسه نظر نامعتبر است" });
    }

    const data = pick(req.body, ["rating", "comment", "isAnonymous"]);

    if (data.rating !== undefined) {
        data.rating = Number(data.rating);
        if (!Number.isInteger(data.rating) || data.rating < 1 || data.rating > 5) {
            return res.status(400).json({
                success: false,
                message: "امتیاز باید عددی بین ۱ تا ۵ باشد",
            });
        }
    }

    if (data.comment !== undefined) {
        if (typeof data.comment !== "string") {
            return res
                .status(400)
                .json({ success: false, message: "متن نظر نامعتبر است" });
        }
        data.comment = data.comment.trim();
    }

    if (data.isAnonymous !== undefined) {
        data.isAnonymous = Boolean(data.isAnonymous);
    }

    if (Object.keys(data).length === 0) {
        return res
            .status(400)
            .json({ success: false, message: "چیزی برای ویرایش ارسال نشده" });
    }

    const product = await findProductByMyReview(reviewId, req.user._id);
    if (!product) {
        return res
            .status(404)
            .json({ success: false, message: "نظر پیدا نشد" });
    }

    const review = product.reviews.id(reviewId);
    review.set(data);
    recalcProductRating(product);
    await product.save({ validateModifiedOnly: true });

    res.json({
        success: true,
        review: {
            _id: review._id,
            productId: product._id,
            productName: product.name,
            productImage:
                product.images && product.images.length ? product.images[0] : null,
            rating: review.rating,
            comment: review.comment,
            isAnonymous: review.isAnonymous,
            likes: countOf(review.likes),
            dislikes: countOf(review.dislikes),
            createdAt: review.createdAt,
        },
    });
});

// DELETE /api/users/me/reviews/:reviewId
exports.deleteMyReview = catchAsync(async (req, res) => {
    const { reviewId } = req.params;
    if (!mongoose.isValidObjectId(reviewId)) {
        return res
            .status(400)
            .json({ success: false, message: "شناسه نظر نامعتبر است" });
    }

    const product = await findProductByMyReview(reviewId, req.user._id);
    if (!product) {
        return res
            .status(404)
            .json({ success: false, message: "نظر پیدا نشد" });
    }

    product.reviews.pull(reviewId);
    recalcProductRating(product);
    await product.save({ validateModifiedOnly: true });

    res.json({ success: true, message: "نظر حذف شد", reviewId });
});

// ---------- آدرس‌ها ----------

// GET /api/users/me/addresses
exports.getAddresses = catchAsync(async (req, res) => {
    const user = await User.findById(req.user._id);
    res.json({ success: true, addresses: user.addresses });
});

// POST /api/users/me/addresses
exports.addAddress = catchAsync(async (req, res) => {
    const user = await User.findById(req.user._id);
    const data = pick(req.body, ADDRESS_FIELDS);

    if (user.addresses.length === 0) data.isDefault = true;
    if (data.isDefault) user.addresses.forEach((a) => (a.isDefault = false));

    user.addresses.push(data);
    await user.save();
    res.status(201).json({ success: true, addresses: user.addresses });
});

// PUT /api/users/me/addresses/:addressId
exports.updateAddress = catchAsync(async (req, res) => {
    const user = await User.findById(req.user._id);
    const address = user.addresses.id(req.params.addressId);
    if (!address)
        return res.status(404).json({ success: false, message: "آدرس پیدا نشد" });

    const data = pick(req.body, ADDRESS_FIELDS);
    if (data.isDefault) user.addresses.forEach((a) => (a.isDefault = false));

    address.set(data);
    await user.save();
    res.json({ success: true, addresses: user.addresses });
});

// DELETE /api/users/me/addresses/:addressId
exports.deleteAddress = catchAsync(async (req, res) => {
    const user = await User.findById(req.user._id);
    const address = user.addresses.id(req.params.addressId);
    if (!address)
        return res.status(404).json({ success: false, message: "آدرس پیدا نشد" });

    const wasDefault = address.isDefault;
    user.addresses.pull(req.params.addressId);
    if (wasDefault && user.addresses.length > 0)
        user.addresses[0].isDefault = true;

    await user.save();
    res.json({ success: true, addresses: user.addresses });
});

// ---------- علاقه‌مندی‌ها ----------

// GET /api/users/me/wishlist?sort=newest|cheapest|expensive
exports.getWishlist = catchAsync(async (req, res) => {

    const SORT_ALIASES = {
        newest: "newest",
        cheapest: "cheapest",
        expensive: "expensive",
        price_asc: "cheapest",
        price_desc: "expensive",
    };
    const sort = SORT_ALIASES[req.query.sort] || "newest";

    const wishlist = await Wishlist.findOne({ user: req.user._id })
        .populate("products", WISHLIST_POPULATE_FIELDS)
        .lean();

    // محصولاتی که بعداً از فروشگاه حذف شده‌اند null می‌شوند، پس حذفشان می‌کنیم
    let products = (wishlist ? wishlist.products : []).filter(Boolean);

    if (sort === "cheapest") {
        products = [...products].sort((a, b) => finalPrice(a) - finalPrice(b));
    } else if (sort === "expensive") {
        products = [...products].sort((a, b) => finalPrice(b) - finalPrice(a));
    } else {
        // newest: آخرین محصولِ اضافه‌شده اول
        products = [...products].reverse();
    }

    res.set("Cache-Control", "no-store");
    res.json({ success: true, wishlist: products });
});

// POST /api/users/me/wishlist/:productId  (اگر بود حذف، اگر نبود اضافه)
exports.toggleWishlist = catchAsync(async (req, res) => {
    const { productId } = req.params;
    if (!mongoose.isValidObjectId(productId)) {
        return res
            .status(400)
            .json({ success: false, message: "شناسه محصول نامعتبر است" });
    }

    const product = await Product.findById(productId);
    if (!product) {
        return res
            .status(404)
            .json({ success: false, message: "محصول یافت نشد" });
    }

    let wishlist = await Wishlist.findOne({ user: req.user._id });
    if (!wishlist) {
        wishlist = new Wishlist({ user: req.user._id, products: [] });
    }

    const exists = wishlist.products.some((id) => id.toString() === productId);
    if (exists) {
        wishlist.products = wishlist.products.filter(
            (id) => id.toString() !== productId,
        );
    } else {
        wishlist.products.push(productId);
    }

    await wishlist.save();
    await wishlist.populate("products", WISHLIST_POPULATE_FIELDS);


    res.json({
        success: true,
        added: !exists,
        wishlist: wishlist.products.filter(Boolean),
    });
});



// ---------- بازدیدهای اخیر ----------

const RECENTLY_VIEWED_LIMIT = 30;

// POST /api/users/me/recently-viewed/:productId
exports.addRecentlyViewed = catchAsync(async (req, res) => {
    const { productId } = req.params;
    if (!mongoose.isValidObjectId(productId)) {
        return res
            .status(400)
            .json({ success: false, message: "شناسه محصول نامعتبر است" });
    }

    const exists = await Product.exists({ _id: productId });
    if (!exists) {
        return res
            .status(404)
            .json({ success: false, message: "محصول یافت نشد" });
    }

    // اگر قبلاً دیده شده بود، اول حذفش می‌کنیم تا دوباره بیاد اول لیست
    await User.updateOne(
        { _id: req.user._id },
        { $pull: { recentlyViewed: { product: productId } } },
    );

    await User.updateOne(
        { _id: req.user._id },
        {
            $push: {
                recentlyViewed: {
                    $each: [{ product: productId, viewedAt: new Date() }],
                    $position: 0,
                    $slice: RECENTLY_VIEWED_LIMIT,
                },
            },
        },
    );

    res.json({ success: true });
});

// GET /api/users/me/recently-viewed?limit=7
exports.getRecentlyViewed = catchAsync(async (req, res) => {
    const limit = Math.min(
        Number(req.query.limit) || RECENTLY_VIEWED_LIMIT,
        RECENTLY_VIEWED_LIMIT,
    );

    const user = await User.findById(req.user._id)
        .populate("recentlyViewed.product", WISHLIST_POPULATE_FIELDS)
        .lean();

    const items = (user.recentlyViewed || [])
        .map((i) => i.product)
        .filter(Boolean)
        .slice(0, limit);

    // اگر کمتر از limit بود، با محصولات تصادفی تکمیل می‌کنیم
    const missing = limit - items.length;
    if (missing > 0) {
        const seenIds = items.map((p) => p._id);

        const randoms = await Product.aggregate([
            { $match: { _id: { $nin: seenIds } } },
            { $sample: { size: missing } },
            {
                $project: {
                    name: 1,
                    images: 1,
                    price: 1,
                    discountPrice: 1,
                    stock: 1,
                    unit: 1,
                    brand: 1,
                    rating: 1,
                    numReviews: 1,
                    description: 1,
                    shortDescription: 1,
                    variants: 1,
                },
            },
        ]);

        items.push(...randoms);
    }

    res.set("Cache-Control", "no-store");
    res.json({ success: true, items });
});

// DELETE /api/users/me/recently-viewed/:productId
exports.removeRecentlyViewed = catchAsync(async (req, res) => {
    const { productId } = req.params;
    if (!mongoose.isValidObjectId(productId)) {
        return res
            .status(400)
            .json({ success: false, message: "شناسه محصول نامعتبر است" });
    }

    await User.updateOne(
        { _id: req.user._id },
        { $pull: { recentlyViewed: { product: productId } } },
    );

    res.json({ success: true, productId });
});

// DELETE /api/users/me   body: { password }
exports.deleteMe = catchAsync(async (req, res) => {
    const { password } = req.body;

    if (!password) {
        return res
            .status(400)
            .json({ success: false, message: "رمز عبور را وارد کنید" });
    }

    const user = await User.findById(req.user._id).select("+password");
    if (!user || !(await user.matchPassword(password))) {
        return res
            .status(400)
            .json({ success: false, message: "رمز عبور اشتباه است" });
    }

    // داده‌های وابسته به کاربر
    await Wishlist.deleteOne({ user: user._id });
    await Cart.deleteOne({ user: user._id });

    // نظرهای کاربر روی محصولات حذف نمی‌شن، فقط ناشناس می‌شن
    await Product.updateMany(
        { "reviews.user": user._id },
        { $set: { "reviews.$[r].isAnonymous": true } },
        { arrayFilters: [{ "r.user": user._id }] },
    );

    await User.deleteOne({ _id: user._id });

    clearTokenCookie(res);
    res.json({ success: true, message: "حساب کاربری شما حذف شد" });
});