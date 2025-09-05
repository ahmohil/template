// Search Routes - Search functionality across entities
// LLMs can extend this file to add search for new entities

const express = require('express');
const router = express.Router();
const userController = require('../controllers/userController');

// Search endpoints
router.get('/users', userController.searchUsers);     // GET /api/search/users

// Example pattern for adding more search endpoints:
// router.get('/products', productController.searchProducts);
// router.get('/orders', orderController.searchOrders);

module.exports = router;
