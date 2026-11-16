const mongoose = require("mongoose");
const User = require("../models/User");
const Order = require("../models/Order");
const Product = require("../models/Product");
const Counter = require("../models/Counter");
const Wishlist = require("../models/Wishlist");
const WISHLIST_POPULATE_FIELDS =
    "name slug images price discountPrice countInStock";

const catchAsync = (fn) => (req, res, next) =>
    Promise.resolve(fn(req, res, next)).catch(next);

const pick = (obj, fields) =>
    fields.reduce(
        (acc, f) => (obj[f] !== undefined ? { ...acc, [f]: obj[f] } : acc),
        {},
    );

const ADDRESS_FIELDS = [
    "receiverName",
    "receiverPhone",
    "province",
    "city",
    "detail",
    "postalCode",
    "isDefault",
];

const hasDiscount = (p) =>
    p.discountPrice && p.discountPrice > 0 && p.discountPrice < p.price;

const finalPrice = (p) => (hasDiscount(p) ? p.discountPrice : p.price || 0);

const discountPercent = (p) =>
    hasDiscount(p) ? Math.round((1 - p.discountPrice / p.price) * 100) : 0;

// ---------- حساب کاربری ----------

// GET /api/users/me
exports.getMe = catchAsync(async (req, res) => {
    const user = await User.findById(req.user._id);
    res.json({ success: true, user });
});

// PUT /api/users/me
exports.updateMe = catchAsync(async (req, res) => {
    const updates = pick(req.body, ["name", "phone"]);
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
        return res
            .status(400)
            .json({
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

    const wishlist = await Wishlist.findOne({ user: req.user._id }).lean();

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
    const { sort = "newest" } = req.query;

    if (!["newest", "cheapest", "expensive"].includes(sort)) {
        return res
            .status(400)
            .json({ success: false, message: "نوع مرتب‌سازی نامعتبر است" });
    }

    const wishlist = await Wishlist.findOne({ user: req.user._id })
        .populate("products", WISHLIST_POPULATE_FIELDS)
        .lean();

    // محصولاتی که بعداً از فروشگاه حذف شده‌اند null می‌شوند، پس حذفشان می‌کنیم
    let products = (wishlist ? wishlist.products : [])
        .filter(Boolean)
        .map((p) => ({
            ...p,
            finalPrice: finalPrice(p),
            discountPercent: discountPercent(p),
        }));

    if (sort === "cheapest") {
        products.sort((a, b) => a.finalPrice - b.finalPrice);
    } else if (sort === "expensive") {
        products.sort((a, b) => b.finalPrice - a.finalPrice);
    } else {
        // newest: آخرین محصولِ اضافه‌شده اول
        products.reverse();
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

    const wishlist = await Wishlist.findOneAndUpdate(
        { user: req.user._id },
        { $setOnInsert: { user: req.user._id, products: [] } },
        { new: true, upsert: true },
    );

    const exists = wishlist.products.some((id) => id.toString() === productId);
    if (exists) wishlist.products.pull(productId);
    else wishlist.products.push(productId);

    await wishlist.save();
    res.json({ success: true, added: !exists, wishlist: wishlist.products });
});
