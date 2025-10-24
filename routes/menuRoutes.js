const express = require('express');
const router = express.Router();
const menuController = require('../controllers/menuController');
const { authenticateToken, authorize } = require('../middleware/auth');

// Public routes
router.get('/items', menuController.getMenuItems);
router.get('/categories', menuController.getCategories);

// Admin only routes
router.post('/items', authenticateToken, authorize('admin'), menuController.createMenuItem);
router.put('/items/:id', authenticateToken, authorize('admin'), menuController.updateMenuItem);
router.delete('/items/:id', authenticateToken, authorize('admin'), menuController.deleteMenuItem);

router.post('/categories', authenticateToken, authorize('admin'), menuController.createCategory);
router.put('/categories/:id', authenticateToken, authorize('admin'), menuController.updateCategory);

module.exports = router;