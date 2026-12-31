# TDR-068: Use pgBackRest with continuous WAL archiving

- **Status:** Approved
- **Date:** 2026-12-31
- **Related:** [PRD-001](../prds/PRD-001-one-account-per-email.md), [PRD-011](../prds/PRD-011-session-duration.md), [PRD-204](../prds/PRD-204-password-recovery.md)

## Context
Account state must survive loss of the single host. This applies to [R1 registration and sign-in](../features/FEAT-001-registration-and-sign-in.md) and its shared foundation. The baseline is [technical decision 73](../../ref/TECHNICAL.md).

## Options offered and your choice
Provided by the user; no options were offered.

## Decision
Archive WAL continuously and take daily full backups off-host with pgBackRest. Back up files separately and encrypt backups. Treat host snapshots as supplemental. Test recovery monthly against five-minute RPO and four-hour RTO. Follow the [version policy](README.md#version-policy).

## Options considered
### A. Use pgBackRest with continuous WAL archiving (chosen)
- Pros: Point-in-time recovery limits data loss.
- Cons: Recovery requires off-host storage and available keys.

### B. Alternative
- Why not: Host snapshots are convenient but cannot replace tested independent recovery.

## Consequences
Recovery requires off-host storage and available keys. Include the verification below in the [production readiness checks](../../ref/TECHNICAL.md).

## Verification
Restore to an isolated environment, validate database and file consistency, measure actual loss and recovery duration and retain the dated report.

## Revisit when
Restore exercises miss either recovery objective.
