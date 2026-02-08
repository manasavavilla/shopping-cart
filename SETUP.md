# Shopping Cart Application - Setup Instructions

## Prerequisites

Before you begin, ensure you have the following installed:
- Node.js (v14 or higher) - Download from https://nodejs.org/
- MongoDB (v4.4 or higher) - Download from https://www.mongodb.com/try/download/community
- npm (comes with Node.js)

## Step-by-Step Setup

### 1. MongoDB Setup

**Option A: Local MongoDB**
1. Install MongoDB Community Edition
2. Start MongoDB service:
   - Windows: MongoDB should start automatically, or run `net start MongoDB`
   - Mac: `brew services start mongodb-community`
   - Linux: `sudo systemctl start mongod`
3. Verify MongoDB is running: `mongosh` (should connect to MongoDB)

**Option B: MongoDB Atlas (Cloud)**
1. Create free account at https://www.mongodb.com/cloud/atlas
2. Create a cluster
3. Get connection string and update `.env` file

### 2. Backend Setup

1. Open terminal and navigate to backend folder:
```bash
cd backend
```

2. Install dependencies:
```bash
npm install
```

3. Configure environment variables:
   - Open the `.env` file
   - Update `MONGODB_URI` if using Atlas or different port
   - Change `JWT_SECRET` to a secure random string

4. Seed the database with sample items (optional but recommended):
```bash
node seed.js
```

5. Start the backend server:
```bash
npm start
```

You should see:
```
Server is running on port 5000
MongoDB connected successfully
```

### 3. Frontend Setup

1. Open a NEW terminal window
2. Navigate to frontend folder:
```bash
cd frontend
```

3. Install dependencies:
```bash
npm install
```

4. Start the development server:
```bash
npm run dev
```

You should see:
```
VITE v5.x.x  ready in xxx ms
➜  Local:   http://localhost:3000/
```

### 4. Access the Application

1. Open your browser and go to: `http://localhost:3000`
2. You should see the login page

### 5. First Time Usage

1. **Register a new user:**
   - Click "Don't have an account? Register"
   - Enter a username (min 3 characters)
   - Enter a password (min 6 characters)
   - Click "Register"

2. **Login:**
   - Enter your username and password
   - Click "Login"

3. **Start Shopping:**
   - Browse items on the main page
   - Click "Add to Cart" on any item
   - View cart by clicking "Cart" button
   - Checkout by clicking "Checkout" button
   - View orders by clicking "Order History" button

## Testing Single-Device Login

To test the single-device login feature:

1. Login on one browser/device
2. Try to login with the same credentials on another browser/incognito window
3. You should see: "You cannot login on another device."
4. Logout from the first browser
5. Now you can login on the second browser

## Troubleshooting

### Backend won't start
- **Error: MongoDB connection failed**
  - Ensure MongoDB is running
  - Check MONGODB_URI in .env file
  - Try: `mongosh` to verify MongoDB is accessible

- **Error: Port 5000 already in use**
  - Change PORT in .env file
  - Update proxy in frontend/vite.config.js

### Frontend won't start
- **Error: Port 3000 already in use**
  - Change port in frontend/vite.config.js
  - Or kill the process using port 3000

- **Error: Cannot connect to backend**
  - Ensure backend is running on port 5000
  - Check browser console for errors
  - Verify proxy settings in vite.config.js

### Login issues
- **"Invalid username/password"**
  - Ensure you registered first
  - Check spelling of username/password

- **"You cannot login on another device"**
  - This is expected if you're already logged in elsewhere
  - Logout from other device first

## API Testing (Optional)

You can test the API using curl or Postman:

**Create a user:**
```bash
curl -X POST http://localhost:5000/api/users \
  -H "Content-Type: application/json" \
  -d '{"username":"testuser","password":"password123"}'
```

**Login:**
```bash
curl -X POST http://localhost:5000/api/users/login \
  -H "Content-Type: application/json" \
  -d '{"username":"testuser","password":"password123"}'
```

**Get items:**
```bash
curl http://localhost:5000/api/items
```

## Production Deployment

For production deployment:

1. **Backend:**
   - Use environment variables from hosting provider
   - Use production MongoDB instance (e.g., MongoDB Atlas)
   - Set secure JWT_SECRET
   - Enable HTTPS

2. **Frontend:**
   - Build: `npm run build`
   - Deploy dist folder to hosting (Vercel, Netlify, etc.)
   - Update API URL if backend is on different domain

## Additional Scripts

**Backend:**
- `npm start` - Start server
- `npm run dev` - Start with nodemon (auto-reload)
- `node seed.js` - Seed database with sample items

**Frontend:**
- `npm run dev` - Start development server
- `npm run build` - Build for production
- `npm run preview` - Preview production build

## Support

If you encounter issues:
1. Check the README.md files in backend and frontend folders
2. Verify all prerequisites are installed
3. Check terminal for error messages
4. Ensure ports 3000 and 5000 are not in use

## Default Test Credentials (if you need them)

After registration, you can use your own credentials. The database starts empty, so you need to register first.

## Next Steps

- Add more items via POST /api/items
- Customize styling in frontend
- Add more features (search, filters, etc.)
- Deploy to production

Enjoy your shopping cart application!
