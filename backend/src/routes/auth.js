const express = require('express');
const { body } = require('express-validator');
const router = express.Router();
const authController = require('../controllers/authController');
const { authMiddleware } = require('../utils/middleware');

// Tourist register
router.post(
  '/register-tourist',
  [
    body('name').notEmpty(),
    body('email').isEmail(),
    body('password').isLength({ min: 6 }),
    body('phone').notEmpty(),
    body('kycId').notEmpty()
  ],
  authController.registerTourist
);

// Authority register
router.post(
  '/register-authority',
  [
    body('name').notEmpty(),
    body('email').isEmail(),
    body('password').isLength({ min: 6 })
  ],
  authController.registerAuthority
);

// Tourist login
router.post(
  '/login-tourist',
  [
    body('email').isEmail(),
    body('password').notEmpty()
  ],
  authController.loginTourist
);

// Authority login
router.post(
  '/login-authority',
  [
    body('email').isEmail(),
    body('password').notEmpty()
  ],
  authController.loginAuthority
);

// Boarding pass
router.post(
  '/boarding-pass',
  authMiddleware,
  [
    body('flightNo').notEmpty(),
    body('boardingTime').notEmpty()
  ],
  authController.submitBoardingPass
);

module.exports = router;  // ✅ fixed
