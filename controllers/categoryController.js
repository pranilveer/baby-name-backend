// controllers/categoryController.js
const Category = require('../models/Category');

class CategoryController {
  // Get all categories
  static async getAllCategories(req, res) {
    try {
      const categories = await Category.find().sort({ displayOrder: 1, displayName: 1 });
      res.json({
        success: true,
        data: categories,
        count: categories.length,
      });
    } catch (error) {
      res.status(500).json({
        success: false,
        message: 'Error fetching categories',
        error: error.message,
      });
    }
  }
}

module.exports = CategoryController;