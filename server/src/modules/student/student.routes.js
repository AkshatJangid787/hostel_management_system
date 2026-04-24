const express = require('express');
const { createProfile, getProfile, getAllStudents } = require('./student.controller');
const { protect, authorizeRoles } = require('../../middleware/auth');
const upload = require('../../config/cloudinary');

const router = express.Router();

/**
 * @swagger
 * /students:
 *   get:
 *     summary: Get all students (Admin only)
 *     tags: [Students]
 *     security:
 *       - bearerAuth: []
 *     responses:
 *       200:
 *         description: List of all students
 */
router.get('/', protect, authorizeRoles('ADMIN'), getAllStudents);

/**
 * @swagger
 * /student/profile:
 *   post:
 *     summary: Create or update student profile
 *     tags: [Students]
 *     security:
 *       - bearerAuth: []
 *     requestBody:
 *       content:
 *         multipart/form-data:
 *           schema:
 *             type: object
 *             properties:
 *               firstName:
 *                 type: string
 *               lastName:
 *                 type: string
 *               enrollmentNo:
 *                 type: string
 *               contactNumber:
 *                 type: string
 *               parentContact:
 *                 type: string
 *               profilePhoto:
 *                 type: string
 *                 format: binary
 *     responses:
 *       201:
 *         description: Profile created/updated successfully
 */
router.post('/profile', protect, authorizeRoles('STUDENT'), upload.single('profilePhoto'), createProfile);

/**
 * @swagger
 * /student/profile:
 *   get:
 *     summary: Get student profile
 *     tags: [Students]
 *     security:
 *       - bearerAuth: []
 *     responses:
 *       200:
 *         description: Student profile details
 */
router.get('/profile', protect, authorizeRoles('STUDENT'), getProfile);


module.exports = router;