const express = require('express');
const { createComplaint, getMyComplaints, getAllComplaints, updateComplaintStatus } = require('./complaint.controller');
const { protect, authorizeRoles } = require('../../middleware/auth');

const router = express.Router();


/**
 * @swagger
 * /complaints:
 *   post:
 *     summary: Create a new complaint (Student only)
 *     tags: [Complaints]
 *     security:
 *       - bearerAuth: []
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             properties:
 *               title:
 *                 type: string
 *               description:
 *                 type: string
 *               category:
 *                 type: string
 *     responses:
 *       201:
 *         description: Complaint created successfully
 */
router.post('/', protect, authorizeRoles('STUDENT'), createComplaint);

/**
 * @swagger
 * /complaints/my:
 *   get:
 *     summary: Get my complaints (Student only)
 *     tags: [Complaints]
 *     security:
 *       - bearerAuth: []
 *     responses:
 *       200:
 *         description: List of my complaints
 */
router.get('/my', protect, authorizeRoles('STUDENT'), getMyComplaints);

/**
 * @swagger
 * /complaints/all:
 *   get:
 *     summary: Get all complaints (Admin only)
 *     tags: [Complaints]
 *     security:
 *       - bearerAuth: []
 *     responses:
 *       200:
 *         description: List of all complaints
 */
router.get('/all', protect, authorizeRoles('ADMIN'), getAllComplaints);

/**
 * @swagger
 * /complaints/{id}/status:
 *   put:
 *     summary: Update complaint status (Admin only)
 *     tags: [Complaints]
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: string
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             properties:
 *               status:
 *                 type: string
 *                 enum: [PENDING, IN_PROGRESS, RESOLVED, REJECTED]
 *     responses:
 *       200:
 *         description: Complaint status updated successfully
 */
router.put('/:id/status', protect, authorizeRoles('ADMIN'), updateComplaintStatus);


module.exports = router;