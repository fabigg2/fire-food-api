import express from 'express';
import userRouter from '../apps/users/routes';


const router = express();
router.use('/users', userRouter);

export default router;

