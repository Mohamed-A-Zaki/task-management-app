# Local development

Start Docker Desktop with Linux containers. From the repository root, create an ignored .env from .env.example only if it does not exist. Set distinct random POSTGRES_PASSWORD, APP_DB_PASSWORD and REDIS_PASSWORD values before first startup. Keep them stable for initialized volumes.

```powershell
docker compose up -d
docker compose ps
docker compose logs -f api worker realtime frontend
```

Open http://localhost:5173. The foundation renders an empty main landmark until product screens are added. http://localhost:3000/ returns 404 until a route is defined. Both listeners bind to loopback. Override the host ports with DEV_FRONTEND_PORT and DEV_API_PORT. Keep PORT at 3000 unless changing the API listener inside its container.

Edit React components in frontend/src for Fast Refresh. Changes to the root entry point can trigger a page reload. Changes in backend/src cause the Nest watchers to recompile and restart the API, worker and realtime processes. Polling supports Windows file sharing. No host npm install is needed. Rebuild after changing dependencies or image configuration with docker compose up -d --build.

Stop with docker compose down. This retains local data. Default development and production project names isolate their networks and volumes. Do not override both with the same project name.

## Verification

From frontend/ with Node 26 LTS, run npm ci and npx playwright install chromium --only-shell. Run node scripts/development.js to verify React updates and backend restarts in disposable containers with temporary source files. Run npm run lint, npm run typecheck, npm run test:feature -- FEAT-063, npm run build and npm run security for client checks.

For a static production browser check, run docker compose -f ../compose.prod.yaml up --build --wait frontend before npm run test:full. Set CLIENT_URL if the listener differs from http://127.0.0.1:8080. Stop with docker compose -f ../compose.prod.yaml stop frontend.
