require('dotenv').config();
const express = require('express');
const cors = require('cors');

const app = express();

// Middleware
app.use(cors());
app.use(express.json());

// Mock products data for testing
const mockProducts = [
  {
    _id: '1',
    name: "Men's Performance T-Shirt",
    code: 'AT24-128',
    price: 649,
    color: 'Navy Blue',
    category: 'trending',
    description: 'Premium performance tee with moisture-wicking technology'
  },
  {
    _id: '2',
    name: "Round Neck Active T-Shirt",
    code: 'AT24-178',
    price: 439,
    color: 'Black',
    category: 'trending',
    description: 'Comfortable active wear for everyday use'
  },
  {
    _id: '3',
    name: "Men's Graphic T-Shirt",
    code: 'AT24-110',
    price: 499,
    color: 'Charcoal',
    category: 'trending',
    description: 'Stylish graphic design with superior comfort'
  },
  {
    _id: '4',
    name: "Women's Legging",
    code: 'AL24-506',
    price: 775,
    color: 'Navy Blue',
    category: 'bestseller',
    description: 'High-waist legging with compression support'
  },
  {
    _id: '5',
    name: "Women's Legging",
    code: 'AL24-509',
    price: 775,
    color: 'Black',
    category: 'bestseller',
    description: 'Classic black legging for all-day wear'
  },
  {
    _id: '6',
    name: "Graphic Active T-Shirt",
    code: 'AT24-183',
    price: 399,
    color: 'Pink',
    category: 'bestseller',
    description: 'Trendy pink graphic tee'
  },
  {
    _id: '7',
    name: "Men's Tank Top",
    code: 'AV24-209',
    price: 289,
    color: 'Black',
    category: 'trending',
    description: 'Sleeveless tank for maximum comfort'
  },
  {
    _id: '8',
    name: "Active Printed T-Shirt",
    code: 'AT24-180',
    price: 549,
    color: 'Purple',
    category: 'bestseller',
    description: 'Purple printed active shirt'
  },
  {
    _id: '9',
    name: "Women's Sports Bra",
    code: 'AS24-210',
    price: 549,
    color: 'Black',
    category: 'women',
    description: 'High-support sports bra'
  },
  {
    _id: '10',
    name: "Men's Shorts",
    code: 'AS24-211',
    price: 399,
    color: 'Navy',
    category: 'men',
    description: 'Comfortable athletic shorts'
  },
  {
    _id: '11',
    name: "Kids Performance Shirt",
    code: 'AK24-212',
    price: 299,
    color: 'Blue',
    category: 'kids',
    description: 'Premium kids active wear'
  },
  {
    _id: '12',
    name: "Accessories Pack",
    code: 'AA24-213',
    price: 199,
    color: 'Multi',
    category: 'accessories',
    description: 'Includes headband, wristband, socks'
  },
  {
    _id: '13',
    name: "Sale Item - T-Shirt",
    code: 'AS24-214',
    price: 199,
    color: 'White',
    category: 'sale',
    discount: 60,
    description: 'Limited time sale item'
  }
];

// Health check endpoint
app.get('/health', (req, res) => {
  res.json({ status: 'ok', message: 'Backend is running in DEMO mode' });
});

// Get all products with optional filters
app.get('/api/products', (req, res) => {
  try {
    const { category, minPrice, maxPrice } = req.query;
    
    let filtered = [...mockProducts];
    
    if (category) {
      filtered = filtered.filter(p => p.category === category);
    }
    
    if (minPrice) {
      filtered = filtered.filter(p => p.price >= parseFloat(minPrice));
    }
    
    if (maxPrice) {
      filtered = filtered.filter(p => p.price <= parseFloat(maxPrice));
    }
    
    res.json({
      success: true,
      data: filtered
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message
    });
  }
});

// Get products by category
app.get('/api/products/category/:category', (req, res) => {
  try {
    const { category } = req.params;
    const products = mockProducts.filter(p => p.category === category);
    
    res.json({
      success: true,
      data: products
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message
    });
  }
});

// Get single product by ID
app.get('/api/products/:id', (req, res) => {
  try {
    const { id } = req.params;
    const product = mockProducts.find(p => p._id === id);
    
    if (!product) {
      return res.status(404).json({
        success: false,
        message: 'Product not found'
      });
    }
    
    res.json({
      success: true,
      data: product
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message
    });
  }
});

// Get all users (mock)
app.get('/api/users', (req, res) => {
  res.json({
    success: true,
    data: [
      { _id: '1', name: 'John Doe', email: 'john@example.com' }
    ]
  });
});

// Error handler
app.use((err, req, res, next) => {
  console.error('Error:', err);
  res.status(err.status || 500).json({
    success: false,
    message: err.message || 'Internal Server Error'
  });
});

// 404 handler
app.use((req, res) => {
  res.status(404).json({
    success: false,
    message: 'Route not found'
  });
});

// Start server
const PORT = process.env.PORT || 5000;
app.listen(PORT, () => {
  console.log('\n✅ Backend Server Running in DEMO MODE!');
  console.log(`📍 API: http://localhost:${PORT}/api/products`);
  console.log(`💚 Health: http://localhost:${PORT}/health`);
  console.log('\n📚 Available Endpoints:');
  console.log(`   GET  /api/products`);
  console.log(`   GET  /api/products/:id`);
  console.log(`   GET  /api/products/category/:category`);
  console.log(`   GET  /api/users`);
  console.log(`   GET  /health`);
  console.log('\n⚡ This is DEMO mode - no database required!');
  console.log('🔀 Switch to index.js to use full backend with MongoDB\n');
});
