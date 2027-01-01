# TDR-074: Run live development services with Docker Compose

- **Status:** Approved
- **Date:** 2026-12-31
- **Related:** [PRD-384](../prds/PRD-384-local-readiness.md), [TDR-064](TDR-064-environment-parity.md), [TDR-013](TDR-013-modular-monolith.md), [TDR-015](TDR-015-react-vite.md)

## Context
Developers on Windows need a short edit cycle without weakening the production rehearsal.

## Options offered and your choice
Provided by the user. Full development mode was selected over frontend-only development or postponement.

## Decision
Use docker compose up -d for development. Bind Vite with React HMR to loopback port 5173 and the Nest watch API to loopback port 3000. Restart worker and realtime independently on source edits. Keep PostgreSQL and Redis private with separate persistent development storage. Keep compose.prod.yaml as the production rehearsal.

## Options considered
### A. Watch all application services (chosen)
- Pros: One command, isolated dependencies and no image rebuild for ordinary source edits.
- Cons: Polling shared files on Docker Desktop consumes CPU.

### Alternatives
- Why not: Running only Vite or deferring the change leaves backend rebuilds in the edit cycle.

## Consequences
Keep development tools outside production images. Rebuild development images when dependencies change.

## Verification
Edit mounted code on Docker Desktop. Verify browser updates, three process restarts, stable container IDs, private data services and unchanged production checks.

## Revisit when
File sharing behavior or runtime entry points change.
