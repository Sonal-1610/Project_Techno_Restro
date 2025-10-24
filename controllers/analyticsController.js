const Order = require('../models/Order');
const MenuItem = require('../models/MenuItem');

exports.getDashboardAnalytics = async (req, res) => {
  try {
    const today = new Date();
    today.setHours(0, 0, 0, 0);

    // Today's orders count
    const todayOrders = await Order.countDocuments({
      createdAt: { $gte: today },
      status: { $ne: 'canceled' }
    });

    // Today's revenue
    const todayRevenueResult = await Order.aggregate([
      {
        $match: {
          createdAt: { $gte: today },
          status: { $ne: 'canceled' }
        }
      },
      {
        $group: {
          _id: null,
          total: { $sum: '$total' }
        }
      }
    ]);

    const todayRevenue = todayRevenueResult[0]?.total || 0;

    // Revenue by category
    const revenueByCategory = await Order.aggregate([
      { $match: { status: { $ne: 'canceled' } } },
      { $unwind: '$items' },
      {
        $lookup: {
          from: 'menuitems',
          localField: 'items.menuItemId',
          foreignField: '_id',
          as: 'item'
        }
      },
      { $unwind: '$item' },
      {
        $lookup: {
          from: 'categories',
          localField: 'item.categoryId',
          foreignField: '_id',
          as: 'category'
        }
      },
      { $unwind: '$category' },
      {
        $group: {
          _id: '$category.name',
          revenue: {
            $sum: { $multiply: ['$items.qty', '$items.price'] }
          }
        }
      },
      { $sort: { revenue: -1 } }
    ]);

    // Top items by popularity
    const topItems = await MenuItem.find()
      .sort({ popularity: -1 })
      .limit(10)
      .select('name popularity price');

    res.json({
      todayOrders,
      todayRevenue,
      revenueByCategory,
      topItems
    });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};