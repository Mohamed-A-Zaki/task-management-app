# TDR-065: Run the R1 stack on a Hostinger VPS with Docker Compose

- **Status:** Approved
- **Date:** 2026-12-31
- **Related:** [PRD-007](../prds/PRD-007-google-linking.md), [PRD-011](../prds/PRD-011-session-duration.md)

## Context
The approved hosting model uses one server. This applies to [R1 registration and sign-in](../features/FEAT-001-registration-and-sign-in.md) and its shared foundation. The baseline is [technical decision 68](../../ref/TECHNICAL.md).

## Options offered and your choice
Provided by the user; no options were offered.

## Decision
Use Cloudflare in front of Caddy for TLS routing and static delivery. Keep data services on private container networks with persistent volumes. Validate the KVM 4 starting size by load test. Keep application containers stateless with resource limits and restart policies. Follow the [version policy](README.md#version-policy).

## Options considered
### A. Run the R1 stack on a Hostinger VPS with Docker Compose (chosen)
- Pros: The stack has a single operational footprint.
- Cons: One VPS does not provide high availability or autoscaling.

### B. Alternative
- Why not: Managed clusters offer redundancy but exceed the approved initial topology.

## Consequences
One VPS does not provide high availability or autoscaling. Include the verification below in the [production readiness checks](../../ref/TECHNICAL.md).

## Verification
Check exposed ports, trusted proxy handling, service health, restart persistence and capacity under the [release load test](TDR-062-load-tests.md).

## Revisit when
Load tests exceed capacity or availability requirements change.
