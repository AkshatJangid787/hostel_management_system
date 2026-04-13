const express = require('express');
const { createFeeRecord, recordPayment, getMyFees } = require('./fee.controller');
const { protect, authorizeRoles } = require('../../middleware/auth');

const router = express.Router();


router.get('/my', protect, authorizeRoles('STUDENT'), getMyFees);


router.post('/', protect, authorizeRoles('ADMIN'), createFeeRecord);
router.put('/:id/pay', protect, authorizeRoles('ADMIN'), recordPayment);

module.exports = router;