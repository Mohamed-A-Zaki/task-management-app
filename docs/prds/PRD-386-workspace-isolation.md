# PRD-386: Keep workspace data isolated

- **Status:** Approved
- **Date:** 2026-12-31
- **Release:** R1
- **Feature:** [FEAT-063](../features/FEAT-063-project-foundation.md)
- **Related:** [PRD-385](PRD-385-protected-access.md), [PRD-387](PRD-387-server-permissions.md), [PRD-329](PRD-329-r1-access-recheck.md)

## Context
A person may participate in several workspaces. See [foundation requirements, sections 9 and 10](../../ref/TECHNICAL.md).

## Options offered and your choice
The owner chose A for the nine R1 foundation requirements.

| Option | Scope | Recommended | Chosen |
|---|---|---|---|
| A | Approve and record all nine requirements | Yes | Yes |
| B | Revise the list | No | No |
| C | Not decided yet | No | No |

## Decision
Scope each workspace operation to its authorized workspace. Access in one workspace never grants access in another.

## Consequences
Switching workspaces requires a fresh access check for the selected scope.

## Acceptance criteria
- **Given** A member can read a workspace item, **When** they open it in that workspace, **Then** the authorized item is returned.
- **Given** A user belongs to two workspaces, **When** they request an item from the second within the first, **Then** the first workspace response excludes that item.
- **Given** A caller substitutes an unauthorized workspace identifier, **When** they attempt a change, **Then** no protected details are returned and no data changes.
