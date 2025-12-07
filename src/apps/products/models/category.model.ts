import { DataTypes, Model, Optional } from "sequelize";
import sequelize from "../../../config/db";

type CategoryAttributes = {
    categoryID: number;
    categoryName: string;
    description: string;
    createdAt: Date;
    updatedAt: Date;
}

type CategoryCreationAttributes = Optional<CategoryAttributes, 'categoryID' | 'createdAt' | 'updatedAt'>;

class Category extends Model<CategoryAttributes, CategoryCreationAttributes> implements CategoryAttributes {
    public categoryID!: number;
    public categoryName!: string;
    public description!: string;
    public createdAt!: Date;
    public updatedAt!: Date;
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
    createdAt: {
        type: DataTypes.DATE,
        allowNull: false,
        field: 'CreatedAt'
    },
    updatedAt: {
        type: DataTypes.DATE,
        allowNull: false,
        field: 'UpdatedAt'
    }
},
    {
        tableName: 'Categories',
        schema: 'data',
        timestamps: false
    });

export default CategoryModel;


// Swagger documentation for Category model make base on the model definition and  make sure the indentation is correct