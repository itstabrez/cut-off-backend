import dotenv from 'dotenv'
import {app} from "../app.js"
import http from 'http';
import { Server as SocketServer } from 'socket.io';
import connectDB from './db/index.js';

const server = http.createServer(app);
dotenv.config({
    path: './.env'
})

// Socket.IO setup
const io = new SocketServer(server, {
  cors: { origin: '*', methods: ['GET', 'POST'] }
});

// Make io available in routes/controllers
app.set('io', io);

// Socket connection
io.on('connection', (socket) => {
  console.log('Client connected:', socket.id);

  socket.on('joinMatch', (matchId) => {
    socket.join(`match-${matchId}`);
    console.log(`${socket.id} joined match-${matchId}`);
  });

  socket.on('leaveMatch', (matchId) => {
    socket.leave(`match-${matchId}`);
  });

  socket.on('disconnect', () => {
    console.log('Client disconnected:', socket.id);
  });
});

app.set('io', io);

const PORT = process.env.PORT || 3000;
connectDB().then(() => {
    server.listen(PORT, () => {
        console.log(`App is listening on ${PORT}`);
    })
}).catch((error) => {
    console.log('Mongo Db Connection Failed', error);
})