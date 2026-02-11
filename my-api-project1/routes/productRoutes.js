const express = require('express');
const router = express.Router();
const controller = require('../controllers/productController');

// Get all products with optional filters
router.get('/', controller.getAllProducts);

// Get products by category
router.get('/category/:category', controller.getByCategory);

// Get single product
router.get('/:id', controller.getProductById);

// Create product (admin)
router.post('/', controller.createProduct);

// Bulk insert products
router.post('/bulk/insert', controller.bulkInsert);

// Update product (admin)
router.put('/:id', controller.updateProduct);

// Delete product (admin)
router.delete('/:id', controller.deleteProduct);

module.exports = router;
