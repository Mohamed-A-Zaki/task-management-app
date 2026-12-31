# TDR-049: Validate OAuth state on the Google GET callback

- **Status:** Approved
- **Date:** 2026-12-31
- **Related:** [PRD-006](../prds/PRD-006-google-verification.md), [PRD-007](../prds/PRD-007-google-linking.md), [PRD-014](../prds/PRD-014-sign-in-completion.md)

## Context
The browser must return to the flow that initiated sign-in or linking. This applies to [R1 registration and sign-in](../features/FEAT-001-registration-and-sign-in.md) and its shared foundation. The baseline is [technical decision 76](../../ref/TECHNICAL.md).

## Options offered and your choice
The user selected the GET callback and OAuth state validation together with [the cookie policy](TDR-048-cookie-lax.md).

## Decision
Use a top-level GET callback. Bind OAuth state to the initiating browser session and operation, verify it before completion and reject replay. Preserve [explicit linking](TDR-003-google-oauth.md) and the [factor gate](TDR-008-totp.md). Follow the [version policy](README.md#version-policy).

## Options considered
### A. Validate OAuth state on the Google GET callback (chosen)
- Pros: The callback remains correlated to its initiating flow.
- Cons: State must survive the redirect and be consumed once.

### B. Alternative
- Why not: A separate callback cookie can support a Strict main session but complicates correlation.

## Consequences
State must survive the redirect and be consumed once. Include the verification below in the [production readiness checks](../../ref/TECHNICAL.md).

## Verification
Test wrong, missing, reused and cross-browser state, cancelled consent and a valid callback requiring a second factor. Verify matching email alone never links accounts.

## Revisit when
Google changes callback behavior or account linking changes.
