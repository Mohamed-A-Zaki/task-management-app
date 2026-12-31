# PRD-391: Demonstrate recovery from protected backups

- **Status:** Approved
- **Date:** 2026-12-31
- **Release:** R1
- **Feature:** [FEAT-063](../features/FEAT-063-project-foundation.md)
- **Related:** [PRD-386](PRD-386-workspace-isolation.md), [PRD-390](PRD-390-operational-alerts.md)

## Context
Backup completion alone does not show that data can be recovered. See [foundation requirements, sections 9 and 10](../../ref/TECHNICAL.md).

## Options offered and your choice
The owner chose A for the nine R1 foundation requirements.

| Option | Scope | Recommended | Chosen |
|---|---|---|---|
| A | Approve and record all nine requirements | Yes | Yes |
| B | Revise the list | No | No |
| C | Not decided yet | No | No |

## Decision
Protect backups against unauthorized access and demonstrate restoration of application data and files within the approved recovery objectives.

## Consequences
Recovery evidence must cover data integrity and access boundaries.

## Acceptance criteria
- **Given** A protected backup is available, **When** operators rehearse restoration, **Then** restored records and files pass integrity and isolation checks.
- **Given** Recovery meets both objectives exactly, **When** the evidence is evaluated, **Then** the timing checks pass.
- **Given** Restoration fails or exceeds either objective, **When** readiness is assessed, **Then** the recovery check fails and operators are alerted.
