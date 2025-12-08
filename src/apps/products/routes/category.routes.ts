import { Router } from "express";
import categoryController from "../controllers/category.controller";

const categoryRouter = Router();





categoryRouter.get("/", categoryController.getAllCategories);

categoryRouter.get("/:id", categoryController.getCategoryById);

categoryRouter.post("/", categoryController.createCategory);

categoryRouter.put("/:id", categoryController.updateCategory);

export default categoryRouter;

/**
 * @swagger
 * tags:
 *   name: Categories
 *   description: Product category management and retrieval
 */


/**
 * @swagger
 * /categories:
 *   get:
 *     summary: Retrieve a list of product categories
 *     tags: [Categories]
 *     responses:
 *       200:
 *         description: A list of product categories
 *         content:
 *           application/json:
 *             schema:
 *               type: array
 *               items:
 *                 $ref: '#/components/schemas/CategoryResponse'
 *       500:
 *         description: Internal server error
 */

/**
 * @swagger
 * /categories/{id}:
 *   get:
 *     summary: Retrieve a specific product category by ID
 *     tags: [Categories]
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: integer
 *         description: Numeric ID of the category to retrieve
 *     responses:
 *       200:
 *         description: A single product category
 *         content:
 *           application/json:
 *             schema:
 *               $ref: '#/components/schemas/CategoryResponse'
 *       404:
 *         description: Category not found
 *       500:
 *         description: Internal server error
 */

/**
 * @swagger
 * /categories:
 *   post:
 *     summary: Create a new product category
 *     tags: [Categories]
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             $ref: '#/components/schemas/CategoryCreateInput'
 *     responses:
 *       201:
 *         description: Category created successfully
 *         content:
 *           application/json:
 *             schema:
 *               $ref: '#/components/schemas/CategoryResponse'
 *       400:
 *         description: Invalid input
 *       500:
 *         description: Internal server error
 */