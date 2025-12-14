const express = require('express');
const router = express.Router();

const authControllers = require('../controllers/authControllers');

/**
 * @openapi
 * components:
 *   schemas:
 *     Login:
 *       type: object
 *       required:
 *         - email
 *         - password
 *       properties:
 *         email:
 *           type: string
 *         password:
 *           type: string
 *     Register:
 *       type: object
 *       required:
 *         - email
 *         - password
 *         - fullname
 *         - birthdate
 *       properties:
 *         email:
 *           type: string
 *         password:
 *           type: string
 *         fullname:
 *           type: string
 *         birthdate:
 *           type: string
 *         
 */

/**
 * @openapi
 * tags:
 *   name: Authentication
 *   description: API endpoints for user authentication
 */

/**
 * @openapi
 * /auth/login:
 *   post:
 *     summary: Log in user
 *     tags: [Authentication]
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             $ref: '#/components/schemas/Login'
 *     responses:
 *       '200':
 *         description: Successful login
 *       '400':
 *         description: Bad request
 *       '401':
 *         description: Unauthorized
 *       '404':
 *         description: User not found
 *       '500':
 *         description: Internal server error
 */
router.post('/login', authControllers.login);

/**
 * @openapi
 * /auth/register:
 *   post:
 *     summary: Register new user
 *     tags: [Authentication]
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             $ref: '#/components/schemas/Register'
 *     responses:
 *       '201':
 *         description: User registered successfully
 *       '400':
 *         description: Bad request
 *       '500':
 *         description: Internal server error
 */
router.post('/register', authControllers.register);

module.exports = router;
