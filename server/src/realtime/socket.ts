import { Server } from 'socket.io';
import type { Server as HttpServer } from 'node:http';

import { env } from '../config/env.js';
import { setRealtimeServer } from './realtime-events.js';

export function createRealtimeServer(httpServer: HttpServer) {
  const io = new Server(httpServer, {
    cors: {
      origin: [env.CLIENT_WEB_URL, env.CLIENT_ADMIN_URL],
      credentials: true
    }
  });

  io.on('connection', (socket) => {
    socket.on('user:join', (userId: string) => {
      socket.join(`user:${userId}`);
    });

    socket.on('mechanic:join', (mechanicId: string) => {
      socket.join(`mechanic:${mechanicId}`);
    });

    socket.on('request:join', (requestId: string) => {
      socket.join(`request:${requestId}`);
    });
  });

  setRealtimeServer(io);

  return io;
}
