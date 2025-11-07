const express = require('express');
const Product = require('../models/Product');
const router = express.Router();


router.get('/', async (req, res) => {
  try {
    const products = await Product.find();
    res.json(products);
  } catch (error) {
    console.error('Database error:', error);
    res.status(500).json({ error: 'Failed to fetch products' });
  }
});


router.post('/seed', async (req, res) => {
  try {
    const products = [
      { name: "Wireless Headphones", price: 99.99 },
      { name: "Smart Watch", price: 199.99 },
      { name: "Laptop Backpack", price: 49.99 },
      { name: "USB-C Cable", price: 19.99 },
      { name: "Phone Case", price: 29.99 }
    ];

    await Product.deleteMany({});
    await Product.insertMany(products);
    
    res.json({ message: 'Products seeded successfully', products });
  } catch (error) {
    console.error('Seeding error:', error);
    res.status(500).json({ error: 'Failed to seed products' });
  }
});

module.exports = router;