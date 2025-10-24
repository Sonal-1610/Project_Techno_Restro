const express = require('express');
const router = express.Router();
const analyticsController = require('../controllers/analyticsController');
const { authenticateToken, authorize } = require('../middleware/auth');

// Admin/Staff routes
router.get('/dashboard', authenticateToken, authorize('admin', 'staff'), analyticsController.getDashboardAnalytics);

module.exports = router;