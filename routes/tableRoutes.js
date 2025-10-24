const express = require('express');
const router = express.Router();
const tableController = require('../controllers/tableController');
const { authenticateToken, authorize } = require('../middleware/auth');

// Public route
router.get('/by-slug/:slug', tableController.getTableBySlug);

// Admin only routes
router.post('/', authenticateToken, authorize('admin'), tableController.createTable);
router.get('/:id/qr', authenticateToken, authorize('admin'), tableController.generateQRCode);

// Admin/Staff routes
router.get('/', authenticateToken, authorize('admin', 'staff'), tableController.getAllTables);

module.exports = router;