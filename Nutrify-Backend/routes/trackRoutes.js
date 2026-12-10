const express = require('express');
const router = express.Router();

const { AddFoodTrack, MyTrack, MyTrackDate } = require('../controllers/trackController');
const { middleware } = require('../middleware/AuthMiddleware');

router.post('/addfoodTrack', middleware, AddFoodTrack);
router.get('/mytrack/:id', middleware, MyTrack);
router.get('/mytrack/:id/:date', middleware, MyTrackDate);

module.exports = router;
