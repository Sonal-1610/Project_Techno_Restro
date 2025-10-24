const mongoose = require('mongoose');

const menuItemSchema = new mongoose.Schema({
  name: {
    type: String,
    required: [true, 'Item name is required'],
    trim: true
  },
  description: {
    type: String,
    trim: true
  },
  price: {
    type: Number,
    required: [true, 'Price is required'],
    min: 0
  },
  categoryId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'Category',
    required: [true, 'Category is required']
  },
  imageUrl: {
    type: String,
    trim: true
  },
  availability: {
    type: Boolean,
    default: true
  },
  tags: [{
    type: String,
    trim: true
  }],
  popularity: {
    type: Number,
    default: 0
  },
  createdAt: {
    type: Date,
    default: Date.now
  }
});

// Compound index for performance
menuItemSchema.index({ categoryId: 1, name: 1 });
menuItemSchema.index({ name: 'text', tags: 'text' });

module.exports = mongoose.model('MenuItem', menuItemSchema);