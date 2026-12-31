# TDR-039: Verify membership before setting workspace context

- **Status:** Approved
- **Date:** 2026-12-31
- **Related:** [PRD-004](../prds/PRD-004-email-verification.md), [PRD-008](../prds/PRD-008-pending-access.md), [PRD-014](../prds/PRD-014-sign-in-completion.md)

## Context
A workspace selected by a caller is untrusted. This decision supports [R1 registration and sign-in](../features/FEAT-001-registration-and-sign-in.md). It follows the [database conventions](../../ref/DATABASE.md), [architecture](../../ref/ARCHITECTURE.md) and [technical baseline](../../ref/TECHNICAL.md).

## Options offered and your choice
**Question:** How should withTenant verify membership before activating workspace context?

| # | Option | Recommended | Your choice |
|---|---|---|---|
| A | Set the authenticated user locally, check membership and then set the workspace in the same transaction | Yes | Yes |
| B | Add a restricted PostgreSQL membership function with reviewed privileges | | |
| C | Not decided yet | | |

**Outcome:** Approved, option A.

## Decision
Within the same transaction derive app.user_id from the authenticated session and set it transaction-locally. Use the self-membership rule in the [documented RLS exceptions](../../ref/DATABASE.md) (line 20) to check the requested workspace. Only on success set app.workspace_id transaction-locally. Deny pending or unauthorized access. Apply the [project version policy](README.md#version-policy).

## Options considered
### A. Verify membership before setting workspace context (chosen)
- Pros: Membership checks need no extra privileged function.
- Cons: The self-membership policy must work before workspace selection.

### B. Alternative
- Why not: A restricted database function centralizes lookup but adds a security-sensitive grants surface.

## Consequences
Bind context values as parameters. Do not accept a caller-supplied user identity or broaden membership visibility.

## Verification
Verify a pending user, nonmember and removed member cannot establish workspace context. Test a forged user ID and a valid member. Confirm both settings clear after rollback.

## Revisit when
Membership policy changes or a new entry point cannot use the authenticated session.
