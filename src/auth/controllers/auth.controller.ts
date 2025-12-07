import userService from "../../apps/users/services/user.service";
import e, { Request, Response } from "express";
import { generateToken } from "../../utils/jsonwebtoken";
import { errorResponse, successfulResponse } from "../../utils/server.reponse";
import { comparePassword } from "../../utils/password.hash";

class AuthController {

    /**
     * 
     * @param req 
     * @param res
     * @returns {Promise<void>}
     * This method handles user login by validating credentials and generating a JWT upon successful authentication.
     * The request body should contain 'email' and 'password' fields.
    */
    async login(req: Request, res: Response) {
        const { email, password } = req.body;
        const user = await userService.getUserByEmail(email);

        // Validate user existence
        if (!user)
            return errorResponse(res, { message: "User or password is incorrect" }, 404, "User or password not valid");
        
        
        // Validate password
        const isPasswordValid = await comparePassword(password, user.password);
        if (!isPasswordValid)
            return errorResponse(res, { message: "User or password is incorrect" }, 401, "User or password not valid");
        const token = generateToken({ _id: user.UserID }, { expiresIn: '60m' });

        // Successful login
        user.password = '*********************'
        successfulResponse(res, { token, user }, 200, "Login successful");

    }

    /**
     * @param req
     * @param res
     * @returns {Promise<void>}
     * This method generates a a new JWT token will be use for password reset when user forget their password.
     * The request body should contain 'email' field.
     * TODO: Implement email sending functionality to send the reset token to the user's email.
     */


    // async forgotPassword(req: Request, res: Response) {

    //     const { email } = req.body;
    //     const user = await userService.getUserByEmail(email);
    // }
}

export default new AuthController();
