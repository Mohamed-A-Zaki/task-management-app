# PRD-366: Communication and webhook entitlements use the tier catalog

- **Status:** Approved
- **Date:** 2026-12-31
- **Release:** R4
- **Feature:** [FEAT-030](../features/FEAT-030-plan-entitlements.md)
- **Related:** [PRD-323](PRD-323-r2-plan-access.md), [PRD-345](PRD-345-r2-entitlement-resolution.md), [PRD-190](PRD-190-webhook-delivery.md), supersedes [PRD-141](PRD-141-plan-access.md), [PRD-250](PRD-250-entitlement-resolution.md) for R4

## Context
Workspaces buy a shared capability set. Features must follow that selection.

## Options offered and your choice
The user chose option A to separate release records and adopt the reviewed scope recommendations. The [release plan](../../ref/BUSINESS.md) governs timing. This split retains the source decisions and their evidence within the stated scope. It does not resolve outstanding review questions by default.

## Decision
Free includes Chat. Calls use the all-tier fallback. Business and above include signed developer webhooks subject to current permissions.

## Consequences
Access to Chat never implies developer delivery rights.

## Acceptance criteria
- **Given** a Free user joins an eligible conversation, **When** Chat opens, **Then** they can participate.
- **Given** an authorized Business user requests webhooks, **When** the tier check runs, **Then** it passes.
- **Given** Core requests developer webhooks, **When** access is checked, **Then** the capability is denied.
