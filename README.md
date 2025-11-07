Backend for VibeCommerce Project

This backend is built using Node.js, Express, and MongoDB.

It provides REST API routes for handling product and cart operations.

--------------------------------
Folder Structure
--------------------------------
backend/
├── models/
│   ├── Product.js       - Defines product schema (name, price)
│   └── CartItem.js      - Defines cart item schema (productId, name, price, quantity)
├── routes/
│   ├── products.js      - Handles product-related routes (fetching, seeding)
│   └── cart.js          - Handles cart-related routes (add, view, delete)
├── database.js          - Connects to MongoDB using Mongoose
└── server.js            - Main entry file that starts the Express server

--------------------------------
Server Information
--------------------------------
Runs on: http://localhost:5000

--------------------------------
Product Routes
--------------------------------
GET    /api/products
Fetch all products from MongoDB.

POST   /api/products/seed
Insert sample products into the database. Deletes old data before adding new ones.

--------------------------------
Cart Routes
--------------------------------
GET    /api/cart
Fetch all items in the cart and calculate total price.

POST   /api/cart
Add a product to the cart using its productId.
If it already exists, increase quantity.

DELETE /api/cart/:id
Remove an item from the cart by its ID.

--------------------------------
How It Works
--------------------------------
1. server.js connects to MongoDB and mounts routes.
2. Product routes use the Product model to access data.
3. Cart routes use the CartItem model to manage cart operations.
4. Data is returned as JSON responses.
5. CORS and JSON middleware are enabled for frontend communication.

--------------------------------
Run Backend
--------------------------------
cd backend
npm install
node server.js
# Nexora
