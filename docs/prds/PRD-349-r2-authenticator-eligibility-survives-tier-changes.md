# PRD-349: Authenticator eligibility survives tier changes

- **Status:** Approved
- **Date:** 2026-12-31
- **Release:** R2
- **Feature:** [FEAT-002](../features/FEAT-002-account-security.md)
- **Related:** [PRD-305](PRD-305-r1-authenticator-access.md), supersedes [PRD-012](PRD-012-authenticator-access.md) for R2

## Context
Membership roles can vary across workspaces. Users need consistent personal protection.

## Options offered and your choice
The user chose option A to separate release records and adopt the reviewed scope recommendations. The [release plan](../../ref/BUSINESS.md) governs timing. This split retains the source decisions and their evidence within the stated scope. It does not resolve outstanding review questions by default.

## Decision
Every commercial plan permits voluntary account-wide enrollment, including Guest accounts.

## Consequences
A plan change never forces removal of an enrolled authenticator.

## Acceptance criteria
- **Given** a Free Guest, **When** security settings open, **Then** enrollment is offered.
- **Given** an enrolled member changes tiers, **When** they sign in, **Then** their protection persists.
- **Given** an unenrolled user upgrades, **When** the upgrade completes, **Then** enrollment remains optional.
