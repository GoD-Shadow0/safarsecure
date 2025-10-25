// backend/src/controllers/authorityController.js
const db = require('../models');
const { Op } = require('sequelize');

// ---------------- CORE FEATURES ----------------

// ✅ Get all active alerts (unresolved)
exports.getActiveAlerts = async (req, res) => {
  try {
    const alerts = await db.Alert.findAll({
      where: { resolved: false },
      order: [['createdAt', 'DESC']]
    });
    res.json(alerts);
  } catch (err) {
    console.error("❌ Error fetching active alerts:", err);
    res.status(500).json({ message: "Failed to fetch active alerts" });
  }
};

// ✅ Get all tourist profiles
exports.getTouristProfiles = async (req, res) => {
  try {
    const tourists = await db.Tourist.findAll({
      attributes: ['id', 'name', 'email', 'phone', 'kycId', 'itinerary', 'createdAt']
    });
    res.json(tourists);
  } catch (err) {
    console.error("❌ Error fetching tourists:", err);
    res.status(500).json({ message: "Failed to fetch tourists" });
  }
};

// ✅ Get alerts history (all alerts)
exports.getAlertHistory = async (req, res) => {
  try {
    const alerts = await db.Alert.findAll({
      order: [['createdAt', 'DESC']]
    });
    res.json(alerts);
  } catch (err) {
    console.error("❌ Error fetching alert history:", err);
    res.status(500).json({ message: "Failed to fetch alert history" });
  }
};

// ---------------- ANALYTICS & INSIGHTS ----------------

// ✅ Tourist volume tracker
exports.getTouristStats = async (req, res) => {
  try {
    const total = await db.Tourist.count();
    const last30Days = await db.Tourist.count({
      where: {
        createdAt: { [db.Sequelize.Op.gte]: new Date(Date.now() - 30*24*60*60*1000) }
      }
    });

    res.json({
      totalTourists: total,
      newTouristsLast30Days: last30Days
    });
  } catch (err) {
    console.error("❌ Error fetching tourist stats:", err);
    res.status(500).json({ message: "Failed to fetch tourist stats" });
  }
};

// ✅ System stats (alerts count, resolved/unresolved)
exports.getSystemStats = async (req, res) => {
  try {
    const totalAlerts = await db.Alert.count();
    const resolved = await db.Alert.count({ where: { resolved: true } });
    const unresolved = totalAlerts - resolved;

    res.json({
      totalAlerts,
      resolved,
      unresolved
    });
  } catch (err) {
    console.error("❌ Error fetching system stats:", err);
    res.status(500).json({ message: "Failed to fetch system stats" });
  }
};

// ---------------- ACTION TOOLS ----------------

// ✅ Forward alert to emergency services (stub/demo)
exports.forwardAlert = async (req, res) => {
  try {
    const { id } = req.params;
    const alert = await db.Alert.findByPk(id);

    if (!alert) return res.status(404).json({ message: "Alert not found" });

    // (Later: integrate with actual emergency API)
    console.log(`🚨 Forwarding alert #${id} to emergency services.`);

    res.json({ message: "✅ Alert forwarded to emergency services (demo)", alert });
  } catch (err) {
    console.error("❌ Error forwarding alert:", err);
    res.status(500).json({ message: "Failed to forward alert" });
  }
};


// ✅ Keep this: Verify tourist by ID
exports.findTouristByQuery = async (req, res) => {
  try {
    const { id } = req.params;
    const tourist = await db.Tourist.findByPk(id);

    if (!tourist) {
      return res.status(404).json({ message: "Tourist not found" });
    }

    tourist.verified = true;
    await tourist.save();

    res.json({ message: "✅ Tourist verified successfully", tourist });
  } catch (err) {
    console.error("❌ Error verifying tourist:", err);
    res.status(500).json({ message: "Failed to verify tourist" });
  }
};

// Incident history with Tourist details
exports.incidentHistory = async (req, res) => {
  try {
    const { status } = req.query; // optional filter: "resolved" | "unresolved"

    const where = {};
    if (status === 'resolved') where.resolved = true;
    if (status === 'unresolved') where.resolved = false;

    const incidents = await db.Alert.findAll({
      where,
      include: [
        {
          model: db.Tourist,
          attributes: ['id', 'name', 'email', 'phone', 'kycId']
        }
      ],
      order: [['createdAt', 'DESC']]
    });

    res.json(incidents);
  } catch (err) {
    console.error("❌ Error fetching incidents:", err);
    res.status(500).json({ message: "Failed to fetch incidents" });
  }
};

// Incident trends (daily count for last 7 days)
exports.incidentTrends = async (req, res) => {
  try {
    const since = new Date();
    since.setDate(since.getDate() - 7);

    const incidents = await db.Alert.findAll({
      attributes: [
        [db.Sequelize.fn('DATE', db.Sequelize.col('createdAt')), 'date'],
        [db.Sequelize.fn('COUNT', db.Sequelize.col('id')), 'count']
      ],
      where: { createdAt: { [Op.gte]: since } },
      group: ['date'],
      order: [[db.Sequelize.literal('date'), 'ASC']]
    });

    res.json(incidents);
  } catch (err) {
    console.error("❌ Error fetching trends:", err);
    res.status(500).json({ message: "Failed to fetch trends" });
  }
};

// Common incident types (top 5)
exports.incidentTypes = async (req, res) => {
  try {
    const types = await db.Alert.findAll({
      attributes: [
        'type',
        [db.Sequelize.fn('COUNT', db.Sequelize.col('id')), 'count']
      ],
      group: ['type'],
      order: [[db.Sequelize.literal('count'), 'DESC']],
      limit: 5
    });

    res.json(types);
  } catch (err) {
    console.error("❌ Error fetching incident types:", err);
    res.status(500).json({ message: "Failed to fetch incident types" });
  }
};

// Broadcast alert
exports.broadcastAlert = async (req, res) => {
  try {
    const { message, severity } = req.body;

    if (!message) {
      return res.status(400).json({ message: "Message is required" });
    }

    const broadcast = await db.Broadcast.create({ message, severity });

    // 🔔 TODO: Here you can integrate push notifications / websockets for real-time updates

    res.json({ message: "✅ Broadcast sent successfully", broadcast });
  } catch (err) {
    console.error("❌ Error broadcasting alert:", err);
    res.status(500).json({ message: "Failed to send broadcast" });
  }
};

// Get all broadcasts (tourist + authority can view)
exports.listBroadcasts = async (req, res) => {
  try {
    const broadcasts = await db.Broadcast.findAll({
      order: [['createdAt', 'DESC']]
    });
    res.json(broadcasts);
  } catch (err) {
    console.error("❌ Error fetching broadcasts:", err);
    res.status(500).json({ message: "Failed to fetch broadcasts" });
  }
};

// Search tourist
exports.searchTourist = async (req, res) => {
  try {
    const { query } = req.query;

    if (!query) {
      return res.status(400).json({ message: "Search query is required" });
    }

    const tourist = await db.Tourist.findOne({
      where: {
        [db.Sequelize.Op.or]: [
          { email: query },
          { phone: query },
          { kycId: query }
        ]
      }
    });

    if (!tourist) {
      return res.status(404).json({ message: "Tourist not found" });
    }

    res.json(tourist);
  } catch (err) {
    console.error("❌ Error searching tourist:", err);
    res.status(500).json({ message: "Failed to search tourist" });
  }
};

// Verify tourist
exports.verifyTourist = async (req, res) => {
  try {
    const { id } = req.params;
    const tourist = await db.Tourist.findByPk(id);

    if (!tourist) {
      return res.status(404).json({ message: "Tourist not found" });
    }

    tourist.verified = true;
    await tourist.save();

    res.json({ message: "✅ Tourist verified successfully", tourist });
  } catch (err) {
    console.error("❌ Error verifying tourist:", err);
    res.status(500).json({ message: "Failed to verify tourist" });
  }
};


// Get analytics
exports.getAnalytics = async (req, res) => {
  try {
    // 1. Total and resolved alerts
    const totalAlerts = await db.Alert.count();
    const resolvedAlerts = await db.Alert.count({ where: { resolved: true } });
    const unresolvedAlerts = totalAlerts - resolvedAlerts;

    // 2. Alerts per day (last 7 days)
    const alertsByDay = await db.Alert.findAll({
      attributes: [
        [db.Sequelize.fn("DATE", db.Sequelize.col("createdAt")), "date"],
        [db.Sequelize.fn("COUNT", db.Sequelize.col("id")), "count"]
      ],
      group: [db.Sequelize.fn("DATE", db.Sequelize.col("createdAt"))],
      order: [[db.Sequelize.fn("DATE", db.Sequelize.col("createdAt")), "ASC"]],
      limit: 7
    });

    res.json({
      totalAlerts,
      resolvedAlerts,
      unresolvedAlerts,
      alertsByDay
    });
  } catch (err) {
    console.error("❌ Error fetching analytics:", err);
    res.status(500).json({ message: "Failed to fetch analytics" });
  }
};

// List alerts
exports.listAlerts = async (req, res) => {
  try {
    const alerts = await db.Alert.findAll({
      order: [['createdAt', 'DESC']]
    });
    res.json(alerts);
  } catch (err) {
    console.error("❌ Error fetching alerts:", err);
    res.status(500).json({ message: "Failed to fetch alerts" });
  }
};

// Resolve alert
exports.resolveAlert = async (req, res) => {
  try {
    const { id } = req.params;
    const alert = await db.Alert.findByPk(id);

    if (!alert) {
      return res.status(404).json({ message: 'Alert not found' });
    }

    alert.resolved = true;
    await alert.save();

    res.json({ message: '✅ Alert resolved successfully', alert });
  } catch (err) {
    console.error("❌ Error resolving alert:", err);
    res.status(500).json({ message: 'Failed to resolve alert' });
  }
};
