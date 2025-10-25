const db = require("../models");
const crypto = require("crypto");
const Tourist = db.Tourist;

// Create/Update Tourist Digital ID
exports.createDigitalId = async (req, res) => {
  try {
    const { pnr, arrival, departure, kycId } = req.body;
    const touristId = req.user.id; // from JWT middleware

    const tourist = await Tourist.findByPk(touristId);
    if (!tourist) return res.status(404).json({ message: "Tourist not found" });

    // Generate a unique digital ID (hash of kycId + timestamp)
    const digitalId = crypto.createHash("sha256")
      .update(kycId + Date.now())
      .digest("hex")
      .substring(0, 12); // shorten for readability

    tourist.pnr = pnr;
    tourist.kycId = kycId;
    tourist.arrival = arrival;
    tourist.departure = departure;
    tourist.digitalId = digitalId;
    tourist.digitalIdExpiry = departure; // Expiry = departure date

    await tourist.save();

    res.json({
      message: "✅ Digital ID created successfully",
      digitalId: tourist.digitalId,
      expiry: tourist.digitalIdExpiry,
      name: tourist.name
    });
  } catch (err) {
    console.error("❌ Error creating digital ID:", err);
    res.status(500).json({ message: "Server error" });
  }
};

// Fetch tourist profile + Digital ID status
exports.getTouristProfile = async (req, res) => {
  try {
    const touristId = req.user.id;
    const tourist = await Tourist.findByPk(touristId);

    if (!tourist) return res.status(404).json({ message: "Tourist not found" });

    const now = new Date();
    const idValid = tourist.digitalId && tourist.digitalIdExpiry > now;

    res.json({
      id: tourist.id,
      name: tourist.name,
      email: tourist.email,
      phone: tourist.phone,
      digitalId: tourist.digitalId,
      digitalIdExpiry: tourist.digitalIdExpiry,
      idValid
    });
  } catch (err) {
    console.error("❌ Error fetching profile:", err);
    res.status(500).json({ message: "Server error" });
  }
};