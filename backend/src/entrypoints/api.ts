import { apiPort, startApi } from '../bootstrap.js';

await startApi(apiPort(process.env.PORT));
