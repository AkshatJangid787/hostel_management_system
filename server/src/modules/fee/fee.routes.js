const express = require('express');
const { createFeeRecord, recordPayment, getMyFees, getAllFees, deleteFee } = require('./fee.controller');
const { protect, authorizeRoles } = require('../../middleware/auth');

const router = express.Router();

/**
 * @swagger
 * /fees/my:
 *   get:
 *     summary: Get my fees (Student only)
 *     tags: [Fees]
 *     security:
 *       - bearerAuth: []
 *     responses:
 *       200:
 *         description: List of my fees
 */
router.get('/my', protect, authorizeRoles('STUDENT'), getMyFees);

/**
 * @swagger
 * /fees/all:
 *   get:
 *     summary: Get all fees (Admin only)
 *     tags: [Fees]
 *     security:
 *       - bearerAuth: []
 *     responses:
 *       200:
 *         description: List of all fees
 */
router.get('/all', protect, authorizeRoles('ADMIN'), getAllFees);

/**
 * @swagger
 * /fees:
 *   post:
 *     summary: Create fee record (Admin only)
 *     tags: [Fees]
 *     security:
 *       - bearerAuth: []
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             properties:
 *               studentId:
 *                 type: string
 *               amount:
 *                 type: number
 *               dueDate:
 *                 type: string
 *                 format: date
 *               month:
 *                 type: string
 *     responses:
 *       201:
 *         description: Fee record created successfully
 */
router.post('/', protect, authorizeRoles('ADMIN'), createFeeRecord);

/**
 * @swagger
 * /fees/{id}/pay:
 *   put:
 *     summary: Record fee payment (Admin only)
 *     tags: [Fees]
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: string
 *     responses:
 *       200:
 *         description: Fee payment recorded successfully
 */
router.put('/:id/pay', protect, authorizeRoles('ADMIN'), recordPayment);

/**
 * @swagger
 * /fees/{id}:
 *   delete:
 *     summary: Delete fee record (Admin only)
 *     tags: [Fees]
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: string
 *     responses:
 *       200:
 *         description: Fee record deleted successfully
 */
router.delete('/:id', protect, authorizeRoles('ADMIN'), deleteFee);


module.exports = router;