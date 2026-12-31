# PRD-187: Screen recordings use attachment controls

- **Status:** Approved
- **Date:** 2026-12-31
- **Feature:** [FEAT-054](../features/FEAT-054-calls-and-recordings.md)
- **Related:** [PRD-116](PRD-116-attachment-size.md), [PRD-117](PRD-117-attachment-scan.md)

## Context
A recording may outlive the live conversation. Its audience must follow its destination.

## Options offered and your choice
Approved under the user's standing instruction. Sources include the [project brief](../../ref/BUSINESS.md) and the [feature scope](../features/FEAT-054-calls-and-recordings.md). See also the [ClickUp reference](https://help.clickup.com/hc/en-us/articles/27613433847063-What-are-SyncUps) for the corresponding product behavior. Project-specific limits come from the brief.

## Decision
Save screen recordings as attachments subject to the target's access, plan size limits, available storage and clean scan requirement.

## Consequences
Attendance alone does not grant a permanent download right.

## Acceptance criteria
- **Given** a permitted recording, **When** it saves and passes scanning, **Then** authorized readers can open it.
- **Given** a scan is pending, **When** a reader requests the clip, **Then** download waits for clearance.
- **Given** the file exceeds its plan limit, **When** saving is attempted, **Then** no oversized attachment is accepted.
