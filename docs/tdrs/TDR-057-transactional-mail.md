# TDR-057: Use SMTP and React Email for account messages

- **Status:** Approved
- **Date:** 2026-12-31
- **Related:** [PRD-006](../prds/PRD-006-google-verification.md), [PRD-009](../prds/PRD-009-verification-link-lifecycle.md), [PRD-204](../prds/PRD-204-password-recovery.md)

## Context
Verification and reset messages must be testable without sending real email. This applies to [R1 registration and sign-in](../features/FEAT-001-registration-and-sign-in.md) and its shared foundation. The baseline is [technical decision 43](../../ref/TECHNICAL.md).

## Options offered and your choice
Provided by the user; no options were offered.

## Decision
Render outbound messages with React Email behind the common SMTP interface. Use Mailpit locally and an external transactional service for production. Keep provider-specific behavior behind the interface. Follow the [version policy](README.md#version-policy).

## Options considered
### A. Use SMTP and React Email for account messages (chosen)
- Pros: Local tests inspect actual rendered mail.
- Cons: SMTP acceptance does not prove delivery.

### B. Alternative
- Why not: A provider-specific SDK offers richer telemetry but couples Identity to that vendor.

## Consequences
SMTP acceptance does not prove delivery. Include the verification below in the [production readiness checks](../../ref/TECHNICAL.md).

## Verification
Capture Arabic and English messages in Mailpit. Check recipient, direction, links, resend invalidation, recovery variants and timeout handling.

## Revisit when
The selected SMTP provider cannot meet delivery requirements.
