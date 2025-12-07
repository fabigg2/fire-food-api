// validate if an email is already in use
import { Request, Response, NextFunction } from "express";
import userService from "../services/user.service";
import { errorResponse } from "../../../utils/server.reponse";

export const checkEmailInUse = async (req: Request, res: Response, next: NextFunction) => {
    const { email } = req.body;
    const existingUser = await userService.getUserByEmail(email);
    if (existingUser) {
        return errorResponse(res, {}, 400, 'Email is already in use');
    }
    next();
};