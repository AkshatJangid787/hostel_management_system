const express = require('express');
const { createNotice, getAllNotices, deleteNotice } = require('./notice.controller');
const { protect, authorizeRoles } = require('../../middleware/auth');

const router = express.Router();

/**
 * @swagger
 * /notices:
 *   get:
 *     summary: Get all notices
 *     tags: [Notices]
 *     security:
 *       - bearerAuth: []
 *     responses:
 *       200:
 *         description: List of all notices
 */
router.get('/', protect, getAllNotices);

/**
 * @swagger
 * /notices:
 *   post:
 *     summary: Create a new notice (Admin only)
 *     tags: [Notices]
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
 *               content:
 *                 type: string
 *     responses:
 *       201:
 *         description: Notice created successfully
 */
router.post('/', protect, authorizeRoles('ADMIN'), createNotice);

/**
 * @swagger
 * /notices/{id}:
 *   delete:
 *     summary: Delete notice (Admin only)
 *     tags: [Notices]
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
 *         description: Notice deleted successfully
 */
router.delete('/:id', protect, authorizeRoles('ADMIN'), deleteNotice);


module.exports = router;
