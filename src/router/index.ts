
import { Application } from 'express';
import userRouter from '../apps/users/routes';
import productRouts from '../apps/products/routes';
import authRouter from '../auth/routes';




export default function router(app: Application) {
    
    app.get('/', (req, res) => {
        res.send('Welcome to FireFood API');
    });

    // Register product routes
    productRouts.forEach(route => {
        app.use(route.path, route.router);
    });


    app.use('/users', userRouter);
    app.use('/auth', authRouter);
    
}

