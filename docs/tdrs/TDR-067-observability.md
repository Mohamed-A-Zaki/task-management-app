# TDR-067: Correlate logs, traces, errors and health signals

- **Status:** Approved
- **Date:** 2026-12-31
- **Related:** [PRD-009](../prds/PRD-009-verification-link-lifecycle.md), [PRD-010](../prds/PRD-010-failed-sign-in-limit.md), [PRD-204](../prds/PRD-204-password-recovery.md)

## Context
Failed sign-in and delivery require diagnosis without exposing credentials. This applies to [R1 registration and sign-in](../features/FEAT-001-registration-and-sign-in.md) and its shared foundation. The baseline is [technical decision 70](../../ref/TECHNICAL.md).

## Options offered and your choice
Provided by the user; no options were offered.

## Decision
Use pino, OpenTelemetry, Sentry, service health checks, external uptime monitoring, memory and disk alerts and log rotation. Exclude secrets and sensitive payloads from all telemetry. Follow the [version policy](README.md#version-policy).

## Options considered
### A. Correlate logs, traces, errors and health signals (chosen)
- Pros: Failures can be traced across processes.
- Cons: Telemetry requires redaction and retention controls.

### B. Alternative
- Why not: Local logs are simpler but cannot detect total host failures externally.

## Consequences
Telemetry requires redaction and retention controls. Include the verification below in the [production readiness checks](../../ref/TECHNICAL.md).

## Verification
Simulate a failed mail delivery and health outage. Correlate API and worker evidence, test alerts and search all outputs for dummy sensitive markers.

## Revisit when
Sensitive markers appear in telemetry or outages go undetected.
