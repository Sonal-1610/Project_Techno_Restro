const QRCode = require('qrcode');
const Table = require('../models/Table');

// Create table (Admin only)
exports.createTable = async (req, res) => {
  try {
    const { number } = req.body;

    const qrSlug = `table-${number}-${Date.now()}`;
    const table = await Table.create({ number, qrSlug });

    res.status(201).json(table);
  } catch (error) {
    if (error.code === 11000) {
      return res.status(400).json({ error: 'Table number already exists' });
    }
    res.status(500).json({ error: error.message });
  }
};

// Get all tables (Admin/Staff)
exports.getAllTables = async (req, res) => {
  try {
    const tables = await Table.find().sort({ number: 1 });
    res.json(tables);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

// Generate QR code for table (Admin only)
exports.generateQRCode = async (req, res) => {
  try {
    const table = await Table.findById(req.params.id);

    if (!table) {
      return res.status(404).json({ error: 'Table not found' });
    }

    const menuUrl = `${process.env.FRONTEND_URL}/m/${table.qrSlug}`;
    const qrImage = await QRCode.toDataURL(menuUrl);

    res.json({
      qrImage,
      url: menuUrl,
      table
    });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

// Get table by QR slug (Public)
exports.getTableBySlug = async (req, res) => {
  try {
    const table = await Table.findOne({ qrSlug: req.params.slug });

    if (!table) {
      return res.status(404).json({ error: 'Table not found' });
    }

    res.json({
      table: {
        id: table._id,
        number: table.number
      }
    });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};