import { DockerComposeEnvironment, Wait } from 'testcontainers';
import { randomUUID } from 'node:crypto';
import { resolve } from 'node:path';
import assert from 'node:assert/strict';

const env = await new DockerComposeEnvironment(
  resolve('..'),
  'compose.prod.yaml',
)
  .withEnvironment({
    POSTGRES_PASSWORD: randomUUID(),
    APP_DB_PASSWORD: randomUUID(),
    REDIS_PASSWORD: randomUUID(),
  })
  .withDefaultWaitStrategy(Wait.forHealthCheck())
  .withStartupTimeout(90000)
  .withAutoCleanup(false)
  .up(['postgres', 'redis']);
try {
  const db = env.getContainer('postgres-1');
  const cache = env.getContainer('redis-1');
  const query = await db.exec([
    'sh',
    '-ec',
    'PGPASSWORD="$APP_DB_PASSWORD" psql -h 127.0.0.1 -U app -d tasks -Atc "SELECT 1"',
  ]);
  assert.equal(query.exitCode, 0);
  assert.equal(query.output.trim(), '1');
  const denied = await db.exec([
    'sh',
    '-ec',
    'PGPASSWORD="$APP_DB_PASSWORD" psql -h 127.0.0.1 -U app -d tasks -c "CREATE TABLE forbidden(id int)"',
  ]);
  assert.match(denied.output, /permission denied/);
  for (const [key, value] of [
    ['appendonly', 'yes'],
    ['maxmemory-policy', 'noeviction'],
  ] as const) {
    const result = await cache.exec([
      'redis-cli',
      '--raw',
      'CONFIG',
      'GET',
      key,
    ]);
    assert.equal(result.output.trim().split('\n').at(-1), value);
  }
  console.log('Restricted PostgreSQL login and Redis persistence verified');
} finally {
  await env.down({ removeVolumes: true });
}
