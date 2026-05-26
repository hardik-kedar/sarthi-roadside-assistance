import { io } from "socket.io-client";

const SOCKET_URL = import.meta.env.VITE_SOCKET_URL || "http://localhost:5000";

let socket = null;

export function createSocketClient({ token, userId, mechanicId } = {}) {
  socket = io(SOCKET_URL, {
    auth: { token },
    transports: ["websocket"],
    autoConnect: false,
  });

  socket.on("connect", () => {
    if (userId) socket.emit("user:join", userId);
    if (mechanicId) socket.emit("mechanic:join", mechanicId);
  });

  return socket;
}

export function getSocketClient() {
  return socket;
}

export function connectSocket() {
  if (socket && !socket.connected) socket.connect();
}

export function disconnectSocket() {
  if (socket?.connected) socket.disconnect();
}

export function joinRequestRoom(requestId) {
  socket?.emit("request:join", requestId);
}

export const socketEvents = {
  REQUEST_ALERT: "request:alert",
  REQUEST_ACCEPTED: "request:accepted",
  REQUEST_REJECTED: "request:rejected",
  REQUEST_STATUS_UPDATED: "request:status_updated",
  REQUEST_ETA_UPDATED: "request:eta_updated",
};
