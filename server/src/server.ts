import { createServer } from 'node:http';

import { createApp } from './app.js';
import { connectDatabase } from './config/database.js';
import { env } from './config/env.js';
import { createRealtimeServer } from './realtime/socket.js';

async function bootstrap() {
  await connectDatabase();

  const app = createApp();
  const httpServer = createServer(app);

  createRealtimeServer(httpServer);

  httpServer.listen(env.PORT, () => {
    console.log(`Sarthi API listening on port ${env.PORT}`);
  });
}

bootstrap().catch((error) => {
  console.error('Failed to start Sarthi API', error);
  process.exit(1);
});

