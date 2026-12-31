import { execFileSync, spawnSync } from 'node:child_process';
import { randomUUID } from 'node:crypto';
import assert from 'node:assert/strict';

const project = 'stack-' + randomUUID();
const credentials = {
  POSTGRES_PASSWORD: randomUUID(),
  APP_DB_PASSWORD: randomUUID(),
  REDIS_PASSWORD: randomUUID(),
};
const env = { ...process.env, ...credentials, FRONTEND_PORT: '0' };
const file = process.argv[2] ?? 'compose.prod.yaml';
function compose(...args) {
  return execFileSync(
    'docker',
    ['compose', '-p', project, '-f', '../' + file, ...args],
    { env, encoding: 'utf8', stdio: ['ignore', 'pipe', 'inherit'] },
  ).trim();
}
function clean(output) {
  for (const marker of Object.values(credentials))
    assert.ok(!output.includes(marker), 'Secret exposed');
}
function start(...services) {
  compose('up', '--wait', '--wait-timeout', '90', ...services);
}
try {
  compose('build', 'api', 'worker', 'realtime', 'frontend');
  function rejectMissingPassword(key) {
    const result = spawnSync(
      'docker',
      [
        'compose',
        '-p',
        project,
        '-f',
        '../' + file,
        'run',
        '--rm',
        '--no-deps',
        '-e',
        key + '= ',
        'postgres',
      ],
      { env, encoding: 'utf8', timeout: 20000 },
    );
    clean(result.stdout + result.stderr);
    assert.equal(result.status, 1);
    assert.match(result.stderr, /Missing PostgreSQL credentials/);
  }
  rejectMissingPassword('APP_DB_PASSWORD');
  start('api');
  assert.deepEqual(
    compose('ps', '--services', '--status', 'running').split(/\r?\n/).sort(),
    ['api', 'postgres', 'redis'],
  );
  const bad = execFileSync(
    'docker',
    [
      'compose',
      '-p',
      project,
      '-f',
      '../' + file,
      'run',
      '--rm',
      '--no-deps',
      '-e',
      'APP_DB_PASSWORD=',
      'api',
      'sh',
      '-c',
      'node dist/entrypoints/api.js 2>&1; test $? -eq 1',
    ],
    { env, encoding: 'utf8', timeout: 30000 },
  );
  clean(bad);
  assert.match(bad, /startup failed/);
  start();
  for (const [name, port] of [
    ['postgres', '5432'],
    ['redis', '6379'],
  ]) {
    const id = compose('ps', '-q', name);
    const ports = JSON.parse(
      execFileSync(
        'docker',
        ['inspect', '--format', '{{json .HostConfig.PortBindings}}', id],
        { encoding: 'utf8' },
      ),
    );
    assert.equal(Object.keys(ports ?? {}).length, 0);
    const address = execFileSync(
      'docker',
      [
        'inspect',
        '--format',
        '{{range .NetworkSettings.Networks}}{{.IPAddress}}{{end}}',
        id,
      ],
      { encoding: 'utf8' },
    ).trim();
    assert.ok(address);
    compose(
      'exec',
      '-T',
      'frontend',
      'sh',
      '-ec',
      'command -v nc && ! nc -w 2 ' + address + ' ' + port + ' </dev/null',
    );
  }
  async function verify() {
    const base = 'http://' + compose('port', 'frontend', '8080');
    const html = await (await fetch(base)).text();
    const asset = html.match(/src="(\/assets\/[^"]+\.js)"/)?.[1];
    assert.ok(asset);
    const bundle = await fetch(base + asset);
    assert.ok(bundle.ok);
    clean(html + (await bundle.text()));
    compose(
      'exec',
      '-T',
      'frontend',
      'wget',
      '-q',
      '-O',
      '-',
      'http://127.0.0.1:8080/',
    );
    compose(
      'exec',
      '-T',
      'api',
      'node',
      '-e',
      "fetch('http://127.0.0.1:'+process.env.PORT).then(r=>process.exit(r.status===404?0:1))",
    );
    clean(compose('logs', '--no-color'));
  }
  await verify();
  compose('stop', 'worker', 'realtime', 'api', 'frontend');
  compose('stop', 'postgres');
  rejectMissingPassword('POSTGRES_PASSWORD');
  compose('start', 'postgres');
  compose('restart', 'redis');
  start();
  await verify();
  console.log(
    file + ' isolation, configuration, connectivity and restart passed',
  );
} finally {
  compose('down', '--volumes');
}
