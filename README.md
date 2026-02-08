# Shopping Cart Application

A full-stack e-commerce shopping cart application with user authentication, cart management, and order processing.

## Features

- **User Authentication**: Register, login, and logout with JWT-based authentication
- **Single Device Login**: Users can only be logged in from one device at a time
- **Item Browsing**: View all available items in a responsive grid
- **Cart Management**: Add items to cart, view cart contents
- **Order Processing**: Convert cart to orders with checkout functionality
- **Order History**: View all past orders

## Tech Stack

### Backend
- Node.js with Express
- MongoDB with Mongoose ODM
- JWT for authentication
- bcryptjs for password hashing
- CORS enabled

### Frontend
- React with Vite
- Tailwind CSS for styling
- Lucide React for icons
- Axios for API calls

## Project Structure

```
shopping-cart-app/
├── backend/
│   ├── config/
│   │   └── database.js
│   ├── models/
│   │   ├── User.js
│   │   ├── Item.js
│   │   ├── Cart.js
│   │   └── Order.js
│   ├── middleware/
│   │   └── auth.js
│   ├── routes/
│   │   ├── userRoutes.js
│   │   ├── itemRoutes.js
│   │   ├── cartRoutes.js
│   │   └── orderRoutes.js
│   ├── server.js
│   ├── .env
│   └── package.json
└── frontend/
    ├── src/
    │   ├── components/
    │   │   ├── Login.jsx
    │   │   ├── Navbar.jsx
    │   │   ├── ItemList.jsx
    │   │   └── Toast.jsx
    │   ├── services/
    │   │   └── api.js
    │   ├── App.jsx
    │   ├── main.jsx
    │   └── index.css
    ├── index.html
    ├── vite.config.js
    ├── tailwind.config.js
    └── package.json
```

## Installation & Setup

### Prerequisites
- Node.js (v14 or higher)
- MongoDB (running locally or remote connection)
- npm or yarn

### Backend Setup

1. Navigate to the backend directory:
```bash
cd backend
```

2. Install dependencies:
```bash
npm install
```

3. Configure environment variables in `.env`:
```env
PORT=5000
MONGODB_URI=mongodb://localhost:27017/shopping-cart
JWT_SECRET=your_jwt_secret_key_here_change_in_production
```

4. Start the backend server:
```bash
npm start
# or for development with auto-reload
npm run dev
```

The backend will run on `http://localhost:5000`

### Frontend Setup

1. Navigate to the frontend directory:
```bash
cd frontend
```

2. Install dependencies:
```bash
npm install
```

3. Start the development server:
```bash
npm run dev
```

The frontend will run on `http://localhost:3000`

## API Endpoints

### Users
- `POST /api/users` - Create a new user
- `GET /api/users` - List all users
- `POST /api/users/login` - User login (single device enforcement)
- `POST /api/users/logout` - User logout

### Items
- `POST /api/items` - Create a new item
- `GET /api/items` - List all items

### Carts (Protected)
- `POST /api/carts` - Add item to cart
- `GET /api/carts` - Get user's cart
- `GET /api/carts/all` - List all carts (admin)

### Orders (Protected)
- `POST /api/orders` - Create order from cart
- `GET /api/orders` - Get user's orders
- `GET /api/orders/all` - List all orders (admin)

## Database Schema

### Users
- id, username, password, token, cart_id, created_at

### Items
- id, name, price, description, status, created_at

### Carts
- id, user_id, items (array), status, created_at

### Orders
- id, cart_id, user_id, items (array), total_amount, status, created_at

## Usage Flow

1. **Register/Login**: Create an account or login with existing credentials
2. **Browse Items**: View all available items on the main page
3. **Add to Cart**: Click on items to add them to your cart
4. **View Cart**: Click the "Cart" button to see items in your cart
5. **Checkout**: Click "Checkout" to convert cart to an order
6. **Order History**: Click "Order History" to view past orders
7. **Logout**: Click "Logout" to end your session

## Single Device Login Feature

The application enforces single-device login by:
1. Storing the JWT token in the user's database record upon login
2. Checking if a token exists during login attempts
3. Blocking login if a token is present with the message: "You cannot login on another device."
4. Clearing the token on logout to allow future logins

## Development

### Adding Sample Items

You can add sample items using curl or Postman:

```bash
curl -X POST http://localhost:5000/api/items \
  -H "Content-Type: application/json" \
  -d '{"name": "Laptop", "price": 999.99, "description": "High-performance laptop"}'
```

Or use the MongoDB shell to insert items directly.

## Testing

1. Start MongoDB
2. Start the backend server
3. Start the frontend development server
4. Register a new user
5. Login with the credentials
6. Add items to the cart
7. Complete a checkout
8. View order history

## Production Deployment

### Backend
1. Set secure environment variables
2. Use a production MongoDB instance
3. Enable HTTPS
4. Configure CORS for your frontend domain

### Frontend
1. Build the production bundle: `npm run build`
2. Deploy the `dist` folder to your hosting service
3. Update API base URL if needed

## License

ISC

## Author

Shopping Cart Application
