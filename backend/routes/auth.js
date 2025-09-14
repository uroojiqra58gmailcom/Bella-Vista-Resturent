const express = require('express');
const { register, login, getMe, updateProfile } = require('../controllers/authController');
const { auth } = require('../middleware/auth');
const { validateUser } = require('../middleware/validation');

const router = express.Router();

// Public routes
router.post('/register', validateUser, register);
router.post('/login', login);

// Protected routes
router.get('/me', auth, getMe);
router.put('/profile', auth, updateProfile);

module.exports = router;

