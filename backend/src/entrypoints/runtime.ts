import { writeFileSync } from 'node:fs';
import { NestFactory } from '@nestjs/core';
import { FoundationModule } from '../modules/foundation/index.js';
import { apiPort, startApi } from '../bootstrap.js';
import type { Role } from '../common/config/runtime.js';

export async function start(role: Role) {
  try {
    const port = role === 'api' ? apiPort(process.env.PORT) : undefined;
    const context = await NestFactory.createApplicationContext(
      FoundationModule.runtime(role),
      { logger: false, abortOnError: false },
    );
    context.enableShutdownHooks();
    if (port !== undefined) await startApi(port);
    else if (process.env.READY_FILE)
      writeFileSync(process.env.READY_FILE, role);
    console.log(role + ' ready');
  } catch {
    console.error(
      role + ' startup failed: check required configuration and services',
    );
    process.exit(1);
  }
}
