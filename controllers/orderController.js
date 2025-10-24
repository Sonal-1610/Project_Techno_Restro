const Order = require('../models/Order');
const MenuItem = require('../models/MenuItem');

// Place order (Public/Customer)
exports.placeOrder = async (req, res) => {
  try {
    const { tableId, items, customerName, customerId } = req.body;

    // Calculate totals
    let subtotal = 0;
    const populatedItems = await Promise.all(
      items.map(async (item) => {
        const menuItem = await MenuItem.findById(item.menuItemId);
        if (!menuItem) {
          throw new Error(`Menu item ${item.menuItemId} not found`);
        }
        const itemTotal = menuItem.price * item.qty;
        subtotal += itemTotal;
        return {
          ...item,
          price: menuItem.price
        };
      })
    );

    const tax = subtotal * 0.08; // 8% tax
    const total = subtotal + tax;

    const order = await Order.create({
      tableId,
      items: populatedItems,
      subtotal,
      tax,
      total,
      customerName,
      customerId
    });

    // Update popularity for each item
    for (const item of items) {
      await MenuItem.findByIdAndUpdate(item.menuItemId, {
        $inc: { popularity: item.qty }
      });
    }

    const populatedOrder = await Order.findById(order._id)
      .populate('tableId', 'number')
      .populate('items.menuItemId', 'name price');

    res.status(201).json(populatedOrder);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

// Get orders (Staff/Admin)
exports.getOrders = async (req, res) => {
  try {
    const { status, table, page = 1, limit = 20 } = req.query;

    let query = {};
    if (status) query.status = status;
    if (table) query.tableId = table;

    const orders = await Order.find(query)
      .populate('tableId', 'number')
      .populate('items.menuItemId', 'name price')
      .sort({ createdAt: -1 })
      .limit(parseInt(limit))
      .skip((parseInt(page) - 1) * parseInt(limit));

    const total = await Order.countDocuments(query);

    res.json({
      orders,
      total,
      page: parseInt(page),
      pages: Math.ceil(total / limit)
    });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

// Update order status (Staff/Admin)
exports.updateOrderStatus = async (req, res) => {
  try {
    const { status } = req.body;

    const order = await Order.findByIdAndUpdate(
      req.params.id,
      { status, updatedAt: Date.now() },
      { new: true, runValidators: true }
    )
      .populate('tableId', 'number')
      .populate('items.menuItemId', 'name price');

    if (!order) {
      return res.status(404).json({ error: 'Order not found' });
    }

    res.json(order);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

// Get customer order history (Customer)
exports.getCustomerOrders = async (req, res) => {
  try {
    const orders = await Order.find({ customerId: req.user.id })
      .populate('tableId', 'number')
      .populate('items.menuItemId', 'name price')
      .sort({ createdAt: -1 });

    res.json(orders);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};