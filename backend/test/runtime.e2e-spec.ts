import { settings } from '../src/common/config/runtime.js';
import { FoundationModule } from '../src/modules/foundation/index.js';
import { vi } from 'vitest';

const env = {
  PGHOST: 'postgres',
  APP_DB_PASSWORD: 'dummy-db',
  REDIS_HOST: 'redis',
  REDIS_PASSWORD: 'dummy-cache',
};
afterEach(() => vi.unstubAllEnvs());
it.each(['api', 'worker', 'realtime'] as const)(
  'rejects missing Redis credentials before %s startup',
  (role) => {
    vi.stubEnv('REDIS_HOST', 'redis');
    vi.stubEnv('REDIS_PASSWORD', ' ');
    expect(() => FoundationModule.runtime(role)).toThrow(
      /^Missing REDIS_PASSWORD$/,
    );
  },
);
it.each(['api', 'worker'] as const)(
  'rejects missing database credentials for %s',
  (role) => {
    expect(() => settings(role, { ...env, APP_DB_PASSWORD: '' })).toThrow(
      /^Missing APP_DB_PASSWORD$/,
    );
  },
);
it('does not supply database access to realtime', () => {
  expect(settings('realtime', env).database).toBeUndefined();
});
