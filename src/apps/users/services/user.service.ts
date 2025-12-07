import UserModel from "../models/user.model";


class UserService {

    // Fetch all users
    async getAllUsers() {
        return await UserModel.findAll();
    }

    async getUserByEmail(email: string) {
        return await UserModel.findOne({ where: { email } });
    }

    async createUser(userData: any) {
        return await UserModel.create(userData);
    }
}

export default new UserService();