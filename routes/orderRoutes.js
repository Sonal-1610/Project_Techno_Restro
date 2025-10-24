const express = require('express');
const router = express.Router();
const orderController = require('../controllers/orderController');
const { authenticateToken, authorize } = require('../middleware/auth');

// Public route
router.post('/', orderController.placeOrder);

// Staff/Admin routes
router.get('/', authenticateToken, authorize('staff', 'admin'), orderController.getOrders);
router.patch('/:id/status', authenticateToken, authorize('staff', 'admin'), orderController.updateOrderStatus);

// Customer route
router.get('/me', authenticateToken, orderController.getCustomerOrders);

module.exports = router;