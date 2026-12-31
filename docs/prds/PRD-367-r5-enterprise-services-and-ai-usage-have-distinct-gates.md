# PRD-367: Enterprise services and AI usage have distinct gates

- **Status:** Approved
- **Date:** 2026-12-31
- **Release:** R5
- **Feature:** [FEAT-030](../features/FEAT-030-plan-entitlements.md)
- **Related:** [PRD-323](PRD-323-r2-plan-access.md), [PRD-345](PRD-345-r2-entitlement-resolution.md), [PRD-302](PRD-302-enterprise-audit.md), supersedes [PRD-141](PRD-141-plan-access.md), [PRD-250](PRD-250-entitlement-resolution.md) for R5

## Context
Workspaces buy a shared capability set. Features must follow that selection.

## Options offered and your choice
The user chose option A to separate release records and adopt the reviewed scope recommendations. The [release plan](../../ref/BUSINESS.md) governs timing. This split retains the source decisions and their evidence within the stated scope. It does not resolve outstanding review questions by default.

## Decision
Enterprise adds SAML, SCIM, custom roles, full audit and priority support. Require sufficient credits for AI use even on an eligible tier.

## Consequences
Possession of a corporate account is not a credit balance.

## Acceptance criteria
- **Given** an Enterprise administrator opens SCIM, **When** the tier check runs, **Then** it passes.
- **Given** an Enterprise pool is empty, **When** generation is requested, **Then** no run starts.
- **Given** a Business user requests full audit, **When** the tier check runs, **Then** it fails.
