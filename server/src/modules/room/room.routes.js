const express = require('express');
const { createRoom, getAllRooms, allocateRoom } = require('./room.controller');
const { protect, authorizeRoles } = require('../../middleware/auth');

const router = express.Router();

router.post('/', protect, authorizeRoles('ADMIN'), createRoom);
router.get('/', protect, authorizeRoles('ADMIN'), getAllRooms);

router.post('/allocate', protect, authorizeRoles('ADMIN'), allocateRoom);

module.exports = router;