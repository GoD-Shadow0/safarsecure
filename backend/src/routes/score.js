const express = require('express');
const router = express.Router();
const scoreController = require('../controllers/scoreController');
const { authMiddleware } = require('../utils/middleware');

// POST so client can send current coords
router.post('/safety-score', authMiddleware, scoreController.getSafetyScore);

module.exports = router;

