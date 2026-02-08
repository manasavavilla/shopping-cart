# Shopping Cart Backend API

RESTful API for the shopping cart application built with Node.js, Express, and MongoDB.

## Quick Start

1. Install dependencies:
```bash
npm install
```

2. Configure `.env` file:
```env
PORT=5000
MONGODB_URI=mongodb://localhost:27017/shopping-cart
JWT_SECRET=your_jwt_secret_key_here
```

3. Start the server:
```bash
npm start
# or with nodemon for development
npm run dev
```

## API Documentation

### Base URL
```
http://localhost:5000/api
```

### Authentication
Protected routes require a JWT token in the Authorization header:
```
Authorization: Bearer <token>
```

## Endpoints

### Users

#### Create User
```http
POST /users
Content-Type: application/json

{
  "username": "john_doe",
  "password": "password123"
}
```

#### Login (Single Device Enforcement)
```http
POST /users/login
Content-Type: application/json

{
  "username": "john_doe",
  "password": "password123"
}

Response:
{
  "message": "Login successful",
  "token": "jwt_token_here",
  "user": {
    "id": "user_id",
    "username": "john_doe"
  }
}
```

**Note**: If user is already logged in elsewhere, returns 403 error.

#### Logout (Protected)
```http
POST /users/logout
Authorization: Bearer <token>
```

#### List Users
```http
GET /users
```

### Items

#### Create Item
```http
POST /items
Content-Type: application/json

{
  "name": "Laptop",
  "price": 999.99,
  "description": "High-performance laptop"
}
```

#### List Items
```http
GET /items
```

### Carts (Protected)

#### Add Item to Cart
```http
POST /carts
Authorization: Bearer <token>
Content-Type: application/json

{
  "item_id": "item_id_here"
}
```

#### Get User's Cart
```http
GET /carts
Authorization: Bearer <token>
```

#### List All Carts
```http
GET /carts/all
```

### Orders (Protected)

#### Create Order
```http
POST /orders
Authorization: Bearer <token>

Response:
{
  "message": "Order placed successfully",
  "order": {
    "id": "order_id",
    "cart_id": "cart_id",
    "total_amount": 1999.98,
    "items": [...],
    "created_at": "2024-01-01T00:00:00.000Z"
  }
}
```

#### Get User's Orders
```http
GET /orders
Authorization: Bearer <token>
```

#### List All Orders
```http
GET /orders/all
```

## Error Responses

### 400 Bad Request
```json
{
  "error": "Username and password are required"
}
```

### 401 Unauthorized
```json
{
  "error": "No authentication token provided"
}
```

### 403 Forbidden (Single Device Login)
```json
{
  "error": "You cannot login on another device.",
  "message": "User is already logged in on another device. Please logout first."
}
```

### 404 Not Found
```json
{
  "error": "Item not found"
}
```

### 500 Internal Server Error
```json
{
  "error": "Error creating user",
  "details": "..."
}
```

## Models

### User
```javascript
{
  username: String (unique, required),
  password: String (hashed, required),
  token: String (nullable),
  cart_id: ObjectId (reference to Cart),
  created_at: Date
}
```

### Item
```javascript
{
  name: String (required),
  price: Number (required),
  description: String,
  status: String (enum: ['active', 'inactive']),
  created_at: Date
}
```

### Cart
```javascript
{
  user_id: ObjectId (reference to User, unique),
  items: [{
    item_id: ObjectId (reference to Item),
    quantity: Number
  }],
  status: String (enum: ['active', 'ordered']),
  created_at: Date
}
```

### Order
```javascript
{
  cart_id: ObjectId (reference to Cart),
  user_id: ObjectId (reference to User),
  items: [{
    item_id: ObjectId (reference to Item),
    quantity: Number
  }],
  total_amount: Number,
  status: String (enum: ['pending', 'completed', 'cancelled']),
  created_at: Date
}
```

## Security Features

1. **Password Hashing**: Passwords are hashed using bcryptjs before storage
2. **JWT Authentication**: Stateless authentication using JSON Web Tokens
3. **Single Device Login**: Only one active token per user at a time
4. **Token Validation**: Middleware validates token against database record

## Dependencies

- express: Web framework
- mongoose: MongoDB ODM
- jsonwebtoken: JWT generation and verification
- bcryptjs: Password hashing
- cors: Cross-origin resource sharing
- dotenv: Environment variable management
