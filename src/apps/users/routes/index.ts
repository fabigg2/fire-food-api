import { Router} from "express";
import userCotrollers from "../controllers/user.cotrollers";

const userRouter = Router();

// Define user-related routes here
userRouter.get('/all', userCotrollers.getAllUsers);

export default userRouter;