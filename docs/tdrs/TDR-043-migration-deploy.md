# TDR-043: Apply migrations once per deployment through GitHub Actions

- **Status:** Approved
- **Date:** 2026-12-31
- **Related:** [PRD-001](../prds/PRD-001-one-account-per-email.md), [PRD-011](../prds/PRD-011-session-duration.md)

## Context
Multiple runtime processes share the same database. This decision supports [R1 registration and sign-in](../features/FEAT-001-registration-and-sign-in.md). It follows the [database conventions](../../ref/DATABASE.md), [architecture](../../ref/ARCHITECTURE.md) and [technical baseline](../../ref/TECHNICAL.md).

## Options offered and your choice
**Question:** Where should approved migrations run during deployment?

| # | Option | Recommended | Your choice |
|---|---|---|---|
| A | One GitHub Actions step through the deployment environment as migrator before compatible application startup | Yes | Yes |
| B | Run a documented manual migrator command on the server and record its result | | |
| C | Not decided yet | | |

**Outcome:** Approved, option A.

## Decision
Run one GitHub Actions migration step through the deployment environment from backend/ using the installed Prisma CLI and `npx prisma migrate deploy` as [migrator](TDR-040-database-roles.md) before starting the compatible application version. Apply the [project version policy](README.md#version-policy).

## Options considered
### A. Apply migrations once per deployment through GitHub Actions (chosen)
- Pros: Deployment logs capture the schema transition once.
- Cons: The rollout depends on deployment credentials and connectivity.

### B. Alternative
- Why not: A documented manual server command offers operator control but adds a separate step that can be missed.

## Consequences
Stop rollout on migration failure. Keep migration execution out of replica startup and follow [expand and contract](TDR-042-expand-contract.md).

## Verification
In a deployment rehearsal confirm a single execution before startup, no pending migrations on retry and a blocked rollout on a failed migration.

## Revisit when
The release pipeline changes or concurrent deployments can target one database.
