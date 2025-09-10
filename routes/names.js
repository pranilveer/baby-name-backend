// routes/names.js
const express = require('express');
const router = express.Router();
const NameController = require('../controllers/nameController');

router.get('/:gender/:subcategory', NameController.getNamesByCategory);
router.get('/search', NameController.searchNames);

module.exports = router;