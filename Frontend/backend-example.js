/*
 * Example Node.js Backend Server for Jewelry Store
 * 
 * This is a simple Express server that serves product data
 * to the frontend via a REST API.
 * 
 * To use this:
 * 1. Copy this file to your backend project directory
 * 2. Run: npm install express cors
 * 3. Run: node backend-example.js
 * 4. Server will start on http://localhost:5000
 */

const express = require('express');
const cors = require('cors');

const app = express();
const PORT = 5000;

// TODO: Configure CORS for your specific frontend domain in production
app.use(cors({
  origin: 'http://localhost:3000', // Allow requests from the Next.js frontend
  credentials: true,
  methods: ['GET', 'POST', 'PUT', 'DELETE'],
  allowedHeaders: ['Content-Type'],
}));

app.use(express.json());

// TODO: Replace this with data from a real database
// Sample product data
const products = [
  {
    id: '1',
    name: 'Diamond Solitaire Ring',
    price: 2499,
    image: 'https://images.unsplash.com/photo-1599643478518-a784e5dc4c8f?w=400&h=400&fit=crop',
    category: 'Rings',
    description: 'Elegant solitaire ring with premium diamond',
  },
  {
    id: '2',
    name: 'Pearl Necklace',
    price: 1299,
    image: 'https://images.unsplash.com/photo-1535632066927-ab7c9ab60908?w=400&h=400&fit=crop',
    category: 'Necklaces',
    description: 'Classic pearl necklace with gold chain',
  },
  {
    id: '3',
    name: 'Gold Bracelet',
    price: 899,
    image: 'https://images.unsplash.com/photo-1611591437281-460bfbe1220a?w=400&h=400&fit=crop',
    category: 'Bracelets',
    description: '18k gold bracelet with intricate design',
  },
  {
    id: '4',
    name: 'Sapphire Earrings',
    price: 1599,
    image: 'https://images.unsplash.com/photo-1599643478518-a784e5dc4c8f?w=400&h=400&fit=crop',
    category: 'Earrings',
    description: 'Blue sapphire earrings with diamond accents',
  },
  {
    id: '5',
    name: 'Emerald Ring',
    price: 1899,
    image: 'https://images.unsplash.com/photo-1611591437281-460bfbe1220a?w=400&h=400&fit=crop',
    category: 'Rings',
    description: 'Stunning emerald ring with white gold setting',
  },
  {
    id: '6',
    name: 'Diamond Studs',
    price: 1299,
    image: 'https://images.unsplash.com/photo-1599643478518-a784e5dc4c8f?w=400&h=400&fit=crop',
    category: 'Earrings',
    description: 'Classic diamond stud earrings',
  },
  {
    id: '7',
    name: 'Silver Anklet',
    price: 399,
    image: 'https://images.unsplash.com/photo-1611591437281-460bfbe1220a?w=400&h=400&fit=crop',
    category: 'Bracelets',
    description: 'Delicate silver anklet with charms',
  },
  {
    id: '8',
    name: 'Ruby Pendant',
    price: 1799,
    image: 'https://images.unsplash.com/photo-1535632066927-ab7c9ab60908?w=400&h=400&fit=crop',
    category: 'Necklaces',
    description: 'Elegant ruby pendant on gold chain',
  },
];

// TODO: Add authentication for protected endpoints (e.g., admin routes)
// TODO: Implement proper error handling and validation

/**
 * GET /products
 * Returns all products
 */
app.get('/products', (req, res) => {
  try {
    res.json(products);
  } catch (error) {
    res.status(500).json({ error: 'Failed to fetch products' });
  }
});

/**
 * GET /products/:id
 * Returns a single product by ID
 * TODO: Implement this endpoint for product detail pages
 */
app.get('/products/:id', (req, res) => {
  const product = products.find((p) => p.id === req.params.id);
  if (product) {
    res.json(product);
  } else {
    res.status(404).json({ error: 'Product not found' });
  }
});

/**
 * POST /orders
 * Creates a new order
 * TODO: Validate order data and integrate with payment processing
 * TODO: Persist orders to a database
 */
app.post('/orders', (req, res) => {
  const { items, customer } = req.body;
  
  if (!items || !customer) {
    return res.status(400).json({ error: 'Missing required fields' });
  }

  // TODO: Validate items against products
  // TODO: Calculate totals and taxes
  // TODO: Save to database
  
  const order = {
    id: Math.random().toString(36).substr(2, 9),
    items,
    customer,
    total: items.reduce((sum, item) => sum + item.price * item.quantity, 0),
    createdAt: new Date(),
  };

  res.json(order);
});

/**
 * Health check endpoint
 */
app.get('/health', (req, res) => {
  res.json({ status: 'Server is running' });
});

// TODO: Add error handling middleware
app.use((err, req, res, next) => {
  console.error(err);
  res.status(500).json({ error: 'Internal server error' });
});

app.listen(PORT, () => {
  console.log(`Server is running on http://localhost:${PORT}`);
  console.log('Frontend should be accessible at http://localhost:3000');
});
