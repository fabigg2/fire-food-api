import { Router } from "express";
import authController from "../controllers/auth.controller";
import { body } from "express-validator";
import { checkExpressValidators } from "../../global/meddlewares";

const authRouter = Router();


/**
 * @swagger
 * tags:
 *   name: Auth
 *   description: User authentication and login
 */

// Create swagger documentation for login route make sure the indentation is correct
/**
 * @swagger
 * /auth/login:
 *   post:
 *     summary: User login
 *     tags: [Auth]
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             required:
 *               - email
 *               - password
 *             properties:
 *               email:
 *                 type: string
 *               password:
 *                 type: string
 *             example:
 *               email: user@example.com
 *               password: yourpassword
 *     responses:
 *       200:
 *         description: Login successful
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 token:
 *                   type: string
 *                   description: JWT token for authentication
 *                 user:
 *                   type: object
 *                   description: User details
 */

authRouter.post("/login", [
    body("email").isEmail().withMessage("Invalid email format"),
    body("password").isLength({ min: 6 }).withMessage("Password must be at least 6 characters long"),
    checkExpressValidators
], authController.login);

export default authRouter;