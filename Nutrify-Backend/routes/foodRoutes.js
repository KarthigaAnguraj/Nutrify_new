const express = require('express');
const router = express.Router();

const { foods, search, AddNewFood } = require('../controllers/foodController');
const { middleware, adminMiddleware } = require('../middleware/AuthMiddleware');

router.get('/foods', middleware, foods);
router.get('/foods/:name', middleware, search);
router.post('/addfood', middleware, adminMiddleware, AddNewFood);

module.exports = router;
