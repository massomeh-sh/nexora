const express = require('express');
const { protect } = require('../middleware/auth');
const c = require('../controllers/userController');

const router = express.Router();

router.use(protect);

router.get('/me', c.getMe);
router.put('/me', c.updateMe);
router.put('/me/password', c.changePassword);
router.get('/me/summary', c.getSummary);
router.delete('/me', c.deleteMe);


router.get('/me/orders', c.getMyOrders);
router.get('/me/reviews', c.getMyReviews);
router.put('/me/reviews/:reviewId', c.updateMyReview);
router.delete('/me/reviews/:reviewId', c.deleteMyReview);


router.get('/me/addresses', c.getAddresses);
router.post('/me/addresses', c.addAddress);
router.put('/me/addresses/:addressId', c.updateAddress);
router.delete('/me/addresses/:addressId', c.deleteAddress);

router.get('/me/wishlist', c.getWishlist);
router.post('/me/wishlist/:productId', c.toggleWishlist);


router.get("/me/recently-viewed", c.getRecentlyViewed);
router.post("/me/recently-viewed/:productId", c.addRecentlyViewed);
router.delete("/me/recently-viewed/:productId", c.removeRecentlyViewed);

module.exports = router;