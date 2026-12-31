import { Redis } from 'ioredis';
import { Client } from 'pg';
import { Queue } from 'bullmq';
import { Server } from 'socket.io';
import { createAdapter } from '@socket.io/redis-adapter';
import type { settings } from '../config/runtime.js';

export async function connect(config: ReturnType<typeof settings>) {
  const cleanup: Array<() => unknown> = [];
  async function close() {
    for (const release of cleanup.splice(0).reverse()) await release();
  }
  function redis() {
    const client = new Redis({
      ...config.redis,
      lazyConnect: true,
      connectTimeout: 5000,
      maxRetriesPerRequest: 1,
      retryStrategy: (attempt) => Math.min(attempt * 200, 2000),
    });
    client.on('error', () => console.error('Redis unavailable'));
    cleanup.push(() => client.disconnect());
    return client;
  }
  try {
    if (config.database) {
      const db = new Client({
        ...config.database,
        connectionTimeoutMillis: 5000,
        query_timeout: 5000,
      });
      cleanup.push(() => db.end());
      await db.connect();
      await db.query('SELECT 1');
      await db.end();
      cleanup.pop();
    }
    const primary = redis();
    await primary.connect();
    await primary.ping();
    if (config.role === 'worker') {
      const queue = new Queue('foundation', { connection: primary });
      queue.on('error', () => console.error('Queue unavailable'));
      cleanup.push(() => queue.close());
      await queue.waitUntilReady();
    }
    if (config.role === 'realtime') {
      const subscriber = redis();
      await subscriber.connect();
      const io = new Server({ allowRequest: (_, done) => done(null, false) });
      io.adapter(createAdapter(primary, subscriber));
      cleanup.push(() => io.close());
    }
    return { onApplicationShutdown: close };
  } catch {
    await close();
    throw new Error('Runtime dependency unavailable');
  }
}
