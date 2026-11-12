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
const { uploadReviewImages } = require('../middleware/reviewUpload');

const router = express.Router();

router.use(protect);

router.post('/', createOrder);
router.get('/my', getMyOrders);
router.put('/:id/status', admin, updateOrderStatus);
router.get('/:id', getOrderById);

router.post('/:orderId/items/:itemId/review', uploadReviewImages, createOrderItemReview);
router.put('/:orderId/items/:itemId/rating', rateOrderItem);
router.put('/:id/cancel', cancelMyOrder);
router.put('/:orderId/items/:itemId/cancel', cancelOrderItem);

module.exports = router;