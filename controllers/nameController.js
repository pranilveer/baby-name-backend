// controllers/nameController.js
const Name = require('../models/Name');

class NameController {
  // Get names by gender and subcategory
  static async getNamesByCategory(req, res) {
    try {
      const { gender, subcategory } = req.params;
      const { limit = 20, page = 1 } = req.query;

      let filter = { subcategories: subcategory };
      if (subcategory === 'unisex') {
        filter.gender = 'unisex';
      } else if (gender !== 'all') {
        filter.gender = gender;
      }

      const names = await Name.find(filter)
        .select('name meaning origin region pronunciation popularity')
        .limit(Number(limit))
        .skip((Number(page) - 1) * Number(limit))
        .sort({ popularity: -1, name: 1 });

      const total = await Name.countDocuments(filter);

      res.json({
        success: true,
        data: names,
        pagination: {
          current: Number(page),
          total: Math.ceil(total / limit),
          count: names.length,
          totalRecords: total,
        },
      });
    } catch (error) {
      res.status(500).json({
        success: false,
        message: 'Error fetching names',
        error: error.message,
      });
    }
  }

  // Search names
  static async searchNames(req, res) {
    try {
      const { q, gender, category, limit = 20, page = 1 } = req.query;

      if (!q) {
        return res.status(400).json({
          success: false,
          message: 'Search query is required',
        });
      }

      let filter = { $text: { $search: q } };
      if (gender && gender !== 'all') {
        filter.gender = gender;
      }
      if (category) {
        filter.subcategories = category;
      }

      const names = await Name.find(filter, { score: { $meta: 'textScore' } })
        .select('name meaning origin region pronunciation')
        .sort({ score: { $meta: 'textScore' } })
        .limit(Number(limit))
        .skip((Number(page) - 1) * Number(limit));

      const total = await Name.countDocuments(filter);

      res.json({
        success: true,
        data: names,
        pagination: {
          current: Number(page),
          total: Math.ceil(total / limit),
          count: names.length,
          totalRecords: total,
        },
      });
    } catch (error) {
      res.status(500).json({
        success: false,
        message: 'Error searching names',
        error: error.message,
      });
    }
  }
}

module.exports = NameController;