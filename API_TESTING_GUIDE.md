# Full-Stack API Testing Guide

## Quick Start

### 1. Start Backend Server
```bash
cd my-api-project1
npm start
```
Server runs on: http://localhost:5000

### 2. Start Frontend Server  
```bash
cd ecommerce-frontend
npm start
```
Frontend runs on: http://localhost:3002

### 3. Seed Database (Optional)
```bash
cd my-api-project1
npm run seed
```

## Testing the API

### Using PowerShell/Terminal

#### Get All Products
```powershell
Invoke-RestMethod -Uri "http://localhost:5000/api/products" -Method Get
```

#### Get Products by Category
```powershell
Invoke-RestMethod -Uri "http://localhost:5000/api/products/category/trending" -Method Get
```

#### Create a Product
```powershell
$body = @{
    name = "New T-Shirt"
    code = "NEW-001"
    price = 499
    color = "Red"
    category = "trending"
} | ConvertTo-Json

Invoke-RestMethod -Uri "http://localhost:5000/api/products" `
    -Method Post `
    -Headers @{"Content-Type"="application/json"} `
    -Body $body
```

### Using curl
```bash
# Get all products
curl http://localhost:5000/api/products

# Get by category
curl http://localhost:5000/api/products/category/women

# Create product
curl -X POST http://localhost:5000/api/products \
  -H "Content-Type: application/json" \
  -d '{
    "name":"New Product",
    "code":"NEW-002",
    "price":599,
    "color":"Blue",
    "category":"trending"
  }'
```

## Frontend Integration

### API Service Location
`ecommerce-frontend/src/services/api.js`

### Available Functions

#### Products
```javascript
import { productsAPI } from '../services/api';

// Get all products
const response = await productsAPI.getAll();

// Get by ID
const product = await productsAPI.getById('product_id');

// Get by category
const trending = await productsAPI.getByCategory('trending');
```

#### Users
```javascript
import { usersAPI } from '../services/api';

// Register user
await usersAPI.register({
  name: "John Doe",
  email: "john@example.com"
});

// Get all users
const users = await usersAPI.getAll();

// Update user
await usersAPI.updateUser('user_id', {
  name: "Jane Doe"
});
```

#### Auth
```javascript
import { authAPI } from '../services/api';

// Google login
authAPI.googleLogin();

// Regular login
await authAPI.login({
  email: "user@example.com",
  password: "password"
});

// Logout
authAPI.logout();
```

## Components Using API

### Products.js
- Fetches all products from `/api/products`
- Filters by category (trending, bestseller)
- Shows loading state and error handling
- Falls back to mock data if API unavailable

### Future Integrations
- Category pages (Men, Women, Kids, etc.) will fetch by category
- Sign In/Login pages will use auth API
- Shopping cart will use products API
- Order management will use users API

## Database Seeding

The `seed.js` script creates 13 sample products:

```javascript
[
  "Men's Performance T-Shirt" (AT24-128) - ₹649,
  "Round Neck Active T-Shirt" (AT24-178) - ₹439,
  "Men's Graphic T-Shirt" (AT24-110) - ₹499,
  "Women's Legging" (AL24-506) - ₹775,
  "Women's Legging" (AL24-509) - ₹775,
  "Graphic Active T-Shirt" (AT24-183) - ₹399,
  "Men's Tank Top" (AV24-209) - ₹289,
  "Active Printed T-Shirt" (AT24-180) - ₹549,
  "Women's Sports Bra" (AS24-210) - ₹549,
  "Men's Shorts" (AS24-211) - ₹399,
  "Kids Performance Shirt" (AK24-212) - ₹299,
  "Accessories Pack" (AA24-213) - ₹199,
  "Sale Item - T-Shirt" (AS24-214) - ₹199 (60% off)
]
```

## Architecture Overview

```
Frontend (React)
    ↓
API Service Layer (services/api.js)
    ↓
HTTP Requests (Fetch API)
    ↓
Backend (Express)
    ↓
Routes (routes/productRoutes.js)
    ↓
Controllers (controllers/productController.js)
    ↓
Models (models/Product.js)
    ↓
MongoDB Database
```

## Error Handling

### Frontend
- API service catches errors and logs them
- Components display user-friendly error messages
- Falls back to mock data if API unavailable
- Error boundary catches React errors

### Backend
- Async handler wraps all route handlers
- Global error middleware catches errors
- Mongoose validation errors are caught
- 404 errors for missing resources

## Environment Variables

### Frontend (.env)
```env
REACT_APP_API_URL=http://localhost:5000/api
```

### Backend (.env)
```env
MONGO_URI=mongodb://127.0.0.1:27017/testdb
PORT=5000
CLIENT_ID=google_oauth_client_id
CLIENT_SECRET=google_oauth_client_secret
```

## Troubleshooting

### "Cannot GET /api/products"
- Backend server not running
- Product routes not mounted in index.js
- Check: npm start in my-api-project1 directory

### Products not showing in frontend
- Check browser DevTools Network tab
- Verify backend is running on port 5000
- Check .env has correct REACT_APP_API_URL
- API error banner will show if backend unavailable
- Frontend uses mock data as fallback

### CORS errors
- Backend has cors() middleware enabled
- Both servers must be running
- Check Network tab for CORS error details

### Database connection issues
```bash
# Check MongoDB is running
mongosh

# Check connection string in .env
MONGO_URI=mongodb://127.0.0.1:27017/testdb
```

## Next Steps

1. ✅ API service layer created
2. ✅ Product model and controller created
3. ✅ Route handlers implemented
4. ✅ Frontend components integrated with API
5. 🔄 Seed database with products
6. 🔄 Test all API endpoints
7. 🔄 Integrate remaining pages with API
8. 🔄 Implement user authentication flow
9. 🔄 Add shopping cart functionality
10. 🔄 Implement payment processing

## References

- [Express.js Documentation](https://expressjs.com/)
- [Mongoose Documentation](https://mongoosejs.com/)
- [React Documentation](https://react.dev/)
- [React Router Documentation](https://reactrouter.com/)

---

Created: February 2026
