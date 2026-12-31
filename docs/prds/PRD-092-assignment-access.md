# PRD-092: An individual who lacks access needs an explicit share before assignment

- **Status:** Approved
- **Date:** 2026-12-31
- **Feature:** [FEAT-012](../features/FEAT-012-task-management.md)
- **Related:** [PRD-051](PRD-051-team-assignments.md), [PRD-054](PRD-054-permission-levels.md), [PRD-091](PRD-091-assignee-count.md)

## Context
A private task may need a new owner. The person selecting an assignee must know when access would change.

## Options offered and your choice
[ClickUp](https://help.clickup.com/hc/en-us/articles/15147409985559-Intro-to-mobile-tasks) documents the individual sharing prompt. [PRD-051](PRD-051-team-assignments.md) governs Teams. The user selected ClickUp as the reference for all features. Assumed default, confirmed by the user in the summary.

## Decision
If an individual lacks access, an authorized user must explicitly confirm sharing to grant access and complete assignment. Declining leaves the individual unassigned. Team assignments follow [PRD-051](PRD-051-team-assignments.md).

## Consequences
Selecting a name alone cannot disclose private work.

## Acceptance criteria
- **Given** a person with access, **When** you assign the task to them, **Then** the assignment succeeds without a sharing prompt.
- **Given** a person without access, **When** you confirm an authorized share, **Then** the person gains access and is assigned.
- **Given** a person without access, **When** you decline sharing, **Then** the person remains unassigned without access.
