import { startApi } from '../src/bootstrap.js';

it('starts the API alone without exposing the generated example', async () => {
  const app = await startApi(0);
  try {
    const response = await fetch(await app.getUrl());
    expect(response.status).toBe(404);
    expect(await response.text()).not.toContain('Hello World');
  } finally {
    await app.close();
  }
});
