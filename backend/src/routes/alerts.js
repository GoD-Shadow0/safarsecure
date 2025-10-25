const express = require('express');
const router = express.Router();
const alertController = require('../controllers/alertController');
const { authMiddleware, roleMiddleware } = require('../utils/middleware');

// Create a new alert (Tourist only)
router.post(
  '/',
  authMiddleware,
  roleMiddleware(['tourist']),
  alertController.createAlert
);

// Get all alerts for logged-in tourist
router.get(
  '/my',
  authMiddleware,
  roleMiddleware(['tourist']),
  alertController.myAlerts
);


module.exports = router;
