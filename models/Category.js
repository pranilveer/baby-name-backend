// models/Category.js
const mongoose = require('mongoose');

const categorySchema = new mongoose.Schema(
  {
    name: {
      type: String,
      required: [true, 'Category name is required'],
      unique: true,
      trim: true,
      lowercase: true,
    },
    displayName: {
      type: String,
      required: [true, 'Display name is required'],
      trim: true,
    },
    emoji: String,
    gender: {
      type: String,
      enum: ['boy', 'girl', 'both', 'unisex'],
      default: 'both',
    },
    displayOrder: {
      type: Number,
      default: 0,
    },
  },
  { timestamps: true }
);

// Index for sorting
categorySchema.index({ displayOrder: 1 });

module.exports = mongoose.model('Category', categorySchema);