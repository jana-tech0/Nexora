const express = require('express');
const cors = require('cors');
const connectDB = require('./database');
const productRoutes = require('./routes/products');
const cartRoutes = require('./routes/cart');

const app = express();
const PORT = 5000;

connectDB();

app.use(cors());
app.use(express.json());


app.use('/api/products', productRoutes);
app.use('/api/cart', cartRoutes);

app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
});