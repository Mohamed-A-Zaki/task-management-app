# TDR-056: Use Socket.IO with a Redis adapter for the R1 gateway

- **Status:** Approved
- **Date:** 2026-12-31
- **Related:** [PRD-008](../prds/PRD-008-pending-access.md), [PRD-011](../prds/PRD-011-session-duration.md)

## Context
Long-lived connections must respect changes in access. This applies to [R1 registration and sign-in](../features/FEAT-001-registration-and-sign-in.md) and its shared foundation. The baseline is [technical decision 39](../../ref/TECHNICAL.md).

## Options offered and your choice
Provided by the user; no options were offered.

## Decision
Use Socket.IO and the Redis adapter with authorized location rooms. Recheck permissions and resynchronize on reconnect. Keep the gateway entry point separate from the API. Follow the [version policy](README.md#version-policy).

## Options considered
### A. Use Socket.IO with a Redis adapter for the R1 gateway (chosen)
- Pros: Multiple gateway processes can share events.
- Cons: Reconnects require an authoritative state read.

### B. Alternative
- Why not: Process-local rooms simplify startup but cannot coordinate separate gateway instances.

## Consequences
Reconnects require an authoritative state read. Include the verification below in the [production readiness checks](../../ref/TECHNICAL.md).

## Verification
Deny pending users, attempt cross-workspace room access, revoke a session and reconnect. Confirm no protected events reach the revoked client.

## Revisit when
Room membership cannot be kept current across instances.
