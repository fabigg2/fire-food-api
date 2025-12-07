import { Request, Response } from "express";
import userService from "../services/user.service";
import { errorResponse, successfulResponse } from "../../../utils/server.reponse";

class UserController {

    // Get all users
    async getAllUsers(req: Request, res: Response) {
        try {
            const users = await userService.getAllUsers();  
            successfulResponse(res, users);
        } catch (error) {
            errorResponse(res);
        }
    }

    // Create new user
    async createUser(req: Request, res: Response) {
        try {
            const userData = req.body;
            const newUser = await userService.createUser(userData);
            // Remove password from response
            newUser.password = '*******************';
            successfulResponse(res, newUser, 201, 'User created successfully');
            
        } catch (error) {
            errorResponse(res);
            console.log(error);
            
        }
    }
}

export default new UserController();