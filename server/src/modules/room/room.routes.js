const express = require('express');
const { createRoom, getAllRooms, allocateRoom } = require('./room.controller');
const { protect, authorizeRoles } = require('../../middleware/auth');

const router = express.Router();

/**
 * @swagger
 * /rooms:
 *   post:
 *     summary: Create a new room (Admin only)
 *     tags: [Rooms]
 *     security:
 *       - bearerAuth: []
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             properties:
 *               roomNumber:
 *                 type: string
 *               capacity:
 *                 type: number
 *               type:
 *                 type: string
 *               floor:
 *                 type: number
 *               rent:
 *                 type: number
 *     responses:
 *       201:
 *         description: Room created successfully
 */
router.post('/', protect, authorizeRoles('ADMIN'), createRoom);

/**
 * @swagger
 * /rooms:
 *   get:
 *     summary: Get all rooms (Admin only)
 *     tags: [Rooms]
 *     security:
 *       - bearerAuth: []
 *     responses:
 *       200:
 *         description: List of all rooms
 */
router.get('/', protect, authorizeRoles('ADMIN'), getAllRooms);

/**
 * @swagger
 * /rooms/allocate:
 *   post:
 *     summary: Allocate a room to a student (Admin only)
 *     tags: [Rooms]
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
 *               roomId:
 *                 type: string
 *     responses:
 *       200:
 *         description: Room allocated successfully
 */
router.post('/allocate', protect, authorizeRoles('ADMIN'), allocateRoom);


module.exports = router;