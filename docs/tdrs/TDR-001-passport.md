# TDR-001: Use @nestjs/passport in NestJS Identity

- **Status:** Approved
- **Date:** 2026-12-31
- **Related:** [PRD-014](../prds/PRD-014-sign-in-completion.md)

## Context
Supersedes [technical decision 46](../../ref/TECHNICAL.md#auth-46). R1 uses a NestJS backend for [registration and sign-in](../features/FEAT-001-registration-and-sign-in.md). Identity owns the authentication lifecycle.

## Options offered and your choice
**Question:** Approve the change?

| # | Option | Recommended | Your choice |
|---|---|---|---|
| A | Approve the full proposal and record the new technical decision | Yes | Yes |
| B | Approve NestJS and Passport and discuss the remaining details individually | | |
| C | Modify some choices | | |
| D | Not decided yet | | |

**Outcome:** Approved as part of option A. The comparison below explains the technical trade-off.

## Decision
Use @nestjs/passport in NestJS Identity. Use the latest stable compatible dependencies at project start after documentation and license review, pinned in the backend npm lockfile.

## Options considered
### Chosen approach
- Pros: NestJS strategies expose a common integration point.
- Cons: Identity owns the authentication lifecycle.

### Alternative
- Why not: Better Auth bundles account flows but couples them to its session model.

## Consequences
Separate credential checks from final sign-in. Remove Better Auth from all runtime paths.

## Verification
Trace password and Google logins through Identity and verify no Better Auth dependency, handler or schema generator remains.

## Revisit when
Passport loses NestJS support.
