import { Request, Response } from "express";
import userService from "../services/user.service";

class UserController {

    // Get all users
    async getAllUsers(req: Request, res: Response) {
        try {
            const users = await userService.getAllUsers();  
            res.status(200).json(users);
        } catch (error) {
            res.status(500).json({ message: 'Error fetching users', error });
        }
    }
}

export default new UserController();