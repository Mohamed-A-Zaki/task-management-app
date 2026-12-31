# TDR-064: Validate production Compose locally before staging

- **Status:** Approved
- **Date:** 2026-12-31
- **Related:** [PRD-007](../prds/PRD-007-google-linking.md), [PRD-011](../prds/PRD-011-session-duration.md)

## Context
Cookies and callbacks depend on deployment configuration. This applies to [R1 registration and sign-in](../features/FEAT-001-registration-and-sign-in.md) and its shared foundation. The baseline is [technical decision 67](../../ref/TECHNICAL.md).

## Options offered and your choice
Provided by the user; no options were offered.

## Decision
Use local development now. Validate compose.prod.yaml locally and use that same definition for staging and production before launch. Supply environment-specific values separately. Follow the [version policy](README.md#version-policy).

## Options considered
### A. Validate production Compose locally before staging (chosen)
- Pros: The deployment topology can be rehearsed early.
- Cons: Local tests cannot certify VPS capacity.

### B. Alternative
- Why not: Separate manifests allow custom tuning but drift between environments.

## Consequences
Local tests cannot certify VPS capacity. Include the verification below in the [production readiness checks](../../ref/TECHNICAL.md).

## Verification
Start a clean production-like local stack, verify health, HTTPS routing and restart behavior, then repeat on staging before launch.

## Revisit when
Staging and production need incompatible configurations.
