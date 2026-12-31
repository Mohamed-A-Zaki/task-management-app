# PRD-301: Custom roles cannot delegate authority beyond the grantor

- **Status:** Approved
- **Date:** 2026-12-31
- **Feature:** [FEAT-062](../features/FEAT-062-governance.md)
- **Related:** [PRD-033](PRD-033-workspace-owner.md), [PRD-039](PRD-039-workspace-roles.md), [PRD-307](PRD-307-r1-private-administration.md), [PRD-202](PRD-202-custom-authority.md), [PRD-352](PRD-352-r5-exceptional-administration-is-audited-within-the-same-retention.md)

## Context
A permission editor could accidentally create a stronger administrator. Removal must not elevate anyone.

## Options offered and your choice
[Business baseline](../../ref/BUSINESS.md) and [review](../PRODUCT-REVIEW.md) with [reference evidence](https://help.clickup.com/hc/en-us/articles/6309195687959-Manage-Custom-Role-permissions). Approved under delegated review resolution. Details beyond the sources are local defaults selected under that delegation, without a separate vote.

## Decision
Enterprise Owner and Admin can manage custom Member or Limited Member roles. Allow explicit item reading, commenting, editing, sharing, location management and report participation only inside existing access boundaries and within the grantor's own rights. Always enforce the Workspace matrix, private boundaries and underlying base restrictions. Never delegate ownership, billing, audit, security or role administration through this editor. Deleting an assigned role requires preview and confirmed fallback to its base role. Recheck every affected grant and session immediately.

## Consequences
A role editor cannot promote a Limited Member into an unrestricted Member.

## Acceptance criteria
- **Given** a permitted lower permission is assigned, **When** the member reloads, **Then** the restriction applies.
- **Given** a custom role is deleted after preview, **When** the roster refreshes, **Then** holders return to the stated base.
- **Given** the grantor lacks a requested right, **When** they save, **Then** the change is rejected.
