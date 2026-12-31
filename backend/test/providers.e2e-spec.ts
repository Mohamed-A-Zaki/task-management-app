import { vi } from 'vitest';
import { NestFactory } from '@nestjs/core';
import { FoundationModule } from '../src/modules/foundation/index.js';

const calls = vi.hoisted(() => ({
  query: vi.fn(),
  queue: vi.fn(),
  socket: vi.fn(),
  adapter: vi.fn(),
}));
vi.mock('pg', () => ({
  Client: class {
    connect() {}
    query = calls.query;
    end() {}
  },
}));
vi.mock('ioredis', () => ({
  Redis: class {
    on() {}
    connect() {}
    ping() {}
    disconnect() {}
  },
}));
vi.mock('bullmq', () => ({
  Queue: class {
    constructor() {
      calls.queue();
    }
    on() {}
    waitUntilReady() {}
    close() {}
  },
}));
vi.mock('socket.io', () => ({
  Server: class {
    constructor() {
      calls.socket();
    }
    adapter() {}
    close() {}
  },
}));
vi.mock('@socket.io/redis-adapter', () => ({ createAdapter: calls.adapter }));

afterEach(() => {
  vi.unstubAllEnvs();
  vi.clearAllMocks();
});
it.each(['api', 'worker', 'realtime'] as const)(
  'initializes only providers for %s',
  async (role) => {
    for (const key of [
      'PGHOST',
      'APP_DB_PASSWORD',
      'REDIS_HOST',
      'REDIS_PASSWORD',
    ])
      vi.stubEnv(key, 'fixture');
    const context = await NestFactory.createApplicationContext(
      FoundationModule.runtime(role),
      { logger: false, abortOnError: false },
    );
    try {
      expect(calls.queue).toHaveBeenCalledTimes(role === 'worker' ? 1 : 0);
      expect(calls.socket).toHaveBeenCalledTimes(role === 'realtime' ? 1 : 0);
      expect(calls.adapter).toHaveBeenCalledTimes(role === 'realtime' ? 1 : 0);
      expect(calls.query.mock.calls).toEqual(
        role === 'realtime' ? [] : [['SELECT 1']],
      );
    } finally {
      await context.close();
    }
  },
);
