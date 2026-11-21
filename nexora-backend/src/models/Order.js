const mongoose = require('mongoose');

const orderItemSchema = new mongoose.Schema({
    product: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'Product',
        required: true,
    },
    variantId: { type: mongoose.Schema.Types.ObjectId },
    color: { type: String, default: '' },
    colorCode: { type: String, default: '' },
    name: { type: String, required: true },
    image: { type: String },
    quantity: { type: Number, required: true },
    price: { type: Number, required: true },
    originalPrice: { type: Number, required: true },
    brand: { type: String, default: '' },

    reviewed: { type: Boolean, default: false },
    cancelled: { type: Boolean, default: false },
});

const orderSchema = new mongoose.Schema(
    {
        user: {
            type: mongoose.Schema.Types.ObjectId,
            ref: 'User',
            required: true,
        },
        orderNumber: { type: Number, unique: true, sparse: true },
        items: [orderItemSchema],
        shippingAddress: {
            fullName: { type: String },
            addressName: { type: String, trim: true, maxlength: 50 },
            province: { type: String, required: true },
            city: { type: String, required: true },
            address: { type: String, required: true },
            postalCode: { type: String },
            receiverPhone: { type: String, required: true },
        },
        note: { type: String, default: '' },
        paymentMethod: {
            type: String,
            enum: ['zarinpal', 'cash_on_delivery'],
            default: 'zarinpal',
        },
        isPaid: { type: Boolean, default: false },
        paidAt: { type: Date },
        itemsPrice: { type: Number, required: true, default: 0 },
        shippingPrice: { type: Number, required: true, default: 0 },
        totalPrice: { type: Number, required: true, default: 0 },
        status: {
            type: String,
            enum: ['pending', 'processing', 'shipped', 'delivered', 'cancelled', 'returned'],
            default: 'pending',
        },
        position: {
            lat: Number,
            lng: Number
        },
    },
    { timestamps: true }
);

module.exports = mongoose.model('Order', orderSchema);