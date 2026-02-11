# Full-Stack Ecommerce Application

A complete ecommerce platform with React frontend and Node.js/Express backend with GraphQL support.

## Project Structure

```
├── ecommerce-frontend/          # React frontend (Port 3002)
│   ├── src/
│   │   ├── components/          # Reusable components
│   │   │   ├── Header.js
│   │   │   ├── Footer.js
│   │   │   ├── Products.js
│   │   │   ├── HeroBanner.js
│   │   │   ├── FeaturedRanges.js
│   │   │   ├── Newsletter.js
│   │   │   └── ErrorBoundary.js
│   │   ├── pages/               # Page components
│   │   │   ├── Home.js
│   │   │   ├── Men.js
│   │   │   ├── Women.js
│   │   │   ├── Kids.js
│   │   │   ├── Accessories.js
│   │   │   ├── Sale.js
│   │   │   ├── ShopNow.js
│   │   │   ├── SignIn.js
│   │   │   └── Login.js
│   │   ├── services/
│   │   │   └── api.js           # API service layer
│   │   ├── styles/              # CSS files
│   │   └── App.js               # Main app with routing
│   ├── package.json
│   └── .env                     # Frontend environment variables
│
└── my-api-project1/             # Express backend (Port 5000)
    ├── controllers/
    │   ├── userController.js
    │   └── productController.js
    ├── models/
    │   ├── User.js
    │   └── Product.js
    ├── routes/
    │   ├── userRoutes.js
    │   ├── authRoutes.js
    │   └── productRoutes.js
    ├── middlewares/
    │   └── errorHandler.js
    ├── graphql/
    │   ├── apolloServer.js
    │   ├── resolvers.js
    │   ├── typeDefs.js
    │   └── README.md
    ├── utils/
    │   ├── asyncHandler.js
    │   ├── errorHandler.js
    │   └── validation.js
    ├── config/
    │   └── db.js                # MongoDB connection
    ├── seed.js                  # Database seeding script
    ├── index.js                 # Server entry point
    ├── package.json
    └── .env                     # Backend environment variables
```

## Technology Stack

### Frontend
- **React 19.2.4** - UI library
- **React Router DOM 6.20.0** - Client-side routing
- **Modern CSS** - Responsive design with mobile-first approach
- **Fetch API** - HTTP client for API calls

### Backend
- **Node.js** - Runtime environment
- **Express.js 4.x** - Web framework
- **MongoDB 9.2** - NoSQL database with Mongoose ODM
- **Apollo Server** - GraphQL API server
- **Passport.js** - Authentication (Google OAuth)
- **CORS** - Cross-origin resource sharing

## Setup Instructions

### Prerequisites
- Node.js (v14+)
- npm (v6+)
- MongoDB (local or Atlas connection)

### Backend Setup

1. Navigate to backend directory:
```bash
cd my-api-project1
```

2. Install dependencies:
```bash
npm install
```

3. Create `.env` file with:
```env
MONGO_URI=mongodb://127.0.0.1:27017/testdb
CLIENT_ID=your_google_client_id
CLIENT_SECRET=your_google_secret
PORT=5000
```

4. Seed the database with initial products:
```bash
npm run seed
```

5. Start the backend server:
```bash
npm start          # Production mode
npm run dev        # Development mode with nodemon
```

Backend will run on: **http://localhost:5000**

### Frontend Setup

1. Navigate to frontend directory:
```bash
cd ecommerce-frontend
```

2. Install dependencies:
```bash
npm install
```

3. Create `.env` file with:
```env
REACT_APP_API_URL=http://localhost:5000/api
```

4. Start the development server:
```bash
npm start
```

Frontend will run on: **http://localhost:3002**

## API Endpoints

### Products API
- `GET /api/products` - Get all products with optional filters
  - Query params: `category`, `minPrice`, `maxPrice`
- `GET /api/products/:id` - Get product by ID
- `GET /api/products/category/:category` - Get products by category
- `POST /api/products` - Create product (admin)
- `POST /api/products/bulk/insert` - Bulk insert products
- `PUT /api/products/:id` - Update product (admin)
- `DELETE /api/products/:id` - Delete product (admin)

### Users API
- `GET /api/users` - Get all users
- `POST /api/users` - Create/register user
- `PUT /api/users/:id` - Update user
- `DELETE /api/users/:id` - Delete user
- `POST /api/users/bulk` - Bulk insert users

### Auth API
- `GET /api/auth/google` - Google OAuth login
- `GET /api/auth/google/callback` - OAuth callback

### GraphQL API
- `POST /graphql` - GraphQL endpoint
- Available at: **http://localhost:5000/graphql**

## Features

### Frontend Features
✅ Multi-page routing (9 pages)
✅ Responsive design (mobile-first)
✅ Header with sticky navigation
✅ Footer with multiple sections
✅ Product listings (Trending & Best Sellers)
✅ Category pages with filtering
✅ Authentication pages (Sign In / Sign Up)
✅ Newsletter subscription form
✅ Error boundary for error handling
✅ API integration with fallback to mock data

### Backend Features
✅ RESTful API with Express
✅ GraphQL API with Apollo Server
✅ MongoDB integration with Mongoose
✅ User authentication with Passport
✅ Google OAuth 2.0 support
✅ Error handling middleware
✅ CORS enabled for frontend
✅ Database seeding script
✅ Async error handling wrapper

## Product Categories
- **Trending** - Best performing products this season
- **Bestseller** - All-time favorites
- **Men** - Men's athletic wear
- **Women** - Women's athletic wear
- **Kids** - Children's activewear
- **Accessories** - Gear and accessories
- **Sale** - Discounted items

## Database Models

### User Schema
```javascript
{
  name: String,
  email: String (unique, required),
  age: Number
}
```

### Product Schema
```javascript
{
  name: String (required),
  code: String (unique, required),
  price: Number (required),
  color: String (required),
  category: Enum (required),
  description: String,
  image: String,
  discount: Number,
  createdAt: Date
}
```

## Responsive Breakpoints
- Mobile: < 768px
- Tablet: 768px - 1024px
- Desktop: > 1024px

## Environment Variables

### Frontend (.env)
```env
REACT_APP_API_URL=http://localhost:5000/api
```

### Backend (.env)
```env
MONGO_URI=mongodb://127.0.0.1:27017/testdb
CLIENT_ID=your_google_oauth_client_id
CLIENT_SECRET=your_google_oauth_client_secret
PORT=5000
SESSION_SECRET=your_secret_key
```

## Running Tests

### Backend Tests
```bash
npm test              # Run tests once
npm run test:watch   # Watch mode
```

## Development Workflow

1. **Start Backend**:
   ```bash
   cd my-api-project1
   npm run dev
   ```

2. **Start Frontend**:
   ```bash
   cd ecommerce-frontend
   npm start
   ```

3. **Seed Database** (one-time):
   ```bash
   cd my-api-project1
   npm run seed
   ```

4. Open **http://localhost:3002** in browser

## Key Files Modified

### Backend
- `index.js` - Added product routes
- `package.json` - Added seed script
- Created `models/Product.js`
- Created `controllers/productController.js`
- Created `routes/productRoutes.js`
- Created `seed.js`
- Updated `utils/asyncHandler.js`

### Frontend
- Created `services/api.js` - API service layer
- Updated `components/Products.js` - API integration
- Created `.env` - Environment configuration

## Error Handling

- **Frontend**: ErrorBoundary component catches React errors
- **Backend**: Global error middleware handles API errors
- **API Fallback**: Frontend uses mock data if backend unavailable

## CORS Configuration

Backend is configured with CORS enabled to accept requests from:
- http://localhost:3002 (frontend dev server)
- http://192.168.1.22:3002 (network access)

## Performance Considerations

- React code splitting for faster initial load
- CSS modules for scoped styling
- API response caching with state management
- Lazy loading for images and heavy components
- Responsive images for mobile optimization

## Future Enhancements

- [ ] Shopping cart with local storage / Redux
- [ ] Product detail pages
- [ ] User authentication flow
- [ ] Payment integration (Stripe/PayPal)
- [ ] Order management system
- [ ] Admin dashboard
- [ ] Email notifications
- [ ] Product reviews and ratings
- [ ] Wishlist functionality
- [ ] Search functionality
- [ ] Advanced filtering
- [ ] User profile management

## Troubleshooting

### Backend won't start
- Check MongoDB is running: `mongosh`
- Verify .env file exists with correct MONGO_URI
- Clear node_modules: `rm -r node_modules && npm install`

### Frontend shows white screen
- Check browser console for errors
- Verify backend is running on port 5000
- Check .env file has REACT_APP_API_URL set
- Clear browser cache and restart dev server

### Products not loading
- Backend seed script may not have run
- Check network tab in DevTools for API errors
- Backend error should display as banner on page
- Frontend falls back to mock data if API unavailable

### CORS errors
- Verify backend has `cors()` middleware enabled
- Check frontend .env has correct API URL
- Ensure both servers are running

## Support

For issues or questions about the setup, check:
1. Backend README: `my-api-project1/ERROR_HANDLING_GUIDE.md`
2. GraphQL examples: `my-api-project1/graphql/GRAPHQL_EXAMPLES.md`
3. GraphQL setup: `my-api-project1/graphql/README.md`

---

**Created**: February 2026
**Version**: 1.0.0
**Status**: ✅ Live and Running
