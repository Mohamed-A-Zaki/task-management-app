# TDR-017: Use Prisma for data access

- **Status:** Approved
- **Date:** 2026-12-31
- **Related:** [PRD-001](../prds/PRD-001-one-account-per-email.md), [PRD-204](../prds/PRD-204-password-recovery.md)

## Context
Identity writes must respect the existing data layer boundaries. This supports [R1 registration and sign-in](../features/FEAT-001-registration-and-sign-in.md). The baseline is [technical decision 6](../../ref/TECHNICAL.md).

## Options offered and your choice
Provided by the user; no options were offered.

## Decision
Use Prisma in backend data repositories with parameterized SQL for complex queries. Use the local CLI in backend/ for `npx prisma generate` and [migration generation](https://www.prisma.io/docs/cli/migrate/dev) via `npx prisma migrate dev --name <name> --create-only` against a development database after schema approval.

## Options considered
### A. Use Prisma for data access (chosen)
- Pros: Generated types track the schema.
- Cons: Custom SQL requires separate integration tests.

### B. Alternative
- Why not: SQL-only repositories give direct query control but require manual mapping for routine operations.

## Consequences
Apply the [version and installation policy](README.md#version-policy) to this decision. Review generated SQL before applying it and regenerate the client after schema changes.

## Verification
Generate the client from a clean checkout and test rollback of a failed password reset transaction.

## Revisit when
Critical queries consistently require bypassing the client.
