# TDR-066: Keep repeatable server setup in deploy/

- **Status:** Approved
- **Date:** 2026-12-31
- **Related:** [PRD-011](../prds/PRD-011-session-duration.md)

## Context
Rebuilding a host must not depend on undocumented changes. This applies to [R1 registration and sign-in](../features/FEAT-001-registration-and-sign-in.md) and its shared foundation. The baseline is [technical decision 69](../../ref/TECHNICAL.md).

## Options offered and your choice
Provided by the user; no options were offered.

## Decision
Maintain repeatable provisioning scripts for firewall rules, key-only SSH, security updates and container limits. Keep environment secrets outside the scripts. Follow the [version policy](README.md#version-policy).

## Options considered
### A. Keep repeatable server setup in deploy/ (chosen)
- Pros: A replacement host can reproduce the configuration.
- Cons: Operators maintain host patching and access.

### B. Alternative
- Why not: Manual configuration is quick initially but difficult to reproduce.

## Consequences
Operators maintain host patching and access. Include the verification below in the [production readiness checks](../../ref/TECHNICAL.md).

## Verification
Apply the setup twice on an isolated host, compare resulting configuration and verify administrative access and private service boundaries.

## Revisit when
Host replacement requires manual corrections.
