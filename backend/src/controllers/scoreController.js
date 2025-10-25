const db = require('../models/db');

// simple safety score heuristic:
// base 100 -> subtract points for being in restricted zones (stub), night-time, out-of-itinerary deviations, etc.
// This is a placeholder; replace with AI/ML model later.
exports.getSafetyScore = async (req, res) => {
  try {
    const userId = req.user.id;

    // fetch last N location logs - we don't currently store them in DB; assume frontend sends current coords
    // accept optional body { latitude, longitude, timestamp }
    const { latitude, longitude, timestamp } = req.body || {};

    // simple heuristic
    let score = 100;

    // if location missing, degrade score slowly
    if (!latitude || !longitude) score -= 20;

    // stub: if coordinates in a hard-coded risky box, reduce score
    // example risky zone: lat between 28.5-28.8 and lon 77.1-77.3 (Delhi sample)
    if (latitude && longitude) {
      const lat = parseFloat(latitude), lon = parseFloat(longitude);
      if (lat >= 28.5 && lat <= 28.8 && lon >= 77.1 && lon <= 77.3) {
        score -= 30; // risky area
      }
    }

    // time-based (night-time) penalty
    if (timestamp) {
      const date = new Date(timestamp);
      const hour = date.getHours();
      if (hour >= 22 || hour < 5) score -= 15;
    }

    if (score < 0) score = 0;

    return res.json({ safetyScore: score });
  } catch (err) {
    console.error(err);
    return res.status(500).json({ message: 'Failed to compute safety score' });
  }
};
