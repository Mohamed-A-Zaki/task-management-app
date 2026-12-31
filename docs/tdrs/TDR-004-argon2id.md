# TDR-004: Hash passwords with Argon2id

- **Status:** Approved
- **Date:** 2026-12-31
- **Related:** [PRD-003](../prds/PRD-003-password-minimum.md), [PRD-204](../prds/PRD-204-password-recovery.md)

## Context
Part of the [approved authentication replacement](TDR-001-passport.md). R1 uses a NestJS backend for [registration and sign-in](../features/FEAT-001-registration-and-sign-in.md). Concurrent checks consume memory.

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
Hash passwords with Argon2id. Use the latest stable compatible dependencies at project start after documentation and license review, pinned in the backend npm lockfile.

## Options considered
### Chosen approach
- Pros: Memory cost is configurable.
- Cons: Concurrent checks consume memory.

### Alternative
- Why not: bcrypt is widely available but has input length limitations.

## Consequences
Use Argon2id for password creation, verification and replacement.

## Verification
Verify distinct hashes for identical passwords, reject incorrect input and benchmark concurrent verification on target hardware.

## Revisit when
Peak verification load exceeds available memory.
