const MenuItem = require('../models/MenuItem');
const Category = require('../models/Category');

// Get all menu items with filters
exports.getMenuItems = async (req, res) => {
  try {
    const { search, category, sort = 'name', page = 1, limit = 20 } = req.query;

    let query = { availability: true };

    if (category) {
      query.categoryId = category;
    }

    if (search) {
      query.$text = { $search: search };
    }

    const sortOptions = {
      name: { name: 1 },
      price: { price: 1 },
      popularity: { popularity: -1 }
    };

    const items = await MenuItem.find(query)
      .populate('categoryId', 'name')
      .sort(sortOptions[sort] || sortOptions.name)
      .limit(parseInt(limit))
      .skip((parseInt(page) - 1) * parseInt(limit));

    const total = await MenuItem.countDocuments(query);

    res.json({
      items,
      total,
      page: parseInt(page),
      pages: Math.ceil(total / limit)
    });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

// Get all categories
exports.getCategories = async (req, res) => {
  try {
    const categories = await Category.find({ active: true })
      .sort({ displayOrder: 1 });
    res.json(categories);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

// Create menu item (Admin only)
exports.createMenuItem = async (req, res) => {
  try {
    const item = await MenuItem.create(req.body);
    const populatedItem = await MenuItem.findById(item._id)
      .populate('categoryId', 'name');
    res.status(201).json(populatedItem);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

// Update menu item (Admin only)
exports.updateMenuItem = async (req, res) => {
  try {
    const item = await MenuItem.findByIdAndUpdate(
      req.params.id,
      req.body,
      { new: true, runValidators: true }
    ).populate('categoryId', 'name');

    if (!item) {
      return res.status(404).json({ error: 'Menu item not found' });
    }

    res.json(item);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

// Delete menu item (Admin only)
exports.deleteMenuItem = async (req, res) => {
  try {
    const item = await MenuItem.findByIdAndDelete(req.params.id);

    if (!item) {
      return res.status(404).json({ error: 'Menu item not found' });
    }

    res.json({ message: 'Menu item deleted successfully' });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

// Create category (Admin only)
exports.createCategory = async (req, res) => {
  try {
    const category = await Category.create(req.body);
    res.status(201).json(category);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

// Update category (Admin only)
exports.updateCategory = async (req, res) => {
  try {
    const category = await Category.findByIdAndUpdate(
      req.params.id,
      req.body,
      { new: true, runValidators: true }
    );

    if (!category) {
      return res.status(404).json({ error: 'Category not found' });
    }

    res.json(category);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};