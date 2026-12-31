import { apiPort } from './bootstrap.js';

describe('API configuration', () => {
  it('accepts the default and valid boundaries', () => {
    expect(apiPort()).toBe(3000);
    expect(apiPort('1')).toBe(1);
    expect(apiPort('65535')).toBe(65535);
  });
  it.each(['', '0', '-1', '65536', '3.5', '1e3', 'secret'])(
    'rejects invalid port %s without logging it',
    (value) => {
      expect(() => apiPort(value)).toThrow(
        /^PORT must be an integer between 1 and 65535$/,
      );
    },
  );
});
