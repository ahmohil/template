// Main Routes Index - Centralized route registration
// LLMs should register new routes here following the same pattern

const express = require('express');
const router = express.Router();

// Import route modules
const userRoutes = require('./userRoutes');
const searchRoutes = require('./searchRoutes');

// Basic health check endpoint
router.get('/hello', (req, res) => {
  res.json({ 
    message: 'Hello from Express Backend!',
    timestamp: new Date().toISOString(),
    status: 'API is running'
  });
});

// Register route modules
router.use('/users', userRoutes);
router.use('/search', searchRoutes);

// Pattern for adding new entity routes:
// const productRoutes = require('./productRoutes');
// router.use('/products', productRoutes);

module.exports = router;
