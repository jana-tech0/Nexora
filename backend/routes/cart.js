const express = require('express');
const router = express.Router();
const Cart = require('../models/cart');
const Product = require('../models/product');

const generateSessionId = () =>
  `session_${Date.now()}_${Math.random().toString(36).substr(2, 9)}`;

router.get('/', async (req, res) => {
  try {
    let sessionId = req.headers.sessionid;
    if (!sessionId) {
      sessionId = generateSessionId();
      const newCart = new Cart({ sessionId, items: [] });
      await newCart.save();
      return res.json({ sessionId, items: [], total: 0 });
    }

    let cart = await Cart.findOne({ sessionId });
    if (!cart) {
      cart = new Cart({ sessionId, items: [] });
      await cart.save();
    }

    res.json({
      sessionId: cart.sessionId,
      items: cart.items,
      total: cart.total,
    });
  } catch (error) {
    res.status(500).json({ error: 'Failed to fetch cart' });
  }
});

router.post('/', async (req, res) => {
  try {
    const { productId, quantity = 1 } = req.body;
    let sessionId = req.headers.sessionid;
    if (!sessionId) sessionId = generateSessionId();

    const product = await Product.findById(productId);
    if (!product) return res.status(404).json({ error: 'Product not found' });

    let cart = await Cart.findOne({ sessionId });
    if (!cart) cart = new Cart({ sessionId, items: [] });

    const existingItem = cart.items.find(
      (item) => item.productId.toString() === productId
    );
    if (existingItem) {
      existingItem.quantity += quantity;
    } else {
      cart.items.push({
        productId,
        name: product.name,
        price: product.price,
        quantity,
      });
    }

    await cart.save();
    res.json({
      sessionId: cart.sessionId,
      items: cart.items,
      total: cart.total,
    });
  } catch (error) {
    res.status(500).json({ error: 'Failed to add item to cart' });
  }
});

router.delete('/:id', async (req, res) => {
  try {
    const productId = req.params.id;
    const sessionId = req.headers.sessionid;
    if (!sessionId)
      return res.status(400).json({ error: 'Session ID required' });

    const cart = await Cart.findOne({ sessionId });
    if (!cart) return res.status(404).json({ error: 'Cart not found' });

    cart.items = cart.items.filter(
      (item) => item.productId.toString() !== productId
    );
    await cart.save();
    res.json({
      sessionId: cart.sessionId,
      items: cart.items,
      total: cart.total,
    });
  } catch (error) {
    res.status(500).json({ error: 'Failed to remove item from cart' });
  }
});

router.put('/:id', async (req, res) => {
  try {
    const productId = req.params.id;
    const { quantity } = req.body;
    const sessionId = req.headers.sessionid;
    if (!sessionId)
      return res.status(400).json({ error: 'Session ID required' });

    const cart = await Cart.findOne({ sessionId });
    if (!cart) return res.status(404).json({ error: 'Cart not found' });

    const item = cart.items.find(
      (item) => item.productId.toString() === productId
    );
    if (!item) return res.status(404).json({ error: 'Item not found in cart' });

    item.quantity = quantity;
    await cart.save();
    res.json({
      sessionId: cart.sessionId,
      items: cart.items,
      total: cart.total,
    });
  } catch (error) {
    res.status(500).json({ error: 'Failed to update cart item' });
  }
});

module.exports = router;
