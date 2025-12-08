import { DataTypes, Model, Optional } from "sequelize";
import sequelize from "../../../config/db";

type CategoryAttributes = {
    categoryID: number;
    categoryName: string;
    description: string;
    createdDate: Date;
    lastUpdated: Date;
}

export type CategoryCreationAttributes = Optional<CategoryAttributes, 'categoryID' | 'createdDate' | 'lastUpdated'>;

class Category extends Model<CategoryAttributes, CategoryCreationAttributes> implements CategoryAttributes {
    public categoryID!: number;
    public categoryName!: string;
    public description!: string;
    public createdDate!: Date;
    public lastUpdated!: Date;
}


const CategoryModel = sequelize.define<Category>('Category', {
    categoryID: {
        type: DataTypes.INTEGER,
        primaryKey: true,
        autoIncrement: true,
        field: 'CategoryID'
    },
    categoryName: {
        type: DataTypes.STRING,
        allowNull: false,
        field: 'CategoryName'
    },
    description: {
        type: DataTypes.STRING,
        allowNull: false,
        field: 'Description'
    },
    createdDate: {
        type: DataTypes.DATE,
        allowNull: true,
        field: 'CreatedDate',
        // defaultValue: DataTypes.NOW
    },
    lastUpdated: {
        type: DataTypes.DATE,
        allowNull: true,
        field: 'LastUpdated',
        // defaultValue: DataTypes.NOW
    }
},
    {
        tableName: 'Categories',
        schema: 'data',
        timestamps: false
    });

export default CategoryModel;


// please check following code indentation is correct for swagger

/**
 * @swagger
 * components:
 *   schemas:
 *     Category:
 *       type: object
 *       description: Product category model for FireFood API
 *       required:
 *         - CategoryID
 *         - CategoryName
 *         - Description
 *       properties:
 *         CategoryID:
 *           type: integer
 *           description: Unique category identifier (auto-increment primary key)
 *           example: 1
 *         CategoryName:
 *           type: string
 *           description: Name of the product category
 *           example: Beverages
 *         Description:
 *           type: string
 *           description: Description of the product category
 *           example: A variety of refreshing beverages
 *         CreatedDate:
 *           type: string
 *           format: date-time
 *         LastUpdated:
 *           type: string
 *           format: date-time
 *     CategoryResponse:
 *       type: object
 *       description: Category response object returned by APIs
 *       properties:
 *         CategoryID:
 *           type: integer
 *           example: 1
 *         CategoryName:
 *           type: string
 *           example: Beverages
 *         Description:
 *           type: string
 *           example: A variety of refreshing beverages
 *         CreatedDate:
 *           type: string
 *           format: date-time
 *         LastUpdated:
 *           type: string
 *           format: date-time
 *     CategoryCreateInput:
 *       type: object
 *       description: Request body for creating a new category
 *       required:
 *         - categoryName
 *       properties:
 *         categoryName:
 *           type: string
 *           example: snacks
 *         description:
 *           type: string
 *           example: Tasty snack items
 */