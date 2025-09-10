// models/Name.js
const mongoose = require('mongoose');

const nameSchema = new mongoose.Schema(
  {
    name: {
      type: String,
      required: [true, 'Name is required'],
      trim: true,
      maxlength: [50, 'Name cannot exceed 50 characters'],
    },
    gender: {
      type: String,
      required: [true, 'Gender is required'],
      enum: ['boy', 'girl', 'unisex'],
    },
    subcategories: {
      type: [String],
      required: [true, 'At least one subcategory is required'],
    },
    meaning: {
      type: String,
      required: [true, 'Meaning is required'],
      maxlength: [200, 'Meaning cannot exceed 200 characters'],
    },
    origin: {
      type: String,
      required: [true, 'Origin is required'],
    },
    region: {
      type: String,
      enum: ['North Indian', 'South Indian', 'Bengali', 'Punjabi', 'All India'],
    },
    popularity: {
      type: Number,
      default: 0,
      min: [0, 'Popularity cannot be negative'],
      max: [100, 'Popularity cannot exceed 100'],
    },
    pronunciation: String,
  },
  { timestamps: true }
);

// Indexes for performance
nameSchema.index({ gender: 1, subcategories: 1 });
nameSchema.index({ name: 'text', meaning: 'text' });

module.exports = mongoose.model('Name', nameSchema);