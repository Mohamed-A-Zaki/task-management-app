# PRD-384: Verify the foundation locally before product implementation

- **Status:** Approved
- **Date:** 2026-12-31
- **Release:** R1
- **Feature:** [FEAT-063](../features/FEAT-063-project-foundation.md)
- **Related:** [PRD-385](PRD-385-protected-access.md), [PRD-386](PRD-386-workspace-isolation.md), [PRD-387](PRD-387-server-permissions.md), [PRD-388](PRD-388-event-processing.md), [PRD-389](PRD-389-interface-direction.md), [PRD-390](PRD-390-operational-alerts.md), [PRD-391](PRD-391-verified-recovery.md), [PRD-392](PRD-392-verified-rollback.md)

## Context
Product teams need evidence that shared services work together. See [foundation requirements, sections 9 and 10](../../ref/TECHNICAL.md).

## Options offered and your choice
The owner chose A for the nine R1 foundation requirements.

| Option | Scope | Recommended | Chosen |
|---|---|---|---|
| A | Approve and record all nine requirements | Yes | Yes |
| B | Revise the list | No | No |
| C | Not decided yet | No | No |

## Decision
Before implementing the first product journey, demonstrate the complete shared foundation in a local production-like environment.

## Consequences
Passing isolated checks alone cannot establish readiness.

## Acceptance criteria
- **Given** Independent application checks pass, **When** the integrated rehearsal succeeds with all required controls, **Then** the team can record foundation readiness.
- **Given** Only the shared foundation exists, **When** the team assesses readiness, **Then** registration screens are not required for that assessment.
- **Given** A required control fails or lacks evidence, **When** readiness is reviewed, **Then** product implementation remains blocked.
