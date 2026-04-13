const express = require('express');
const { createComplaint, getMyComplaints, getAllComplaints, updateComplaintStatus } = require('./complaint.controller');
const { protect, authorizeRoles } = require('../../middleware/auth');

const router = express.Router();


router.post('/', protect, authorizeRoles('STUDENT'), createComplaint);
router.get('/my', protect, authorizeRoles('STUDENT'), getMyComplaints);


router.get('/all', protect, authorizeRoles('ADMIN'), getAllComplaints);
router.put('/:id/status', protect, authorizeRoles('ADMIN'), updateComplaintStatus);

module.exports = router;