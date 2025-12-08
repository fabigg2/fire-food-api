import { Router } from "express";
import basketController from "../controllers/basket.controller";
import { body, param } from "express-validator";
import { checkExpressValidators } from "../../../global/meddlewares";

const basketRouter = Router();

/**
 * @swagger
 * tags:
 *   name: Basket
 *   description: Shopping basket management - add, retrieve, and update items in user's cart
 */

/**
 * @swagger
 * /basket:
 *   post:
 *     summary: Add an item to the basket
 *     description: Adds a product to the user's shopping basket with specified quantity. If item already exists, quantity is updated.
 *     tags: [Basket]
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             $ref: '#/components/schemas/BasketCreateInput'
 *           example:
 *             userID: 5
 *             productID: 10
 *             quantity: 2
 *     responses:
 *       201:
 *         description: Item added to basket successfully
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 status:
 *                   type: string
 *                   example: success
 *                 message:
 *                   type: string
 *                   example: Item added to basket successfully
 *                 data:
 *                   $ref: '#/components/schemas/BasketResponse'
 *       400:
 *         description: Invalid input or missing required fields (userID, productID, quantity)
 *       500:
 *         description: Internal server error
 */
basketRouter.post("/", [
    body('userID').isInt(),
    body('productID').isInt(),
    body('quantity').isInt({ gt: 0 }),
    checkExpressValidators
], basketController.addItemToBasket);

/**
 * @swagger
 * /basket/usr/{userID}:
 *   get:
 *     summary: Retrieve user's shopping basket
 *     description: Fetches all items in the shopping basket for a specific user, including product and quantity details.
 *     tags: [Basket]
 *     parameters:
 *       - in: path
 *         name: userID
 *         required: true
 *         schema:
 *           type: integer
 *         description: Numeric ID of the user whose basket to retrieve
 *         example: 5
 *     responses:
 *       200:
 *         description: User's basket items retrieved successfully
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 status:
 *                   type: string
 *                   example: success
 *                 message:
 *                   type: string
 *                   example: Request successful
 *                 data:
 *                   type: array
 *                   items:
 *                     $ref: '#/components/schemas/BasketResponse'
 *       404:
 *         description: User not found or basket is empty
 *       500:
 *         description: Internal server error
 */
basketRouter.get("/usr/:userID", basketController.getUserBasket);

/**
 * @swagger
 * /basket/{basketID}:
 *   put:
 *     summary: Update item quantity in basket
 *     description: Updates the quantity of a specific item in the user's basket. Set quantity to 0 to remove item.
 *     tags: [Basket]
 *     parameters:
 *       - in: path
 *         name: basketID
 *         required: true
 *         schema:
 *           type: integer
 *         description: Numeric ID of the basket item to update
 *         example: 1
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             $ref: '#/components/schemas/BasketUpdateInput'
 *           example:
 *             quantity: 3
 *     responses:
 *       200:
 *         description: Basket item quantity updated successfully
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 status:
 *                   type: string
 *                   example: success
 *                 message:
 *                   type: string
 *                   example: Item updated successfully
 *                 data:
 *                   $ref: '#/components/schemas/BasketResponse'
 *       400:
 *         description: Invalid input (quantity must be > 0)
 *       404:
 *         description: Basket item not found
 *       500:
 *         description: Internal server error
 */
basketRouter.put("/:basketID", [
    body('quantity').isInt({ gt: 0 }),
    param('basketID').isInt(),
    checkExpressValidators,
], basketController.updateItemQuantity);

export default basketRouter;