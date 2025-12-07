import { DataTypes, Model } from "sequelize";
import sequelize from "../../../config/db";
import { hashPassword } from "../../../utils/password.hash";


type UserAttributes = {
    UserID: number;
    email: string;
    password: string;
    firstName: string;
    lastName: string;
    phoneNumber: string;
    createdDate: Date;
    lastLogin: Date | null;
    isActive: boolean;
    isVerified: boolean;
}

type UserCreationAttributes = Omit<UserAttributes, 'UserID' | 'createdDate' | 'lastLogin' | 'isActive'>;

class User extends Model<UserAttributes, UserCreationAttributes> implements UserAttributes {
    public UserID!: number;
    public email!: string;
    public password!: string;
    public firstName!: string;
    public lastName!: string;
    public phoneNumber!: string;
    public createdDate!: Date;
    public lastLogin!: Date | null;
    public isActive!: boolean;
    public isVerified!: boolean;
}




const UserModel = sequelize.define<User>('User', {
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
        field: 'CreatedDate',
    },
    lastLogin: {
        type: DataTypes.DATE,
        allowNull: true,
        field: 'LastLogin'
    },
    isActive: {
        type: DataTypes.BOOLEAN,
        allowNull: false,
        field: 'IsActive',
        defaultValue: true
    },
    isVerified: {
        type: DataTypes.BOOLEAN,
        allowNull: false,
        defaultValue: false,
        field: 'IsVerified'
    }
},
    {
        tableName: 'Users',
        schema: 'data',
        timestamps: false
    });

UserModel.beforeCreate(async (user: any) => {
    user.password = await hashPassword(user.password);
});



export default UserModel;