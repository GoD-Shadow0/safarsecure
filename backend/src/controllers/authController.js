const db = require('../models');
const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');
const blockchain = require('../services/blockchainService');
const { validationResult } = require('express-validator');

// ---------------- Tourist Register ----------------
exports.registerTourist = async (req, res) => {
  const errors = validationResult(req);
  if (!errors.isEmpty()) return res.status(400).json({ errors: errors.array() });
  try {
    const { name, email, password, phone, kycId } = req.body;
    const existing = await db.Tourist.findOne({ where: { email } });
    if (existing) return res.status(400).json({ message: 'Email already registered' });
    const hash = await bcrypt.hash(password, 10);
    const tourist = await db.Tourist.create({ name, email, phone, kycId, passwordHash: hash });
    res.json({ message: 'Tourist registered', touristId: tourist.id });
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: 'Tourist registration failed' });
  }
};

// ---------------- Authority Register ----------------
exports.registerAuthority = async (req, res) => {
  const errors = validationResult(req);
  if (!errors.isEmpty()) return res.status(400).json({ errors: errors.array() });
  try {
    const { name, email, password } = req.body;
    const existing = await db.Authority.findOne({ where: { email } });
    if (existing) return res.status(400).json({ message: 'Email already registered' });
    const hash = await bcrypt.hash(password, 10);
    const authority = await db.Authority.create({ name, email, passwordHash: hash });
    res.json({ message: 'Authority registered', authorityId: authority.id });
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: 'Authority registration failed' });
  }
};

// ---------------- Tourist Login ----------------
exports.loginTourist = async (req, res) => {
  const errors = validationResult(req);
  if (!errors.isEmpty()) return res.status(400).json({ errors: errors.array() });
  try {
    const { email, password } = req.body;
    const user = await db.Tourist.findOne({ where: { email } });
    if (!user) return res.status(400).json({ message: 'Invalid credentials' });
    const ok = await bcrypt.compare(password, user.passwordHash);
    if (!ok) return res.status(400).json({ message: 'Invalid credentials' });
    const token = jwt.sign({ id: user.id, role: 'tourist' }, process.env.JWT_SECRET, { expiresIn: '12h' });
    res.json({ token, role: 'tourist' });
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: 'Login failed' });
  }
};

// ---------------- Authority Login ----------------
exports.loginAuthority = async (req, res) => {
  const errors = validationResult(req);
  if (!errors.isEmpty()) return res.status(400).json({ errors: errors.array() });
  try {
    const { email, password } = req.body;
    const user = await db.Authority.findOne({ where: { email } });
    if (!user) return res.status(400).json({ message: 'Invalid credentials' });
    const ok = await bcrypt.compare(password, user.passwordHash);
    if (!ok) return res.status(400).json({ message: 'Invalid credentials' });
    const token = jwt.sign({ id: user.id, role: 'authority' }, process.env.JWT_SECRET, { expiresIn: '12h' });
    res.json({ token, role: 'authority' });
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: 'Login failed' });
  }
};

// ---------------- Boarding Pass ----------------
exports.submitBoardingPass = async (req, res) => {
  try {
    const userId = req.user.id;
    const { flightNo, boardingTime, departure, arrival } = req.body;
    if (!flightNo || !boardingTime) return res.status(400).json({ message: 'Missing fields' });

    const user = await db.Tourist.findByPk(userId);
    if (!user) return res.status(403).json({ message: 'Only tourists can submit boarding passes' });

    user.itinerary = JSON.stringify({ flightNo, boardingTime, departure, arrival });
    const expireAt = new Date(new Date(boardingTime).getTime() + 7 * 24 * 60 * 60 * 1000);

    const bcId = await blockchain.createDigitalId({
      touristId: userId,
      name: user.name,
      kycId: user.kycId,
      itinerary: { flightNo, boardingTime, departure, arrival },
      expireAt: expireAt.toISOString()
    });

    user.blockchainId = bcId;
    user.digitalIdExpiry = expireAt;
    await user.save();

    return res.json({ message: 'Digital ID issued', blockchainId: bcId, digitalIdExpiry: expireAt });
  } catch (err) {
    console.error(err);
    return res.status(500).json({ message: 'Failed to register boarding pass' });
  }
};
