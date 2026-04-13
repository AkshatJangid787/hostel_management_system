const express = require('express');
const { registerUser, loginUser } = require('./auth.controller');
const { protect, authorizeRoles } = require('../../middleware/auth');

const router = express.Router();

router.post('/login', loginUser);

router.post('/register', protect, authorizeRoles('ADMIN'), registerUser);

module.exports = router;