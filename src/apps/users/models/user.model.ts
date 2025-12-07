import { DataTypes } from "sequelize";
import sequelize from "../../../config/db";


// [UserID]
//       ,[Email]
//       ,[PasswordHash]
//       ,[FirstName]
//       ,[LastName]
//       ,[PhoneNumber]
//       ,[CreatedDate]
//       ,[LastLogin]
//       ,[IsActive]

const UserModel = sequelize.define('User', {
    UserID: {
        type: DataTypes.INTEGER,
        primaryKey: true,
        autoIncrement: true,
        field: 'UserID'
    },
    email: {
        type: DataTypes.STRING,
        allowNull: false,
        unique: true,
        field: 'Email'
    },
    password: {
        type: DataTypes.STRING,
        allowNull: false,
        field: 'PasswordHash'
    },
    firstName: {
        type: DataTypes.STRING,
        allowNull: false,
        field: 'FirstName'
    },
    lastName: {
        type: DataTypes.STRING,
        allowNull: false,
        field: 'LastName'
    },
    phoneNumber: {
        type: DataTypes.STRING,
        allowNull: false,
        field: 'PhoneNumber'
    },
    createdDate: {
        type: DataTypes.DATE,
        allowNull: false,
        field: 'CreatedDate'
    },
    lastLogin: {
        type: DataTypes.DATE,
        allowNull: true,
        field: 'LastLogin'
    },
    isActive: {
        type: DataTypes.BOOLEAN,
        allowNull: false,
        field: 'IsActive'
    }
},
{
    tableName: 'Users',
    schema: 'data',
    timestamps: false
});



export default UserModel;