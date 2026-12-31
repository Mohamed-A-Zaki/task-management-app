# React client

Use Node 26 LTS and npm ci in this directory. Run npm run dev for local development.
The foundation mounts an empty main landmark. Product screens are separate tasks.

Run npm run lint, npm run typecheck, npm run test:feature -- FEAT-063, npm run build and npm run security independently of the API.
For browser tests run npx playwright install chromium --only-shell and docker compose -f ../compose.prod.yaml up --build --wait frontend before npm run test:full. Set CLIENT_URL if the listener differs from http://127.0.0.1:8080.
