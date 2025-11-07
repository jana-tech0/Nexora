const express = require('express');
const CartItem = require('../models/CartItem');
const Product = require('../models/Product');
const router = express.Router();


router.get('/', async (req, res) => {
  try {
    const cartItems = await CartItem.find();
    const total = cartItems.reduce((sum, item) => sum + (item.price * item.quantity), 0);
    res.json({ items: cartItems, total: total.toFixed(2) });
  } catch (error) {
    console.error('Database error:', error);
    res.status(500).json({ error: 'Failed to fetch cart' });
  }
});

// POST /api/cart
router.post('/', async (req, res) => {
  try {
    const { productId, quantity = 1 } = req.body;

    const product = await Product.findById(productId);
    if (!product) {
      return res.status(404).json({ error: 'Product not found' });
    }

    let cartItem = await CartItem.findOne({ productId });
    
    if (cartItem) {
      cartItem.quantity += quantity;
      await cartItem.save();
    } else {
      cartItem = new CartItem({
        productId: product._id,
        name: product.name,
        price: product.price,
        quantity: quantity
      });
      await cartItem.save();
    }

    res.json(cartItem);
  } catch (error) {
    console.error('Database error:', error);
    res.status(500).json({ error: 'Failed to add item to cart' });
  }
});

// DELETE /api/cart/:id
router.delete('/:id', async (req, res) => {
  try {
    const result = await CartItem.findByIdAndDelete(req.params.id);
    
    if (!result) {
      return res.status(404).json({ error: 'Cart item not found' });
    }

    res.json({ message: 'Item removed from cart' });
  } catch (error) {
    console.error('Database error:', error);
    res.status(500).json({ error: 'Failed to remove item from cart' });
  }
});

module.exports = router;