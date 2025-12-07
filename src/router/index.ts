
import { Application } from 'express';
import userRouter from '../apps/users/routes';




export default function router(app: Application) {
    
    app.get('/', (req, res) => {
        res.send('Welcome to FireFood API');
    });


    app.use('/users', userRouter);
    
}

