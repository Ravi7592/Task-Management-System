import { createApp } from './app';
import { env } from './config/env';
import { verifyDatabaseConnection } from './config/database';

async function start() {
  try {
    await verifyDatabaseConnection();
    console.log('Database connection established');

    const app = createApp();
    app.listen(env.port, () => {
      console.log(`Server running on port ${env.port}`);
    });
  } catch (err) {
    console.error('Failed to start server:', err);
    process.exit(1);
  }
}

start();