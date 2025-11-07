const express = require('express');
const router = express.Router();
const Cart = require('../models/cart');

router.post('/', async (req, res) => {
try {
const { name, email, address, city, zipCode } = req.body;
const sessionId = req.headers.sessionid;

if (!sessionId) return res.status(400).json({ error: 'Session ID required' });
if (!name || !email) return res.status(400).json({ error: 'Name and email are required' });

const cart = await Cart.findOne({ sessionId });
if (!cart || cart.items.length === 0) return res.status(400).json({ error: 'Cart is empty' });

const receipt = {
orderId: `ORD_${Date.now()}_${Math.random().toString(36).substr(2, 6).toUpperCase()}`,
customer: { name, email, address, city, zipCode },
items: cart.items.map(item => ({
name: item.name,
quantity: item.quantity,
price: item.price,
subtotal: item.price * item.quantity
})),
total: cart.total,
timestamp: new Date().toISOString(),
status: 'completed'
};

cart.items = [];
cart.total = 0;
await cart.save();

res.json(receipt);
} catch (error) {
res.status(500).json({ error: 'Checkout failed' });
}
});

module.exports = router;