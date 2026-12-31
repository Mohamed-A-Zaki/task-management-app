export type Role = 'api' | 'worker' | 'realtime';
export function settings(role: Role, env: NodeJS.ProcessEnv = process.env) {
  function required(key: string) {
    const value = env[key];
    if (!value?.trim()) throw new Error('Missing ' + key);
    return value;
  }
  return {
    role,
    redis: {
      host: required('REDIS_HOST'),
      password: required('REDIS_PASSWORD'),
    },
    database:
      role === 'realtime'
        ? undefined
        : {
            host: required('PGHOST'),
            database: 'tasks',
            user: 'app',
            password: required('APP_DB_PASSWORD'),
          },
  };
}
