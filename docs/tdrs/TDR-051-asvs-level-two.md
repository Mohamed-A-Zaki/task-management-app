# TDR-051: Verify applicable controls against OWASP ASVS Level 2

- **Status:** Approved
- **Date:** 2026-12-31
- **Related:** [PRD-008](../prds/PRD-008-pending-access.md), [PRD-010](../prds/PRD-010-failed-sign-in-limit.md), [PRD-011](../prds/PRD-011-session-duration.md), [PRD-204](../prds/PRD-204-password-recovery.md)

## Context
Passing functional tests does not demonstrate security controls. This applies to [R1 registration and sign-in](../features/FEAT-001-registration-and-sign-in.md) and its shared foundation. The baseline is [technical decision 51](../../ref/TECHNICAL.md).

## Options offered and your choice
Provided by the user; no options were offered.

## Decision
Use [OWASP ASVS](https://owasp.org/www-project-application-security-verification-standard/) Level 2. Record the reviewed edition, applicable controls, evidence and reasons for exclusions at verification time. Follow the [version policy](README.md#version-policy).

## Options considered
### A. Verify applicable controls against OWASP ASVS Level 2 (chosen)
- Pros: Reviewers can trace controls to evidence.
- Cons: Manual checks remain necessary.

### B. Alternative
- Why not: A scanner is repeatable but cannot verify workflow authorization alone.

## Consequences
Manual checks remain necessary. Include the verification below in the [production readiness checks](../../ref/TECHNICAL.md).

## Verification
Trace authentication, recovery, session and authorization controls to test evidence and flag every uncovered applicable control.

## Revisit when
The ASVS edition or release assurance target changes.
