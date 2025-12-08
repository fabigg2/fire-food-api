import { DataTypes, Model } from "sequelize";
import UserModel from "../../users/models/user.model";
import sequelize from "../../../config/db";

type BasketAttributes = {
    basketID: number;
    userID: number;
    productID: number;
    quantity: number;
    addedDate: Date;
}

export type BasketCreationAttributes = Omit<BasketAttributes, 'basketID' | 'addedDate'>;

class Basket extends Model<BasketAttributes, BasketCreationAttributes> implements BasketAttributes {
    public basketID!: number
    public userID!: number;
    public productID!: number;
    public quantity!: number;
    public addedDate!: Date;
}

Basket.init({
    basketID: {
        type: DataTypes.INTEGER,
        primaryKey: true,
        autoIncrement: true,
        field: 'BasketID'
    },
    userID: {
        type: DataTypes.INTEGER,
        allowNull: false,
        field: 'UserID'
    },
    productID: {
        type: DataTypes.INTEGER,
        allowNull: false,
        field: 'ProductID'
    },
    quantity: {
        type: DataTypes.INTEGER,
        allowNull: false,
        field: 'Quantity'
    },
    addedDate: {
        type: DataTypes.DATE,
        allowNull: true,
        field: 'AddedDate'
    }
}, {
    tableName: 'Basket',
    schema: 'data',
    sequelize,
    timestamps: false
});

Basket.belongsTo(UserModel, { foreignKey: 'userID' });

export default Basket;

/**
 * @swagger
 * components:
 *   schemas:
 *     Basket:
 *       type: object
 *       description: Basket item model representing a product in user's shopping cart
 *       required:
 *         - basketID
 *         - userID
 *         - productID
 *         - quantity
 *       properties:
 *         basketID:
 *           type: integer
 *           description: Unique basket item identifier (auto-increment primary key)
 *           example: 1
 *         userID:
 *           type: integer
 *           description: Foreign key reference to User model
 *           example: 5
 *         productID:
 *           type: integer
 *           description: Foreign key reference to Product model
 *           example: 10
 *         quantity:
 *           type: integer
 *           description: Number of items in basket (must be > 0)
 *           example: 2
 *         addedDate:
 *           type: string
 *           format: date-time
 *           description: Timestamp when item was added to basket
 *           example: 2025-12-08T10:30:00Z
 *     BasketResponse:
 *       type: object
 *       description: Basket item object returned in API responses
 *       properties:
 *         basketID:
 *           type: integer
 *           example: 1
 *         userID:
 *           type: integer
 *           example: 5
 *         productID:
 *           type: integer
 *           example: 10
 *         quantity:
 *           type: integer
 *           example: 2
 *         addedDate:
 *           type: string
 *           format: date-time
 *     BasketCreateInput:
 *       type: object
 *       description: Request body for adding item to basket
 *       required:
 *         - userID
 *         - productID
 *         - quantity
 *       properties:
 *         userID:
 *           type: integer
 *           description: ID of the user adding item to basket
 *           example: 5
 *         productID:
 *           type: integer
 *           description: ID of the product to add
 *           example: 10
 *         quantity:
 *           type: integer
 *           description: Quantity to add (must be > 0)
 *           example: 2
 *     BasketUpdateInput:
 *       type: object
 *       description: Request body for updating basket item quantity
 *       required:
 *         - quantity
 *       properties:
 *         quantity:
 *           type: integer
 *           description: New quantity (must be > 0, or 0 to remove item)
 *           example: 3
 */