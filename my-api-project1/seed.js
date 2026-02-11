// Script to seed initial products into the database
require('dotenv').config();
const mongoose = require('mongoose');
const Product = require('./models/Product');

const connectDB = async () => {
  try {
    await mongoose.connect(process.env.MONGO_URI);
    console.log('Connected to MongoDB');
  } catch (error) {
    console.error('MongoDB connection error:', error);
    process.exit(1);
  }
};

const seedProducts = async () => {
  try {
    // Clear existing products
    await Product.deleteMany({});
    console.log('Cleared existing products');

    const products = [
      {
        name: "Men's Performance T-Shirt",
        code: 'AT24-128',
        price: 649,
        color: 'Navy Blue',
        category: 'trending',
        image: 'https://dummyimage.com/400x500/667eea/ffffff&text=M+Performance',
        description: 'Premium performance tee with moisture-wicking technology'
      },
      {
        name: "Round Neck Active T-Shirt",
        code: 'AT24-178',
        price: 439,
        color: 'Black',
        category: 'trending',
        image: 'https://dummyimage.com/400x500/1a1a1a/ffffff&text=Active+Tee',
        description: 'Comfortable active wear for everyday use'
      },
      {
        name: "Men's Graphic T-Shirt",
        code: 'AT24-110',
        price: 499,
        color: 'Charcoal',
        category: 'trending',
        image: 'https://dummyimage.com/400x500/333333/ffffff&text=Graphic+Tee',
        description: 'Stylish graphic design with superior comfort'
      },
      {
        name: "Women's Legging",
        code: 'AL24-506',
        price: 775,
        color: 'Navy Blue',
        category: 'bestseller',
        image: 'https://dummyimage.com/400x500/FF6B9D/ffffff&text=Legging+Navy',
        description: 'High-waist legging with compression support'
      },
      {
        name: "Women's Legging",
        code: 'AL24-509',
        price: 775,
        color: 'Black',
        category: 'bestseller',
        image: 'https://dummyimage.com/400x500/2a2a2a/ffffff&text=Legging+Black',
        description: 'Classic black legging for all-day wear'
      },
      {
        name: "Graphic Active T-Shirt",
        code: 'AT24-183',
        price: 399,
        color: 'Pink',
        category: 'bestseller',
        image: 'https://dummyimage.com/400x500/ff69b4/ffffff&text=Pink+Tee',
        description: 'Trendy pink graphic tee'
      },
      {
        name: "Men's Tank Top",
        code: 'AV24-209',
        price: 289,
        color: 'Black',
        category: 'trending',
        image: 'https://dummyimage.com/400x500/1a1a1a/ffffff&text=Tank+Top',
        description: 'Sleeveless tank for maximum comfort'
      },
      {
        name: "Active Printed T-Shirt",
        code: 'AT24-180',
        price: 549,
        color: 'Purple',
        category: 'bestseller',
        image: 'https://dummyimage.com/400x500/764ba2/ffffff&text=Purple+Tee',
        description: 'Purple printed active shirt'
      },
      {
        name: "Women's Sports Bra",
        code: 'AS24-210',
        price: 549,
        color: 'Black',
        category: 'women',
        image: 'https://dummyimage.com/400x500/1a1a1a/ffffff&text=Sports+Bra',
        description: 'High-support sports bra'
      },
      {
        name: "Men's Shorts",
        code: 'AS24-211',
        price: 399,
        color: 'Navy',
        category: 'men',
        image: 'https://dummyimage.com/400x500/1a3a5a/ffffff&text=Shorts',
        description: 'Comfortable athletic shorts'
      },
      {
        name: "Kids Performance Shirt",
        code: 'AK24-212',
        price: 299,
        color: 'Blue',
        category: 'kids',
        image: 'https://dummyimage.com/400x500/4169ff/ffffff&text=Kids+Shirt',
        description: 'Premium kids active wear'
      },
      {
        name: "Accessories Pack",
        code: 'AA24-213',
        price: 199,
        color: 'Multi',
        category: 'accessories',
        image: 'https://dummyimage.com/400x500/FF8C00/ffffff&text=Accessories',
        description: 'Includes headband, wristband, socks'
      },
      {
        name: "Sale Item - T-Shirt",
        code: 'AS24-214',
        price: 199,
        color: 'White',
        category: 'sale',
        discount: 60,
        image: 'https://dummyimage.com/400x500/ffffff/333333&text=Sale+Item',
        description: 'Limited time sale item'
      }
    ];

    const createdProducts = await Product.insertMany(products);
    console.log(`✅ Successfully created ${createdProducts.length} products`);
  } catch (error) {
    console.error('Error seeding products:', error);
  } finally {
    await mongoose.disconnect();
    console.log('Disconnected from MongoDB');
  }
};

// Run the seed
connectDB().then(() => seedProducts());
