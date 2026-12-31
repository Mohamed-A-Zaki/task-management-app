# TDR-052: Separate deployment secrets from repository configuration

- **Status:** Approved
- **Date:** 2026-12-31
- **Related:** [PRD-007](../prds/PRD-007-google-linking.md), [PRD-009](../prds/PRD-009-verification-link-lifecycle.md), [PRD-204](../prds/PRD-204-password-recovery.md)

## Context
OAuth and mail credentials are environment-specific. This applies to [R1 registration and sign-in](../features/FEAT-001-registration-and-sign-in.md) and its shared foundation. The baseline is [technical decision 52](../../ref/TECHNICAL.md).

## Options offered and your choice
Provided by the user; no options were offered.

## Decision
Store deployment secrets in GitHub Actions secrets and restricted server environment files. Keep real values out of source control, frontend bundles, logs and example files. Follow the [version policy](README.md#version-policy).

## Options considered
### A. Separate deployment secrets from repository configuration (chosen)
- Pros: The repository remains usable without production credentials.
- Cons: Operators own file permissions and rotation.

### B. Alternative
- Why not: A managed vault simplifies rotation but adds a service dependency to the VPS setup.

## Consequences
Operators own file permissions and rotation. Include the verification below in the [production readiness checks](../../ref/TECHNICAL.md).

## Verification
Use dummy markers to inspect logs, artifacts and browser bundles for leaks. Verify unrelated OS users cannot read the server file.

## Revisit when
Deployment moves to managed secret storage.
