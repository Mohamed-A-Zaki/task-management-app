# PRD-051: Teams can receive work as a group without gaining access

- **Status:** Approved
- **Date:** 2026-12-30
- **Feature:** [FEAT-006](../features/FEAT-006-teams.md)
- **Related:** [PRD-048](PRD-048-team-membership.md), [PRD-050](PRD-050-team-mentions.md), [PRD-052](PRD-052-team-removal.md), [PRD-053](PRD-053-team-deletion.md)

## Context
Shared responsibility can apply to a whole task or a small action. Assignment must remain separate from permission to read private content.

## Options offered and your choice
The user adopted [ClickUp team behavior](https://help.clickup.com/hc/en-us/articles/6326036524823-Use-Teams-in-your-organization) within the [workspace role and notification rules](../../ref/BUSINESS.md). Assignment grants no access. Assumed default, confirmed by the user in the summary.

## Decision
A team can be assigned as one group to a task, a comment or a checklist item. Assignment alone does not grant access to the underlying content.

## Consequences
Private items still require an independent permission grant. Individual assignments remain distinct from the team assignment.

## Acceptance criteria
- **Given** a task open to the team, **When** the team is assigned, **Then** the task identifies the team as a group assignee.
- **Given** a comment or checklist item, **When** the team is assigned, **Then** the group is the assignee of that specific item.
- **Given** a private task with a team assignment, **When** a teammate without access tries to open it, **Then** access remains denied.
