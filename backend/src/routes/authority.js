const express = require('express');
const router = express.Router();
const authorityController = require('../controllers/authorityController');
const { authMiddleware, roleMiddleware } = require('../utils/middleware');

// ---------------- CORE FEATURES ----------------

// ✅ Active Alerts
router.get(
  '/alerts/active',
  authMiddleware,
  roleMiddleware(['authority']),
  authorityController.getActiveAlerts
);

// ✅ Tourist Profiles
router.get(
  '/tourists',
  authMiddleware,
  roleMiddleware(['authority']),
  authorityController.getTouristProfiles
);

// ✅ Alerts History
router.get(
  '/alerts/history',
  authMiddleware,
  roleMiddleware(['authority']),
  authorityController.getAlertHistory
);

// ---------------- ANALYTICS & INSIGHTS ----------------

// ✅ Tourist Volume Tracker
router.get(
  '/stats/tourists',
  authMiddleware,
  roleMiddleware(['authority']),
  authorityController.getTouristStats
);

// ✅ System Stats
router.get(
  '/stats/system',
  authMiddleware,
  roleMiddleware(['authority']),
  authorityController.getSystemStats
);

// ---------------- ACTION TOOLS ----------------


// ✅ Forward Alert to Emergency Services
router.post(
  '/alerts/:id/forward',
  authMiddleware,
  roleMiddleware(['authority']),
  authorityController.forwardAlert
);

// ---------------- EXISTING ENDPOINTS ----------------

// List all alerts (for authorities only)
router.get(
  '/alerts',
  authMiddleware,
  roleMiddleware(['authority']),
  authorityController.listAlerts
);

// Resolve an alert
router.put(
  '/alerts/:id/resolve',
  authMiddleware,
  roleMiddleware(['authority']),
  authorityController.resolveAlert
);



// Search tourist by email or KYC
router.get(
  '/tourists/search',
  authMiddleware,
  roleMiddleware(['authority']),
  authorityController.searchTourist
);



// Incident history (all alerts)
router.get(
  '/incidents',
  authMiddleware,
  roleMiddleware(['authority']),
  authorityController.incidentHistory
);
// Analytics & Insights
router.get('/analytics/trends', authMiddleware, roleMiddleware(['authority']), authorityController.incidentTrends);
router.get('/analytics/types', authMiddleware, roleMiddleware(['authority']), authorityController.incidentTypes);

// Broadcast alerts
router.post(
  '/broadcasts',
  authMiddleware,
  roleMiddleware(['authority']),
  authorityController.broadcastAlert
);

router.get(
  '/broadcasts',
  authMiddleware,   // 👀 both authority & tourist can access
  authorityController.listBroadcasts
);

// Search tourist
router.get(
  '/tourists/search',
  authMiddleware,
  roleMiddleware(['authority']),
  authorityController.searchTourist
);


// Analytics route
router.get(
  '/analytics',
  authMiddleware,
  roleMiddleware(['authority']),
  authorityController.getAnalytics
);


module.exports = router;
