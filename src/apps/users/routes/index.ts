import { Router } from "express";
import userCotrollers from "../controllers/user.cotrollers";
import { body } from "express-validator";
import { validateRequest } from "../middlewares";
import { checkEmailInUse } from "../middlewares/user.middleware";

const userRouter = Router();

/**
 * @swagger
 * tags:
 *   name: Users
 *   description: User management and retrieval
 */

/**
 * @swagger
 * /users:
 *   post:
 *     summary: Create a new user
 *     tags: [Users]
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             $ref: '#/components/schemas/UserCreateInput'
 *     responses:
 *       201:
 *         description: User created successfully
 *       400:
 *         description: Invalid input
 *       500:
 *         description: Internal server error
 */
userRouter.post('/',[
    body('firstName').toLowerCase().isString().isLength({ min: 1 }),
    body('lastName').toLowerCase().isString().isLength({ min: 1 }),
    body('email').toLowerCase().isEmail().notEmpty(),
    body('password').isLength({ min: 6 }),
    body('phoneNumber').isString().isLength({ min: 10 }),
    validateRequest,
    checkEmailInUse
], userCotrollers.createUser);


/**
 * @swagger
 * /users:
 *   get:
 *     summary: Retrieve a list of users
 *     tags: [Users]
 *     responses:
 *       200:
 *         description: A list of users
 *         content:
 *           application/json:
 *             schema:
 *               type: array
 *               items:
 *                 $ref: '#/components/schemas/UserResponse'
 *       500:
 *         description: Internal server error
 */
userRouter.get('/', userCotrollers.getAllUsers);

export default userRouter;