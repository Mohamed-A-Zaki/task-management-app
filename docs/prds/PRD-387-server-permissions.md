# PRD-387: Enforce current permissions on the server

- **Status:** Approved
- **Date:** 2026-12-31
- **Release:** R1
- **Feature:** [FEAT-063](../features/FEAT-063-project-foundation.md)
- **Related:** [PRD-057](PRD-057-permission-precedence.md), [PRD-329](PRD-329-r1-access-recheck.md)

## Context
Interface controls alone cannot determine authority. See [foundation requirements, sections 9 and 10](../../ref/TECHNICAL.md).

## Options offered and your choice
The owner chose A for the nine R1 foundation requirements.

| Option | Scope | Recommended | Chosen |
|---|---|---|---|
| A | Approve and record all nine requirements | Yes | Yes |
| B | Revise the list | No | No |
| C | Not decided yet | No | No |

## Decision
The server must check effective permissions for each protected operation, including direct requests and live delivery.

## Consequences
The foundation enforces existing grants without redefining their precedence.

## Acceptance criteria
- **Given** A member may edit an item, **When** they submit a valid change, **Then** the authorized edit succeeds.
- **Given** A viewer can read but cannot edit, **When** they submit an edit directly, **Then** the item stays unchanged.
- **Given** An active recipient loses access, **When** another update becomes available, **Then** the recipient receives no protected update.
