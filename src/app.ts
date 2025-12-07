import dotenv from 'dotenv';
dotenv.config();
import Server from './server';

const PORT = process.env.APP_PORT || 3000;
const server = new Server();
server.start(Number(PORT));