const express = require('express');
const cors = require('cors');
const mongoose = require('mongoose');
require('dotenv').config();

const app = express();
const PORT = process.env.PORT || 5000;

// Middleware
app.use(cors());
app.use(express.json());

// Product Schema
const productSchema = new mongoose.Schema({
  id: Number,
  name: String,
  category: String,
  image: String,
  images: [String],
  moq: Number,
  tiers: [
    {
      min: Number,
      max: Number,
      price: Number
    }
  ],
  rating: Number,
  reviews: Number,
  stock: Number,
  description: String,
  material: String,
  colors: [String],
  sizes: [String],
  occasion: String
});

const Product = mongoose.model('Product', productSchema);

// Test Route
app.get('/', (req, res) => {
  res.json({ message: 'Velora Wholesale API is running!' });
});

// Get products from database
app.get('/api/products', async (req, res) => {
  try {
    const products = await Product.find({});
    res.json(products);
  } catch (error) {
    console.error('Fetch products error:', error);
    res.status(500).json({ error: error.message });
  }
});

// One-time import route
app.get('/api/setup/import-products', async (req, res) => {
  try {
    await Product.deleteMany({});

    await Product.insertMany([
      {
        id: 1,
        name: "Stiletto Block Heels",
        category: "Heels",
        image: "https://picsum.photos/id/1015/300/300",
        images: ["https://picsum.photos/id/1015/600/600", "https://picsum.photos/id/102/600/600"],
        moq: 50,
        tiers: [
          { min: 50, max: 99, price: 185 },
          { min: 100, max: 199, price: 165 },
          { min: 200, max: null, price: 145 }
        ],
        rating: 4.5,
        reviews: 124,
        stock: 450,
        description: "Premium synthetic leather block heels perfect for parties and office wear.",
        material: "Synthetic Leather",
        colors: ["Black", "Nude", "Red"],
        sizes: ["3-8 Set"],
        occasion: "Party, Office"
      },
      {
        id: 2,
        name: "Classic Ballet Flats",
        category: "Flats",
        image: "https://picsum.photos/id/106/300/300",
        images: ["https://picsum.photos/id/106/600/600", "https://picsum.photos/id/107/600/600"],
        moq: 50,
        tiers: [
          { min: 50, max: 99, price: 95 },
          { min: 100, max: 199, price: 85 },
          { min: 200, max: null, price: 75 }
        ],
        rating: 4.2,
        reviews: 89,
        stock: 320,
        description: "Comfortable everyday flats with cushioned insoles.",
        material: "Vegan Leather",
        colors: ["Beige", "Black", "Brown"],
        sizes: ["3-8 Set"],
        occasion: "Casual, Office"
      }
    ]);

    res.json({ message: 'Products imported successfully' });
  } catch (error) {
    console.error('Import products error:', error);
    res.status(500).json({ error: error.message });
  }
});

// Connect DB and start server
mongoose
  .connect(process.env.MONGODB_URI)
  .then(() => {
    console.log('MongoDB connected successfully');

    app.listen(PORT, () => {
      console.log(`Server running on port ${PORT}`);
    });
  })
  .catch((error) => {
    console.error('MongoDB connection error:', error);
  });