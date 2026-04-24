const express = require('express');
const { applyLeave, getMyLeaves, getAllLeaves, updateLeaveStatus } = require('./leave.controller');
const { protect, authorizeRoles } = require('../../middleware/auth');

const router = express.Router();

/**
 * @swagger
 * /leaves:
 *   post:
 *     summary: Apply for leave (Student only)
 *     tags: [Leaves]
 *     security:
 *       - bearerAuth: []
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             properties:
 *               startDate:
 *                 type: string
 *                 format: date
 *               endDate:
 *                 type: string
 *                 format: date
 *               reason:
 *                 type: string
 *     responses:
 *       201:
 *         description: Leave application submitted successfully
 */
router.post('/', protect, authorizeRoles('STUDENT'), applyLeave);

/**
 * @swagger
 * /leaves/my:
 *   get:
 *     summary: Get my leaves (Student only)
 *     tags: [Leaves]
 *     security:
 *       - bearerAuth: []
 *     responses:
 *       200:
 *         description: List of my leaves
 */
router.get('/my', protect, authorizeRoles('STUDENT'), getMyLeaves);

/**
 * @swagger
 * /leaves/all:
 *   get:
 *     summary: Get all leaves (Admin only)
 *     tags: [Leaves]
 *     security:
 *       - bearerAuth: []
 *     responses:
 *       200:
 *         description: List of all leaves
 */
router.get('/all', protect, authorizeRoles('ADMIN'), getAllLeaves);

/**
 * @swagger
 * /leaves/{id}/status:
 *   put:
 *     summary: Update leave status (Admin only)
 *     tags: [Leaves]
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
 *                 enum: [PENDING, APPROVED, REJECTED]
 *     responses:
 *       200:
 *         description: Leave status updated successfully
 */
router.put('/:id/status', protect, authorizeRoles('ADMIN'), updateLeaveStatus);


module.exports = router;