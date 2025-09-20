import express from 'express';
import http from 'http';
import { Server } from 'socket.io';
import cors from 'cors';

const app = express();
const server = http.createServer(app);

app.use(cors());

const io = new Server(server, {
  cors: {
    origin: '*',
    methods: ['GET', 'POST'],
  }
});

let trafficData = [
  { route: 'Route A', status: 'Green' },
  { route: 'Route B', status: 'Red' },
  { route: 'Route C', status: 'Yellow' }
];

io.on('connection', (socket) => {
  console.log('Client connected:', socket.id);

  setInterval(() => {
    trafficData = trafficData.map(item => ({
      ...item,
      status: ['Green', 'Yellow', 'Red'][Math.floor(Math.random() * 3)]
    }));

    socket.emit('trafficUpdate', trafficData);
  }, 5000);

  socket.on('disconnect', () => {
    console.log('Client disconnected:', socket.id);
  });
});

const PORT = 5000;
server.listen(PORT, () => {
  console.log(`Server is running on http://localhost:${PORT}`);
});
