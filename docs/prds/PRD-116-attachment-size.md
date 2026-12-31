# PRD-116: File size limits follow the Workspace plan

- **Status:** Approved
- **Date:** 2026-12-31
- **Feature:** [FEAT-017](../features/FEAT-017-attachments.md)
- **Related:** [PRD-090](PRD-090-task-description.md), [PRD-054](PRD-054-permission-levels.md)

## Context
A file may fit a paid Workspace but exceed Free limits. Users need to know whether an upload qualifies.

## Options offered and your choice
Approved under the user's standing instruction. Sources include the [project brief](../../ref/BUSINESS.md) and the [feature scope](../features/FEAT-017-attachments.md). See also the [ClickUp reference](https://help.clickup.com/hc/en-us/articles/6309666546199-Add-attachments-to-tasks) for the corresponding product behavior. Project-specific limits come from the brief.

## Decision
Each attachment may be up to 100 MB on Free or 1 GB on paid plans, inclusive. Available Workspace storage also applies.

## Consequences
Splitting attachments across comments does not bypass the storage quota.

## Acceptance criteria
- **Given** available storage, **When** a Free user uploads 100 MB, **Then** the size check passes.
- **Given** enough paid storage, **When** a user submits 1 GB, **Then** the size check passes.
- **Given** a Free Workspace, **When** a user submits 101 MB, **Then** the upload is rejected.
