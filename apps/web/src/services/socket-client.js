import { io } from 'socket.io-client';

export function createSocketClient(token) {
  return io(import.meta.env.VITE_SOCKET_URL, {
    auth: { token },
    transports: ['websocket']
  });
}

