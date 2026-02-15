const express = require("express");
const {
  canRegisterUser,
  registerUser,
  loginUser,
  listUsers,
} = require("../controllers/userController");
const { protect, optionalProtect, authorizeRoles } = require("../middlewares/authMiddleware");

const router = express.Router();

/**
 * @swagger
 * tags:
 *   name: Users
 *   description: User management and authentication
 */

/**
 * @swagger
 * /users/register:
 *   post:
 *     summary: Create a user account (Manager or Sales Agent)
 *     tags: [Users]
 *     description: First user can be created without a token. After that, only Managers can create users.
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             required:
 *               - fullName
 *               - username
 *               - email
 *               - password
 *               - role
 *             properties:
 *               fullName:
 *                 type: string
 *                 example: Jane Doe
 *               username:
 *                 type: string
 *                 example: jane_doe
 *               email:
 *                 type: string
 *                 example: jane@kgl.com
 *               password:
 *                 type: string
 *                 example: pass1234
 *               role:
 *                 type: string
 *                 enum: [manager, sales_agent]
 *     responses:
 *       201:
 *         description: User created
 *       401:
 *         description: Unauthorized
 *       403:
 *         description: Forbidden
 *       409:
 *         description: User already exists
 *       400:
 *         description: Validation error
 */
router.post("/register", optionalProtect, canRegisterUser, registerUser);

/**
 * @swagger
 * /users/login:
 *   post:
 *     summary: Login endpoint (returns 200 if user exists and credentials are valid, 401 otherwise)
 *     tags: [Users]
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             required:
 *               - identifier
 *               - password
 *             properties:
 *               identifier:
 *                 type: string
 *                 example: jane@kgl.com
 *               password:
 *                 type: string
 *                 example: pass1234
 *     responses:
 *       200:
 *         description: Login successful
 *       401:
 *         description: User does not exist
 *       400:
 *         description: Bad request
 */
router.post("/login", loginUser);

/**
 * @swagger
 * /users:
 *   get:
 *     summary: List all users (Manager only)
 *     tags: [Users]
 *     security:
 *       - bearerAuth: []
 *     responses:
 *       200:
 *         description: Users list
 *       401:
 *         description: Unauthorized
 *       403:
 *         description: Forbidden
 */
router.get("/", protect, authorizeRoles("manager"), listUsers);

module.exports = router;
