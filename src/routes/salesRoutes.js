const express = require("express");
const { createCashSale, createCreditSale, getSales } = require("../controllers/salesController");
const { protect, authorizeRoles } = require("../middlewares/authMiddleware");

const router = express.Router();

/**
 * @swagger
 * tags:
 *   name: Sales
 *   description: Cash and credit/deferred sales
 */

/**
 * @swagger
 * /sales/cash:
 *   post:
 *     summary: Record a cash sale (Sales Agent only)
 *     tags: [Sales]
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
 *               - tonnageKg
 *               - amountPaidUgx
 *               - buyerName
 *               - salesAgentName
 *               - date
 *               - time
 *             properties:
 *               produceName:
 *                 type: string
 *                 example: Tomatoes
 *               tonnageKg:
 *                 type: number
 *                 example: 150
 *               amountPaidUgx:
 *                 type: number
 *                 minimum: 10000
 *               buyerName:
 *                 type: string
 *                 example: Market Buyer 1
 *               salesAgentName:
 *                 type: string
 *                 example: Peter Agent
 *               date:
 *                 type: string
 *                 format: date-time
 *               time:
 *                 type: string
 *                 example: 09:15
 *     responses:
 *       201:
 *         description: Cash sale recorded
 *       400:
 *         description: Validation error
 *       401:
 *         description: Unauthorized
 *       403:
 *         description: Forbidden
 */
router.post("/cash", protect, authorizeRoles("sales_agent"), createCashSale);

/**
 * @swagger
 * /sales/credit:
 *   post:
 *     summary: Record a credit/deferred sale (Sales Agent only)
 *     tags: [Sales]
 *     security:
 *       - bearerAuth: []
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             required:
 *               - buyerName
 *               - nationalId
 *               - location
 *               - contacts
 *               - amountDueUgx
 *               - salesAgentName
 *               - dueDate
 *               - produceName
 *               - produceType
 *               - tonnageKg
 *               - dispatchDate
 *             properties:
 *               buyerName:
 *                 type: string
 *                 example: Trusted Buyer 12
 *               nationalId:
 *                 type: string
 *                 example: CF120000000000
 *               location:
 *                 type: string
 *                 example: Kampala Central
 *               contacts:
 *                 type: string
 *                 example: +256781234567
 *               amountDueUgx:
 *                 type: number
 *                 minimum: 10000
 *               salesAgentName:
 *                 type: string
 *                 example: Peter Agent
 *               dueDate:
 *                 type: string
 *                 format: date-time
 *               produceName:
 *                 type: string
 *                 example: Beans
 *               produceType:
 *                 type: string
 *                 example: Legume
 *               tonnageKg:
 *                 type: number
 *                 example: 200
 *               dispatchDate:
 *                 type: string
 *                 format: date-time
 *     responses:
 *       201:
 *         description: Credit sale recorded
 *       400:
 *         description: Validation error
 *       401:
 *         description: Unauthorized
 *       403:
 *         description: Forbidden
 */
router.post("/credit", protect, authorizeRoles("sales_agent"), createCreditSale);

/**
 * @swagger
 * /sales:
 *   get:
 *     summary: List all sales records (Sales Agent and Manager)
 *     tags: [Sales]
 *     security:
 *       - bearerAuth: []
 *     responses:
 *       200:
 *         description: Sales records list
 *       401:
 *         description: Unauthorized
 *       403:
 *         description: Forbidden
 */
router.get("/", protect, authorizeRoles("manager", "sales_agent"), getSales);

module.exports = router;
