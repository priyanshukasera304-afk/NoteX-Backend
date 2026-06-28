const express = require('express');
const router = express.Router();
const authController = require('../controllers/auth.controller');
const { protect } = require('../middleware/auth.middleware');


router.post('/signup',authController.signup);
// Path banega: /api/auth/login
router.post('/login', authController.login);
router.get('/profile', protect, authController.getUserProfile);

module.exports = router;