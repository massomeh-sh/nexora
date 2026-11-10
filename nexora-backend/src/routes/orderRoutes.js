const express = require('express');
const {
    createOrder,
    getMyOrders,
    getOrderById,
    updateOrderStatus,
    createOrderItemReview,
    rateOrderItem,
    cancelMyOrder,
    cancelOrderItem
} = require('../controllers/orderController');
const { protect, admin } = require('../middleware/auth');
const { profile } = require('console');
const { uploadReviewImages } = require('../middleware/reviewUpload');

const router = express.Router();

router.use(protect);

router.post('/', createOrder);
router.put('/:id/status', protect, admin, updateOrderStatus);
router.get('/my', getMyOrders);
router.get('/:id', getOrderById);
router.get("/me/orders", protect, getMyOrders);
router.post('/:orderId/items/:itemId/review', protect, uploadReviewImages, createOrderItemReview);
router.put('/:orderId/items/:itemId/rating', protect, rateOrderItem);
router.put('/:id/cancel', protect, cancelMyOrder);
router.put('/:orderId/items/:itemId/cancel', protect, cancelOrderItem);


module.exports = router;
