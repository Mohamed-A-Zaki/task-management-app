import { existsSync } from 'node:fs';
import { relative, resolve } from 'node:path';
import { spawnSync } from 'node:child_process';

const [, , mode, ...values] = process.argv;
function covered(value) {
  if (!value.trim()) return false;
  if (mode === 'feature') return value === 'FEAT-063';
  const normalized = value.replaceAll('\\', '/');
  const developmentPaths = [
    'compose.yaml',
    '.env.example',
    'backend/Dockerfile.dev',
    'frontend/Dockerfile.dev',
    'frontend/vite.config.ts',
    'frontend/scripts',
    'frontend/scripts/development.js',
    'frontend/scripts/select.js',
    'backend/scripts/select.js',
    '.github/workflows/frontend.yml',
    'frontend/README.md',
  ];
  if (developmentPaths.includes(normalized.replace(/\/$/, '')))
    return existsSync(resolve('..', normalized));
  const path = resolve(
    /^(backend(?:\/|$)|\.github\/|deploy\/postgres\/|\.env\.example$|compose(?:\.prod)?\.yaml$)/.test(
      normalized,
    )
      ? '..'
      : '.',
    normalized,
  );
  const file = relative('.', path).replaceAll('\\', '/');
  return (
    existsSync(path) &&
    (file === '' ||
      /^(src|test)(\/|$)/.test(file) ||
      [
        '../compose.prod.yaml',
        '../compose.yaml',
        '../deploy/postgres',
        '../deploy/postgres/01-runtime.sql',
        '../.env.example',
        '../.github/workflows',
        '../.github/workflows/backend.yml',
        'Dockerfile',
        'package.json',
        'package-lock.json',
        'scripts/select.js',
        'nest-cli.json',
        'tsconfig.json',
        'tsconfig.build.json',
        'eslint.config.js',
        'vitest.config.ts',
        'vitest.config.e2e.ts',
      ].includes(file))
  );
}

if (!values.length || !values.every(covered)) {
  console.error(
    'Expected a nonempty selection covered by the foundation tests.',
  );
  process.exit(1);
}

// Both suites exercise the same API foundation at different boundaries.
for (const script of ['test', 'test:e2e']) {
  const result = spawnSync(
    process.execPath,
    [process.env.npm_execpath, 'run', script],
    { stdio: 'inherit' },
  );
  if (result.status !== 0) process.exit(result.status ?? 1);
}
