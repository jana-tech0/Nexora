const express = require('express');
const router = express.Router();
const Product = require('../models/product');

router.get('/', async (req, res) => {
  try {
    const products = await Product.find();
    res.json(products);
  } catch (error) {
    res.status(500).json({ error: 'Failed to fetch products' });
  }
});

router.post('/seed', async (req, res) => {
  try {
    const products = [
      {
        name: 'Wireless Headphones',
        price: 79.99,
        description: 'High-quality headphones',
        image: 'https://via.placeholder.com/150',
        category: 'Electronics',
      },
      {
        name: 'Smart Watch',
        price: 199.99,
        description: 'Track fitness goals',
        image: 'https://via.placeholder.com/150',
        category: 'Electronics',
      },
      {
        name: 'Cotton T-Shirt',
        price: 29.99,
        description: 'Comfortable t-shirt',
        image: 'https://via.placeholder.com/150',
        category: 'Clothing',
      },
      {
        name: 'Water Bottle',
        price: 24.99,
        description: 'Keep drinks hot/cold',
        image: 'https://via.placeholder.com/150',
        category: 'Accessories',
      },
      {
        name: 'Programming Books',
        price: 49.99,
        description: 'Web development books',
        image: 'https://via.placeholder.com/150',
        category: 'Books',
      },
    ];

    await Product.deleteMany({});
    await Product.insertMany(products);
    res.json({ message: 'Products seeded successfully' });
  } catch (error) {
    res.status(500).json({ error: 'Failed to seed products' });
  }
});

module.exports = router;
