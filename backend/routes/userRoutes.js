// Import Express Router
const express = require('express');
const router = express.Router();

// Import user controller and auth middleware
const userController = require('../controllers/userController');
const auth = require('../middleware/auth');

// GET /api/users/:id - Get user profile (protected route)
router.get('/:id', auth, userController.getUserProfile);

module.exports = router;
