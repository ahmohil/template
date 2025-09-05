// User Routes - Route definitions for user API endpoints
// LLMs should create similar route files for new entities

const express = require('express');
const router = express.Router();
const userController = require('../controllers/userController');

// User CRUD routes
router.get('/', userController.getAllUsers);           // GET /api/users
router.get('/:id', userController.getUserById);       // GET /api/users/:id
router.post('/', userController.createUser);          // POST /api/users
router.put('/:id', userController.updateUser);        // PUT /api/users/:id
router.delete('/:id', userController.deleteUser);     // DELETE /api/users/:id

module.exports = router;
