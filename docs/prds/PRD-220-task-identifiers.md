# PRD-220: Custom IDs are available on every eligible release tier

- **Status:** Superseded by [PRD-334](PRD-334-r1-task-identifiers.md)
- **Release successors:** R1 [PRD-334](PRD-334-r1-task-identifiers.md), R2 [PRD-379](PRD-379-r2-readable-identifiers-remain-available-across-paid-transitions.md)
- **Date:** 2026-12-31
- **Feature:** [FEAT-012](../features/FEAT-012-task-management.md)
- **Related:** [PRD-083](PRD-083-space-tools.md), [PRD-141](PRD-141-plan-access.md), supersedes [PRD-097](PRD-097-task-identifier.md)

## Context
Identifiers must survive edits. The local fallback overrides the reference product's paid restriction. This decision supersedes [PRD-097](PRD-097-task-identifier.md).

## Options offered and your choice
[Business baseline](../../ref/BUSINESS.md) and [review](../PRODUCT-REVIEW.md) with [reference evidence](https://help.clickup.com/hc/en-us/articles/6304361756951-Create-Custom-Task-IDs). Approved under delegated review resolution. Details beyond the sources are local defaults selected under that delegation, without a separate vote.

## Decision
Every task receives a unique immutable original ID. All plans including beta may enable readable Space IDs after release. Use a Workspace-unique uppercase prefix and positive increasing sequence. Keep original links valid through moves and tool changes. Never recycle issued IDs.

## Consequences
An additional display ID does not alter access.

## Acceptance criteria
- **Given** Free and Core Spaces, **When** authorized administrators enable identifiers, **Then** both can issue readable IDs.
- **Given** two tasks have identical titles, **When** they are saved, **Then** their original IDs differ.
- **Given** a conflicting prefix is submitted, **When** it is saved, **Then** the conflict is rejected without changing IDs.
