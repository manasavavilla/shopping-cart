const express = require('express');
const router = express.Router();
const Cart = require('../models/Cart');
const Item = require('../models/Item');
const auth = require('../middleware/auth');

// POST /carts - Add item to cart (protected)
router.post('/', auth, async (req, res) => {
  try {
    const { item_id } = req.body;

    if (!item_id) {
      return res.status(400).json({ error: 'Item ID is required' });
    }

    // Verify item exists
    const item = await Item.findById(item_id);
    if (!item) {
      return res.status(404).json({ error: 'Item not found' });
    }

    // Find or create cart for user
    let cart = await Cart.findOne({ user_id: req.user._id, status: 'active' });

    if (!cart) {
      // Create new cart
      cart = new Cart({
        user_id: req.user._id,
        items: [{ item_id, quantity: 1 }]
      });
    } else {
      // Check if item already in cart
      const existingItem = cart.items.find(item => item.item_id.toString() === item_id);
      
      if (existingItem) {
        existingItem.quantity += 1;
      } else {
        cart.items.push({ item_id, quantity: 1 });
      }
    }

    await cart.save();

    // Update user's cart_id reference
    req.user.cart_id = cart._id;
    await req.user.save();

    res.status(201).json({
      message: 'Item added to cart successfully',
      cart
    });
  } catch (err) {
    res.status(500).json({ error: 'Error adding item to cart', details: err.message });
  }
});

// GET /carts - List all carts (or user's cart if authenticated)
router.get('/', auth, async (req, res) => {
  try {
    // Get user's active cart with populated items
    const cart = await Cart.findOne({ 
      user_id: req.user._id, 
      status: 'active' 
    }).populate('items.item_id');

    if (!cart) {
      return res.json({ message: 'No active cart found', cart: null });
    }

    res.json(cart);
  } catch (err) {
    res.status(500).json({ error: 'Error fetching cart', details: err.message });
  }
});

// GET /carts/all - List all carts (admin endpoint)
router.get('/all', async (req, res) => {
  try {
    const carts = await Cart.find().populate('user_id items.item_id');
    res.json(carts);
  } catch (err) {
    res.status(500).json({ error: 'Error fetching carts', details: err.message });
  }
});

module.exports = router;
