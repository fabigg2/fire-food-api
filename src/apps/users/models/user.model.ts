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

/**
 * @swagger
 * components:
 *   schemas:
 *     User:
 *       type: object
 *       description: User account model for FireFood API
 *       required:
 *         - UserID
 *         - email
 *         - firstName
 *         - lastName
 *         - phoneNumber
 *       properties:
 *         UserID:
 *           type: integer
 *           description: Unique user identifier (auto-increment primary key)
 *           example: 1
 *         email:
 *           type: string
 *           format: email
 *           description: Unique email address (stored in lowercase, serves as login credential)
 *           example: john.doe@example.com
 *         password:
 *           type: string
 *           description: Hashed password (bcryptjs with 10 salt rounds). Never included in API responses.
 *           example: $2a$10$...hashed_password_value...
 *         firstName:
 *           type: string
 *           description: User's first name (stored in lowercase)
 *           example: john
 *         lastName:
 *           type: string
 *           description: User's last name (stored in lowercase)
 *           example: doe
 *         phoneNumber:
 *           type: string
 *           description: User's contact phone number (minimum 10 characters)
 *           example: "1234567890"
 *         createdDate:
 *           type: string
 *           format: date-time
 *           description: Account creation timestamp (automatically set on user creation)
 *           example: 2025-12-07T10:30:00Z
 *         lastLogin:
 *           type: string
 *           format: date-time
 *           nullable: true
 *           description: Timestamp of user's last successful login (null if never logged in)
 *           example: 2025-12-07T15:45:00Z
 *         isActive:
 *           type: boolean
 *           description: Account activation status (default true, set to false to deactivate)
 *           example: true
 *         isVerified:
 *           type: boolean
 *           description: Email verification status (default false, set to true after email verification)
 *           example: false
 *     UserResponse:
 *       type: object
 *       description: User object returned in API responses (excludes password)
 *       properties:
 *         UserID:
 *           type: integer
 *           example: 1
 *         email:
 *           type: string
 *           example: john.doe@example.com
 *         firstName:
 *           type: string
 *           example: john
 *         lastName:
 *           type: string
 *           example: doe
 *         phoneNumber:
 *           type: string
 *           example: "1234567890"
 *         createdDate:
 *           type: string
 *           format: date-time
 *         lastLogin:
 *           type: string
 *           format: date-time
 *           nullable: true
 *         isActive:
 *           type: boolean
 *         isVerified:
 *           type: boolean
 *     UserCreateInput:
 *       type: object
 *       description: Request body for creating a new user
 *       required:
 *         - email
 *         - firstName
 *         - lastName
 *         - phoneNumber
 *         - password
 *       properties:
 *         email:
 *           type: string
 *           format: email
 *           example: john.doe@example.com
 *         firstName:
 *           type: string
 *           example: john
 *         lastName:
 *           type: string
 *           example: doe
 *         phoneNumber:
 *           type: string
 *           example: "1234567890"
 *         password:
 *           type: string
 *           description: Minimum 6 characters (will be hashed before storage)
 *           example: password123
 */