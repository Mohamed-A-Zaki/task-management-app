# PRD-169: A Sprint Folder has at most one active Sprint

- **Status:** Approved
- **Date:** 2026-12-31
- **Feature:** [FEAT-045](../features/FEAT-045-sprints.md)
- **Related:** [PRD-054](PRD-054-permission-levels.md)

## Context
Iterations need a clear boundary. Parallel teams may follow different schedules.

## Options offered and your choice
Approved under the user's standing instruction. Sources include the [project brief](../../ref/BUSINESS.md) and the [feature scope](../features/FEAT-045-sprints.md). See also the [ClickUp reference](https://help.clickup.com/hc/en-us/articles/40976121279639-How-to-set-up-Sprint-planning-for-Agile-teams) for the corresponding product behavior. Project-specific limits come from the brief.

## Decision
Plan Sprints of one to four weeks inside a Sprint Folder. At most one Sprint can be active in each Folder.

## Consequences
Separate Folders can run concurrent iterations.

## Acceptance criteria
- **Given** two separate Folders, **When** each starts one Sprint, **Then** both can run.
- **Given** one-week and four-week plans, **When** duration is validated, **Then** both qualify.
- **Given** a second active Sprint or a five-week duration, **When** activation is attempted, **Then** the invalid configuration is rejected.
