const express = require('express');
const { createProfile, getProfile } = require('./student.controller');
const { protect, authorizeRoles } = require('../../middleware/auth');
const upload = require('../../config/cloudinary');

const router = express.Router();

router.post('/profile', protect, authorizeRoles('STUDENT'), upload.single('profilePhoto'), createProfile);
router.get('/profile', protect, authorizeRoles('STUDENT'), getProfile);

module.exports = router;