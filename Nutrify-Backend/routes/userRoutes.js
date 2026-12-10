const express = require('express');
const router = express.Router();

const { Register, Login } = require('../controllers/userController');
const rateLimit = require('../middleware/rateLimiter');

router.post('/login', rateLimit, Login);
router.post('/register', rateLimit, Register);

module.exports = router;
