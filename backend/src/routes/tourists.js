const express = require('express');
const router = express.Router();
const db = require('../models');   // ✅ add this
const touristController = require('../controllers/touristController');
const { authMiddleware, roleMiddleware } = require('../utils/middleware');

// Tourist routes
router.post(
  "/digital-id",
  authMiddleware,
  touristController.createDigitalId
);

router.get("/profile", authMiddleware, roleMiddleware(["tourist"]), touristController.getTouristProfile);


module.exports = router;  // ✅ fix "Exports" typo