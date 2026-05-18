// Import Express Router
const express = require('express');
const router = express.Router();

// Import auth controller
const authController = require('../controllers/authController');

// POST /api/auth/register - Register new user
router.post('/register', authController.register);

// POST /api/auth/login - Login user
router.post('/login', authController.login);

module.exports = router;
