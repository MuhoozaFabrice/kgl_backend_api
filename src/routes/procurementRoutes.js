const express = require("express");
const { createProcurement, getProcurements } = require("../controllers/procurementController");
const { protect, authorizeRoles } = require("../middlewares/authMiddleware");

const router = express.Router();

/**
 * @swagger
 * tags:
 *   name: Procurement
 *   description: Record produce procured from dealers/farms
 */

/**
 * @swagger
 * /procurement:
 *   post:
 *     summary: Record procurement (Manager only)
 *     tags: [Procurement]
 *     security:
 *       - bearerAuth: []
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             required:
 *               - produceName
 *               - produceType
 *               - date
 *               - time
 *               - tonnageKg
 *               - costUgx
 *               - dealerName
 *               - branch
 *               - contact
 *               - sellingPrice
 *             properties:
 *               produceName:
 *                 type: string
 *                 example: Tomatoes Grade A
 *               produceType:
 *                 type: string
 *                 example: Tomatoes
 *               date:
 *                 type: string
 *                 format: date-time
 *               time:
 *                 type: string
 *                 example: 14:30
 *               tonnageKg:
 *                 type: number
 *                 minimum: 100
 *               costUgx:
 *                 type: number
 *                 minimum: 10000
 *               dealerName:
 *                 type: string
 *                 example: Farm 23
 *               branch:
 *                 type: string
 *                 enum: [Maganjo, Matugga]
 *               contact:
 *                 type: string
 *                 example: +256700123456
 *               sellingPrice:
 *                 type: number
 *                 example: 3500
 *     responses:
 *       201:
 *         description: Procurement recorded
 *       400:
 *         description: Validation error
 *       401:
 *         description: Unauthorized
 *       403:
 *         description: Forbidden
 *   get:
 *     summary: List procurement entries (Manager only)
 *     tags: [Procurement]
 *     security:
 *       - bearerAuth: []
 *     responses:
 *       200:
 *         description: Procurement records list
 *       401:
 *         description: Unauthorized
 *       403:
 *         description: Forbidden
 */
router.post("/", protect, authorizeRoles("manager"), createProcurement);
router.get("/", protect, authorizeRoles("manager"), getProcurements);

module.exports = router;
