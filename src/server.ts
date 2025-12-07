import express, { Application } from 'express';
import cors from 'cors';
import router from './router';
import setupSwagger from './config/docs/swagger';

class Server {
    private app: Application;


    constructor() {
        this.app = express();
        this.setupMiddleware();
        this.setupRoutes();

    }

    public start(port: number): void {
        this.app.listen(port, () => {
            console.log(`Server is running on port ${port}`);

        });
    }

    private setupMiddleware(): void {
        this.app.use(express.json());
        this.app.use(express.urlencoded({ extended: true }));
        this.app.use(cors());
    }

    private setupRoutes(): void {
        router(this.app);
        setupSwagger(this.app);
    }
}

export default Server;