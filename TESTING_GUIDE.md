# Testing Full-Stack Application - Step by Step

## 1️⃣ Verify Servers Are Running

### Check Backend (Port 5000)
**Option A: PowerShell**
```powershell
# Test if backend is responding
Invoke-WebRequest -Uri "http://localhost:5000/api/products" -Method Get

# Expected: Should show JSON response with products
```

**Option B: Browser**
- Open: http://localhost:5000/api/products
- Should see JSON array of products

**Option C: Terminal**
```bash
curl http://localhost:5000/api/products
```

### Check Frontend (Port 3002)
**Option A: Browser**
- Open: http://localhost:3002
- Should see Agon Sports homepage with header, hero banner, products

**Option B: PowerShell**
```powershell
Invoke-WebRequest -Uri "http://localhost:3002" -Method Get
```

---

## 2️⃣ Test Backend API Directly

### Get All Products
```powershell
$response = Invoke-RestMethod -Uri "http://localhost:5000/api/products" -Method Get
$response | ConvertTo-Json
```

**Expected Output:**
```json
{
  "success": true,
  "data": [
    {
      "_id": "...",
      "name": "Men's Performance T-Shirt",
      "code": "AT24-128",
      "price": 649,
      "color": "Navy Blue",
      "category": "trending"
    }
  ]
}
```

### Get Products by Category
```powershell
# Get trending products
Invoke-RestMethod -Uri "http://localhost:5000/api/products/category/trending" -Method Get

# Get women's products
Invoke-RestMethod -Uri "http://localhost:5000/api/products/category/women" -Method Get
```

### Filter by Price
```powershell
Invoke-RestMethod -Uri "http://localhost:5000/api/products?minPrice=300&maxPrice=600" -Method Get
```

### Get Single Product
```powershell
# Get specific product by ID (replace ID with actual _id)
Invoke-RestMethod -Uri "http://localhost:5000/api/products/PRODUCT_ID" -Method Get
```

---

## 3️⃣ Test Frontend Integration

### Check Browser Console
1. Open http://localhost:3002
2. Press **F12** to open DevTools
3. Go to **Console** tab
4. Look for:
   - No errors (should be clean or just warnings)
   - Products loaded successfully message (if you add logging)

### Check Network Requests
1. Open DevTools (**F12**)
2. Go to **Network** tab
3. Refresh page (F5)
4. Look for request to: `http://localhost:5000/api/products`
5. Check **Response** tab - should show JSON with products

### Expected Flow
```
Page Load
  ↓
Products.js useEffect hook runs
  ↓
API Service calls: productsAPI.getAll()
  ↓
fetch("http://localhost:5000/api/products")
  ↓
Response: JSON array of products
  ↓
Products loaded and displayed on page
```

---

## 4️⃣ Detailed Testing With Screenshots/Logs

### Verify Products Display

1. **Home Page** (http://localhost:3002)
   - ✅ Should show "Trending Now" section
   - ✅ Should show "Best Sellers" section
   - ✅ Each section should have product cards
   - ✅ Products should have name, price, color

2. **Category Pages**
   - ✅ Click on "View Collection" buttons
   - ✅ Should navigate to category pages (/men, /women, etc.)
   - ✅ Products load on these pages too

### Check for Errors

**In Browser Console (DevTools)**
```javascript
// If backend is working:
// No CORS errors
// No 404 errors
// Products appear on page

// If backend is down:
// GET http://localhost:5000/api/products 503 error
// Error banner: "Using local data - backend not available"
// Products still show from mock data
```

---

## 5️⃣ Full System Test Checklist

### Backend Tests
- [ ] Backend server running (npm start in my-api-project1)
- [ ] Can access http://localhost:5000/api/products in browser
- [ ] Returns JSON with products
- [ ] Category endpoints work: /api/products/category/trending
- [ ] Filter by price works: /api/products?minPrice=300&maxPrice=600
- [ ] No errors in backend terminal

### Frontend Tests
- [ ] Frontend server running (npm start in ecommerce-frontend)
- [ ] Can access http://localhost:3002 in browser
- [ ] Page loads without white screen
- [ ] Products display on home page
- [ ] Navigation links work
- [ ] No errors in browser console
- [ ] Network tab shows API call to localhost:5000

### Integration Tests
- [ ] Backend API returns data
- [ ] Frontend makes request to backend
- [ ] Products display from backend data
- [ ] If backend is down, fallback to mock data shows
- [ ] Error handling works

---

## 6️⃣ Test Commands by OS

### PowerShell (Windows)
```powershell
# Test backend
Invoke-RestMethod -Uri "http://localhost:5000/api/products"

# Test frontend
Start-Process "http://localhost:3002"

# Test specific product
$product = Invoke-RestMethod -Uri "http://localhost:5000/api/products" | Select-Object -First 1
$product | ConvertTo-Json
```

### Bash (Linux/Mac)
```bash
# Test backend
curl http://localhost:5000/api/products

# Test backend (pretty print)
curl http://localhost:5000/api/products | json_pp

# Test frontend
open http://localhost:3002

# Test category
curl http://localhost:5000/api/products/category/trending
```

---

## 7️⃣ Advanced Testing

### Check API Response Headers
```powershell
$response = Invoke-WebRequest -Uri "http://localhost:5000/api/products"
$response.Headers  # Shows CORS headers
```

**Should show:**
- `Access-Control-Allow-Origin: *`
- `Content-Type: application/json`

### Monitor Network Requests
```powershell
# Create simple test in frontend console:
fetch('http://localhost:5000/api/products')
  .then(r => r.json())
  .then(d => console.log('Products:', d))
  .catch(e => console.error('Error:', e))
```

Then check browser console logs.

### Check Database Connection
```powershell
# In backend terminal, you should see logs
# Or in seed.js:
# "Connected to MongoDB"
# "Successfully created 13 products"
```

---

## 8️⃣ Troubleshooting Test Failures

### Backend Not Responding
```powershell
# Check if backend is running
Get-Process | Where-Object {$_.ProcessName -eq "node"}

# If not running:
cd my-api-project1
npm start

# Check for errors in terminal output
```

### Frontend Shows Blank Page
```powershell
# Check DevTools Console for errors
# Should see products loaded or error banner

# Check Network tab:
# - Should see http://localhost:5000/api/products request
# - Should see response with products or error
```

### API Returns 404
```powershell
# Verify product routes are mounted in index.js:
# app.use('/api/products', productRoutes);

# Check routes/productRoutes.js exists and has routes
# Restart backend: npm start
```

### CORS Errors
```powershell
# Frontend: "Access to XMLHttpRequest...blocked by CORS"

# Solution: Backend needs cors middleware
# Check app.js or index.js has: app.use(cors());
# Restart backend
```

---

## 9️⃣ Quick Test Summary

| Test | Backend | Frontend | Status |
|------|---------|----------|--------|
| **Server Running** | ✅ Port 5000 | ✅ Port 3002 | Check terminals |
| **API Response** | ✅ GET /api/products | - | Browser/PowerShell |
| **Page Load** | - | ✅ Homepage displays | Browser http://3002 |
| **API Call** | ✅ Returns products | ✅ Makes request | DevTools Network |
| **Products Show** | - | ✅ On home page | Visual check |
| **Navigation** | - | ✅ Links work | Click menu items |
| **Error Handling** | - | ✅ Falls back if error | Disconnect backend |

---

## 🔟 Real-Time Monitoring

### Watch Backend Logs
```powershell
# Terminal showing: npm start
# Should show:
# - Server running on http://localhost:5000
# - Connection to MongoDB
# - GET requests logged as frontend makes calls
```

### Watch Frontend Logs
```powershell
# Terminal showing: npm start
# Should show:
# - Compiled successfully
# - On localhost:3002
# - Warnings about dependencies
```

### Browser DevTools
```javascript
// Open DevTools Console (F12)
// Refresh page
// Should show:
// - No errors
// - Products appear in page
// - Network tab shows API request successful
```

---

## Quick Start Test

### 1. Start Servers (3 Terminals)
```powershell
# Terminal 1: Backend
cd my-api-project1
npm start

# Terminal 2: Frontend
cd ecommerce-frontend
npm start

# Terminal 3: Test API
# (Use PowerShell commands below)
```

### 2. Run Tests
```powershell
# Test 1: Backend responding
Invoke-RestMethod -Uri "http://localhost:5000/api/products"

# Test 2: Check response has data
(Invoke-RestMethod -Uri "http://localhost:5000/api/products").data.Count

# Test 3: Check first product
(Invoke-RestMethod -Uri "http://localhost:5000/api/products").data[0]

# Test 4: Category filtering
Invoke-RestMethod -Uri "http://localhost:5000/api/products/category/trending"
```

### 3. Visual Check
- Open http://localhost:3002
- See products displayed
- Open DevTools (F12)
- Check Network tab
- See request to /api/products

### 4. Result
- ✅ Everything working if all tests pass
- ⚠️ Backend down if API returns error
- ⚠️ Frontend broken if page is blank

---

## Success Indicators

### ✅ Everything Working
- Backend terminal shows no errors
- Frontend terminal shows "Compiled successfully"
- http://localhost:3002 shows home page with products
- DevTools Network shows successful API call
- No red errors in DevTools Console
- Products display with correct prices

### ⚠️ Backend Issue
- http://localhost:5000/api/products shows error
- Frontend shows error banner
- Products fallback to mock data
- Check backend terminal for errors

### ⚠️ Frontend Issue
- http://localhost:3002 shows blank white page
- DevTools Console shows errors
- Check frontend terminal for compilation errors
- Products not displaying

---

**Created**: February 2026
**Last Updated**: February 2026
