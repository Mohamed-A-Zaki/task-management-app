# TDR-050: Enforce a Content Security Policy on the web application

- **Status:** Approved
- **Date:** 2026-12-31
- **Related:** [PRD-005](../prds/PRD-005-registration-fields.md), [PRD-007](../prds/PRD-007-google-linking.md), [PRD-014](../prds/PRD-014-sign-in-completion.md)

## Context
Sign-in pages process confidential input. This applies to [R1 registration and sign-in](../features/FEAT-001-registration-and-sign-in.md) and its shared foundation. The baseline is [technical decision 51](../../ref/TECHNICAL.md).

## Options offered and your choice
Provided by the user; no options were offered.

## Decision
Enforce CSP on browser documents. Derive allowed sources from reviewed R1 assets and connections and validate the policy with the production-like frontend. Follow the [version policy](README.md#version-policy).

## Options considered
### A. Enforce a Content Security Policy on the web application (chosen)
- Pros: The browser can block unexpected resource loads.
- Cons: New origins require policy review.

### B. Alternative
- Why not: Report-only mode helps diagnosis but cannot enforce restrictions.

## Consequences
New origins require policy review. Include the verification below in the [production readiness checks](../../ref/TECHNICAL.md).

## Verification
Verify headers on direct and fallback routes, test a blocked unapproved resource and complete Google sign-in without unexpected policy violations.

## Revisit when
A new script or connection origin is required.
