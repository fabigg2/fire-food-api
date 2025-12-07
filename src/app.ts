import dotenv from 'dotenv';
import Server from './server';
dotenv.config();

const PORT = process.env.APP_PORT || 3000;
const server = new Server();
server.start(Number(PORT));