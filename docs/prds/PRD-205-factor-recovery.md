# PRD-205: Support recovery ends with secure re-enrollment

- **Status:** Approved
- **Date:** 2026-12-31
- **Feature:** [FEAT-002](../features/FEAT-002-account-security.md)
- **Related:** [PRD-305](PRD-305-r1-authenticator-access.md), [PRD-018](PRD-018-recovery-sign-in.md), [PRD-019](PRD-019-recovery-code-replacement.md), [PRD-020](PRD-020-lost-factor-support.md)

## Context
A referral leaves the final outcome unspecified. A stolen mailbox cannot be sufficient.

## Options offered and your choice
[Business baseline](../../ref/BUSINESS.md) and [review](../PRODUCT-REVIEW.md). Approved under delegated review resolution. Details beyond the sources are local defaults selected under that delegation, without a separate vote.

## Decision
Require an independently verified ownership case and a second support reviewer before issuing one single-use enrollment challenge. Approval invalidates old sessions, authenticator and recovery codes. Issue no ordinary session until fresh primary authentication and successful new pairing. Record both reviewers and notify the verified contact.

## Consequences
Failure leaves protection in place.

## Acceptance criteria
- **Given** two approvals and fresh primary proof, **When** new pairing succeeds, **Then** a fresh recovery set replaces the old one.
- **Given** one reviewer only, **When** enrollment is requested, **Then** it remains blocked.
- **Given** an email-only claim or a reused challenge, **When** support evaluates it, **Then** no session is granted.
