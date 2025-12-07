import express, { Application } from 'express';
import sequelize from './config/db';

class Server {
    private app: Application;


    constructor() {
        this.app = express();
        this.setupRoutes();

    }

    public start(port: number): void {
        this.app.listen(port, () => {
            console.log(`Server is running on port ${port}`);
            
        });
    }

    private setupRoutes(): void {
        this.app.get('/', (req, res) => {
            res.send('Hello World!');
        });

        this.app.use('/api', require('./router').default);
    }
}

export default Server;