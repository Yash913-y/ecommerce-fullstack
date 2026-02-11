const Product = require('../models/Product');
const asyncHandler = require('../utils/asyncHandler');

// Get all products
exports.getAllProducts = asyncHandler(async (req, res) => {
  const { category, minPrice, maxPrice } = req.query;
  
  let filter = {};
  if (category) filter.category = category;
  if (minPrice || maxPrice) {
    filter.price = {};
    if (minPrice) filter.price.$gte = parseFloat(minPrice);
    if (maxPrice) filter.price.$lte = parseFloat(maxPrice);
  }
  
  const products = await Product.find(filter);
  res.status(200).json({
    success: true,
    data: products
  });
});

// Get product by ID
exports.getProductById = asyncHandler(async (req, res) => {
  const product = await Product.findById(req.params.id);
  
  if (!product) {
    return res.status(404).json({
      success: false,
      message: 'Product not found'
    });
  }
  
  res.status(200).json({
    success: true,
    data: product
  });
});

// Create product (admin)
exports.createProduct = asyncHandler(async (req, res) => {
  const product = await Product.create(req.body);
  
  res.status(201).json({
    success: true,
    data: product
  });
});

// Update product (admin)
exports.updateProduct = asyncHandler(async (req, res) => {
  const product = await Product.findByIdAndUpdate(req.params.id, req.body, {
    new: true,
    runValidators: true
  });
  
  if (!product) {
    return res.status(404).json({
      success: false,
      message: 'Product not found'
    });
  }
  
  res.status(200).json({
    success: true,
    data: product
  });
});

// Delete product (admin)
exports.deleteProduct = asyncHandler(async (req, res) => {
  const product = await Product.findByIdAndDelete(req.params.id);
  
  if (!product) {
    return res.status(404).json({
      success: false,
      message: 'Product not found'
    });
  }
  
  res.status(200).json({
    success: true,
    message: 'Product deleted successfully'
  });
});

// Bulk insert products
exports.bulkInsert = asyncHandler(async (req, res) => {
  const { products } = req.body;
  
  if (!Array.isArray(products)) {
    return res.status(400).json({
      success: false,
      message: 'Products should be an array'
    });
  }
  
  const result = await Product.insertMany(products);
  
  res.status(201).json({
    success: true,
    count: result.length,
    data: result
  });
});

// Get products by category
exports.getByCategory = asyncHandler(async (req, res) => {
  const { category } = req.params;
  const products = await Product.find({ category });
  
  res.status(200).json({
    success: true,
    data: products
  });
});
