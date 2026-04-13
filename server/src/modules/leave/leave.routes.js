const express = require('express');
const { applyLeave, getMyLeaves, getAllLeaves, updateLeaveStatus } = require('./leave.controller');
const { protect, authorizeRoles } = require('../../middleware/auth');

const router = express.Router();

router.post('/', protect, authorizeRoles('STUDENT'), applyLeave);
router.get('/my', protect, authorizeRoles('STUDENT'), getMyLeaves);

router.get('/all', protect, authorizeRoles('ADMIN'), getAllLeaves);
router.put('/:id/status', protect, authorizeRoles('ADMIN'), updateLeaveStatus);

module.exports = router;