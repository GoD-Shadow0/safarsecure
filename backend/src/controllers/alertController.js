const db = require('../models/db');

// Create an alert
exports.createAlert = async (req, res) => {
  try {
    const { type, message, latitude, longitude } = req.body;

    if (!type || !message) {
      return res.status(400).json({ message: "Type and message are required" });
    }

    const alert = await db.Alert.create({
      type,
      message,
      latitude: latitude || null,
      longitude: longitude || null,
      touristId: req.user.id,   // ✅ tourist comes from token
      resolved: false,
    });

    res.json({ message: "✅ Alert created successfully", alert });
  } catch (err) {
    console.error("❌ Error creating alert:", err);
    res.status(500).json({ message: "Failed to create alert" });
  }
};

// Fetch alerts for the logged-in tourist
exports.myAlerts = async (req, res) => {
  try {
    const alerts = await db.Alert.findAll({
      where: { touristId: req.user.id },
      order: [['createdAt', 'DESC']]
    });

    res.json(alerts);
  } catch (err) {
    console.error("❌ Error fetching my alerts:", err);
    res.status(500).json({ message: "Failed to fetch alerts" });
  }
};
