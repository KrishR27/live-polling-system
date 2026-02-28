import express from 'express';
import cors from 'cors';
import http from 'http';
import { Server } from 'socket.io';
import { setupPollSockets } from './sockets/PollSocketHandler';
import dotenv from 'dotenv';

dotenv.config();

const app = express();
const clientUrl = process.env.CLIENT_URL || "http://localhost:5174";

app.use(cors({
  origin: clientUrl,
  credentials: true
}));

const server = http.createServer(app);

// Initialize Socket.io with the correct CORS origin
const io = new Server(server, {
  cors: {
    origin: clientUrl,
    methods: ["GET", "POST"],
    credentials: true
  }
});

setupPollSockets(io);

export { app, server };