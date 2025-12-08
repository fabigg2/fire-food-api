import { DataTypes, Model } from "sequelize";
import { Optional } from "sequelize/types";
import sequelize from "../../../config/db";
import CategoryModel from "./category.model";

type ProductAttributes = {
    productID: number;
    productName: string;
    SKU: string;
    CategoryID: number;
    UnitPrice: number;
    CostPrice: number;
    CurrentStock: number;
    ReorderLevel: number;
    IsActive: boolean;
    CreatedDate: Date;
    LastUpdated: Date;
}

export type ProductCreationAttributes = Optional<ProductAttributes, 'productID' | 'IsActive' | 'CreatedDate' | 'LastUpdated'>;

class Product extends Model<ProductAttributes, ProductCreationAttributes> implements ProductAttributes {
    public productID!: number;
    public productName!: string;
    public SKU!: string;
    public CategoryID!: number;
    public UnitPrice!: number;
    public CostPrice!: number;
    public CurrentStock!: number;
    public ReorderLevel!: number;
    public IsActive!: boolean;
    public CreatedDate!: Date;
    public LastUpdated!: Date;
}

const ProductModel = sequelize.define<Product>('Product', {
    productID: {
        type: DataTypes.INTEGER,
        primaryKey: true,
        autoIncrement: true,
        field: 'ProductID'
    },
    productName: {
        type: DataTypes.STRING,
        allowNull: false,
        field: 'ProductName'
    },
    SKU: {
        type: DataTypes.STRING,
        allowNull: false,
        field: 'SKU'
    },
    CategoryID: {
        type: DataTypes.INTEGER,
        allowNull: false,
        field: 'CategoryID'
    },
    UnitPrice: {
        type: DataTypes.DECIMAL(10, 2),
        allowNull: false,
        field: 'UnitPrice'
    },
    CostPrice: {
        type: DataTypes.DECIMAL(10, 2),
        allowNull: true,
        field: 'CostPrice'
    },
    CurrentStock: {
        type: DataTypes.INTEGER,
        allowNull: false,
        field: 'CurrentStock'
    },
    ReorderLevel: {
        type: DataTypes.INTEGER,
        allowNull: true,
        field: 'ReorderLevel'
    },
    IsActive: {
        type: DataTypes.BOOLEAN,
        allowNull: false,
        field: 'IsActive',
        defaultValue: true

    },
    CreatedDate: {
        type: DataTypes.DATE,
        allowNull: true,
        field: 'CreatedDate'
    },
    LastUpdated: {
        type: DataTypes.DATE,
        allowNull: true,
        field: 'LastUpdated'
    }
},
    {
        tableName: 'Products',
        schema: 'data',
        timestamps: false
    });

ProductModel.belongsTo(CategoryModel, { foreignKey: 'CategoryID' });

export default ProductModel;

/**
 * @swagger
 * components:
 *   schemas:
 *     Product:
 *       type: object
 *       description: Product model for FireFood API with pricing and inventory tracking
 *       required:
 *         - ProductID
 *         - productName
 *         - SKU
 *         - CategoryID
 *         - UnitPrice
 *         - CurrentStock
 *       properties:
 *         ProductID:
 *           type: integer
 *           description: Unique product identifier (auto-increment primary key)
 *           example: 1
 *         productName:
 *           type: string
 *           description: Name of the product
 *           example: Margherita Pizza
 *         SKU:
 *           type: string
 *           description: Stock Keeping Unit - unique product code
 *           example: PIZZA-MARG-001
 *         CategoryID:
 *           type: integer
 *           description: Foreign key reference to Category model
 *           example: 1
 *         UnitPrice:
 *           type: number
 *           format: decimal
 *           description: Selling price per unit (2 decimal places)
 *           example: 12.99
 *         CostPrice:
 *           type: number
 *           format: decimal
 *           nullable: true
 *           description: Cost price per unit (2 decimal places, optional)
 *           example: 5.50
 *         CurrentStock:
 *           type: integer
 *           description: Current quantity available in inventory
 *           example: 50
 *         ReorderLevel:
 *           type: integer
 *           nullable: true
 *           description: Minimum stock level before reorder is needed (optional)
 *           example: 10
 *         IsActive:
 *           type: boolean
 *           description: Product availability status (default true)
 *           example: true
 *         CreatedDate:
 *           type: string
 *           format: date-time
 *           nullable: true
 *           description: Product creation timestamp
 *           example: 2025-12-07T10:30:00Z
 *         LastUpdated:
 *           type: string
 *           format: date-time
 *           nullable: true
 *           description: Last modification timestamp
 *           example: 2025-12-07T15:45:00Z
 *     ProductResponse:
 *       type: object
 *       description: Product object returned in API responses
 *       properties:
 *         ProductID:
 *           type: integer
 *           example: 1
 *         productName:
 *           type: string
 *           example: Margherita Pizza
 *         SKU:
 *           type: string
 *           example: PIZZA-MARG-001
 *         CategoryID:
 *           type: integer
 *           example: 1
 *         UnitPrice:
 *           type: number
 *           example: 12.99
 *         CostPrice:
 *           type: number
 *           example: 5.50
 *         CurrentStock:
 *           type: integer
 *           example: 50
 *         ReorderLevel:
 *           type: integer
 *           example: 10
 *         IsActive:
 *           type: boolean
 *           example: true
 *         CreatedDate:
 *           type: string
 *           format: date-time
 *         LastUpdated:
 *           type: string
 *           format: date-time
 *     ProductCreateInput:
 *       type: object
 *       description: Request body for creating a new product
 *       required:
 *         - productName
 *         - SKU
 *         - CategoryID
 *         - UnitPrice
 *         - CurrentStock
 *       properties:
 *         productName:
 *           type: string
 *           example: Margherita Pizza
 *         SKU:
 *           type: string
 *           example: PIZZA-MARG-001
 *         CategoryID:
 *           type: integer
 *           example: 1
 *         UnitPrice:
 *           type: number
 *           example: 12.99
 *         CostPrice:
 *           type: number
 *           example: 5.50
 *         CurrentStock:
 *           type: integer
 *           example: 50
 *         ReorderLevel:
 *           type: integer
 *           example: 10
 *     ProductUpdateInput:
 *       type: object
 *       description: Request body for updating a product
 *       properties:
 *         productName:
 *           type: string
 *           example: Margherita Pizza
 *         SKU:
 *           type: string
 *           example: PIZZA-MARG-001
 *         UnitPrice:
 *           type: number
 *           example: 12.99
 *         CostPrice:
 *           type: number
 *           example: 5.50
 *         CurrentStock:
 *           type: integer
 *           example: 50
 *         ReorderLevel:
 *           type: integer
 *           example: 10
 *         IsActive:
 *           type: boolean
 *           example: true
 */