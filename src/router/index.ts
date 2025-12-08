
import { Application } from 'express';
import userRouter from '../apps/users/routes';
import productRouts from '../apps/products/routes';
import authRouter from '../auth/routes';
import orderRoutes from '../apps/orders/routes';




export default function router(app: Application) {
    
    app.get('/', (req, res) => {
        res.send('Welcome to FireFood API');
    });

    // Register product routes
    registerRoutes(app, productRouts);


    // Register order routes
    registerRoutes(app, orderRoutes);

    app.use('/users', userRouter);
    app.use('/auth', authRouter);
    
}

// Method to register routes

function registerRoutes(app: Application, routes: { path: string; router: any }[]) {
    routes.forEach(route => {
        app.use(route.path, route.router);
    }); 
}

