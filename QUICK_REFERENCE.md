# Full-Stack Ecommerce Project - Quick Reference

## 🚀 Servers

| Server | Port | Command | Status |
|--------|------|---------|--------|
| **Frontend** | 3002 | `cd ecommerce-frontend && npm start` | ✅ Running |
| **Backend** | 5000 | `cd my-api-project1 && npm start` | ✅ Running |
| **GraphQL** | 5000/graphql | GraphQL endpoint | ✅ Available |

## 📁 Key Files

### Frontend
```
ecommerce-frontend/
├── src/
│   ├── App.js                    # Main routing file
│   ├── services/api.js           # API Service Layer ⭐
│   ├── components/
│   │   ├── Header.js             # Navigation header
│   │   ├── Footer.js             # Footer
│   │   ├── Products.js           # Products with API ⭐
│   │   ├── HeroBanner.js
│   │   ├── FeaturedRanges.js
│   │   └── Newsletter.js
│   ├── pages/                    # 9 page components
│   └── styles/                   # CSS files
├── .env                          # API URL config
└── package.json
```

### Backend
```
my-api-project1/
├── models/
│   ├── Product.js                # Product schema ⭐
│   └── User.js
├── controllers/
│   └── productController.js       # Product logic ⭐
├── routes/
│   ├── productRoutes.js           # Product endpoints ⭐
│   ├── userRoutes.js
│   └── authRoutes.js
├── seed.js                        # Database seeding ⭐
├── index.js                       # Server entry point
├── .env                           # DB & Auth config
└── package.json
```

## 🔗 API Endpoints

### Products
| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | `/api/products` | Get all products |
| GET | `/api/products/:id` | Get product by ID |
| GET | `/api/products/category/:category` | Get by category |
| POST | `/api/products` | Create product |
| PUT | `/api/products/:id` | Update product |
| DELETE | `/api/products/:id` | Delete product |

### Users
| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | `/api/users` | Get all users |
| POST | `/api/users` | Create user |
| PUT | `/api/users/:id` | Update user |
| DELETE | `/api/users/:id` | Delete user |

### Authentication
| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | `/api/auth/google` | Google OAuth login |
| GET | `/api/auth/google/callback` | OAuth callback |

## 🛠️ Common Tasks

### Start Development Environment
```bash
# Terminal 1: Start Backend
cd my-api-project1
npm start

# Terminal 2: Start Frontend
cd ecommerce-frontend
npm start

# Terminal 3 (optional): Seed Database
cd my-api-project1
npm run seed
```

### Seed Database
```bash
cd my-api-project1
npm run seed
```

### Run Tests
```bash
cd my-api-project1
npm test              # Run once
npm run test:watch    # Watch mode
```

### Check Logs
```bash
# Backend terminal shows Express logs
# Frontend terminal shows webpack compilation status
# Check browser DevTools Console for client errors
```

## 📦 Technologies

| Layer | Technology | Version |
|-------|-----------|---------|
| Frontend | React | 19.2.4 |
| Routing | React Router DOM | 6.20.0 |
| Backend | Express | 4.x |
| Database | MongoDB | 9.2 |
| ODM | Mongoose | 9.2 |
| GraphQL | Apollo Server | 3.13 |
| Auth | Passport | 0.7 |

## 🔄 Data Flow

```
User Action (Frontend)
    ↓
API Service Call (services/api.js)
    ↓
HTTP Request to Backend
    ↓
Express Route Handler
    ↓
Controller Logic
    ↓
Mongoose Model
    ↓
MongoDB Database
    ↓
Response to Frontend
    ↓
React State Update
    ↓
UI Re-render
```

## 📝 Environment Configuration

### Frontend (.env)
```env
REACT_APP_API_URL=http://localhost:5000/api
```

### Backend (.env)
```env
MONGO_URI=mongodb://127.0.0.1:27017/testdb
PORT=5000
CLIENT_ID=your_google_oauth_id
CLIENT_SECRET=your_google_oauth_secret
SESSION_SECRET=your_session_secret
```

## 🎯 Features Implemented

### ✅ Frontend
- [x] 9 Page routing (Home, Men, Women, Kids, Accessories, Sale, Shop, Sign In, Login)
- [x] Responsive design (mobile-first)
- [x] Header with navigation
- [x] Footer with links
- [x] Product components
- [x] API integration with fallback
- [x] Error boundary
- [x] Loading states

### ✅ Backend
- [x] Express server
- [x] MongoDB connection
- [x] Mongoose models
- [x] CRUD controllers
- [x] RESTful routes
- [x] Error handling
- [x] CORS enabled
- [x] GraphQL setup
- [x] Database seeding

## 🧪 Testing the API

### Using Browser DevTools
1. Open DevTools (F12)
2. Go to Network tab
3. Navigate in app
4. See API calls to `http://localhost:5000/api/products`

### Using PowerShell
```powershell
# Get all products
Invoke-RestMethod -Uri "http://localhost:5000/api/products"

# Get by category
Invoke-RestMethod -Uri "http://localhost:5000/api/products/category/trending"
```

## 🐛 Debugging

### Frontend Issues
- Check browser console for errors
- Open DevTools Network tab to see API calls
- Verify .env has REACT_APP_API_URL set
- Check error banner on page for API errors

### Backend Issues
- Check terminal for server errors
- Verify MongoDB is running: `mongosh`
- Check .env file has MONGO_URI
- Look for asyncHandler errors in console

### API Issues
- Test endpoint directly in browser: `http://localhost:5000/api/products`
- Check CORS headers in response
- Verify both servers are running
- Check firewall settings

## 📊 Database

### MongoDB Connection
```
mongodb://127.0.0.1:27017/testdb
```

### Collections
- `products` - Product catalog
- `users` - User accounts
- `sessions` - Passport sessions

### Document Examples

**Product**
```json
{
  "_id": ObjectId,
  "name": "Men's Performance T-Shirt",
  "code": "AT24-128",
  "price": 649,
  "color": "Navy Blue",
  "category": "trending",
  "description": "Premium performance tee",
  "discount": 0,
  "createdAt": ISODate
}
```

**User**
```json
{
  "_id": ObjectId,
  "name": "John Doe",
  "email": "john@example.com",
  "age": 30
}
```

## 🚀 Deployment Ready

### Frontend Build
```bash
cd ecommerce-frontend
npm run build
# Creates optimized build/ folder
```

### Backend Deployment
```bash
# Ensure .env variables are set
# Start with: npm start
# Or use process manager like PM2
npm install -g pm2
pm2 start index.js --name "ecommerce-api"
```

## 📚 Documentation Files

| File | Purpose |
|------|---------|
| `README.md` | Complete project documentation |
| `API_TESTING_GUIDE.md` | API testing instructions |
| `ERROR_HANDLING_GUIDE.md` | Backend error handling |
| `GRAPHQL_EXAMPLES.md` | GraphQL query examples |

## 🔐 Security Notes

- [ ] Set strong SESSION_SECRET in .env
- [ ] Use environment variables for secrets
- [ ] Enable HTTPS in production
- [ ] Set MONGODB_URI for production DB
- [ ] Configure Google OAuth credentials
- [ ] Add rate limiting for API
- [ ] Validate user inputs
- [ ] Implement JWT tokens

## 📱 Responsive Breakpoints

| Device | Width | CSS |
|--------|-------|-----|
| Mobile | < 768px | Mobile-first styles |
| Tablet | 768px-1024px | Medium styles |
| Desktop | > 1024px | Full styles |

## 🎯 Next Phase Features

- [ ] Shopping cart with Redux
- [ ] Product detail pages
- [ ] User authentication flow
- [ ] Payment integration
- [ ] Order management
- [ ] Admin dashboard
- [ ] Product reviews
- [ ] Wishlist
- [ ] Search functionality
- [ ] Advanced filtering

## 📞 Support

- Frontend help: See `ecommerce-frontend/` files
- Backend help: See `my-api-project1/` documentation
- GraphQL help: See `my-api-project1/graphql/README.md`

---

**Status**: ✅ Live and Ready for Development
**Last Updated**: February 2026
**Created**: February 2026
