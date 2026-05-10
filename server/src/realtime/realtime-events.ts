type RealtimeServer = {
  to(room: string): {
    emit(event: string, payload: unknown): void;
  };
};

let realtimeServer: RealtimeServer | null = null;

export function setRealtimeServer(server: RealtimeServer) {
  realtimeServer = server;
}

export const realtimePublisher = {
  emitToUser(userId: string, event: string, payload: unknown) {
    realtimeServer?.to(`user:${userId}`).emit(event, payload);
  },
  emitToMechanic(mechanicId: string, event: string, payload: unknown) {
    realtimeServer?.to(`mechanic:${mechanicId}`).emit(event, payload);
  },
  emitToRequest(requestId: string, event: string, payload: unknown) {
    realtimeServer?.to(`request:${requestId}`).emit(event, payload);
  }
};
