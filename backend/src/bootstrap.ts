import { NestFactory } from '@nestjs/core';
import { AppModule } from './app.module.js';

export function apiPort(value = '3000') {
  const port = Number(value);
  if (!/^\d+$/.test(value) || port < 1 || port > 65535) {
    throw new Error('PORT must be an integer between 1 and 65535');
  }
  return port;
}

export async function startApi(port: number) {
  const app = await NestFactory.create(AppModule, { abortOnError: false });
  app.enableShutdownHooks();
  try {
    await app.listen(port, '0.0.0.0');
    return app;
  } catch (error) {
    await app.close();
    throw error;
  }
}
