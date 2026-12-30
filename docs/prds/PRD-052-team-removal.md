# PRD-052: Leaving a team removes only access derived from that team

- **Status:** Approved
- **Date:** 2026-12-30
- **Feature:** [FEAT-006](../features/FEAT-006-teams.md)
- **Related:** [PRD-046](PRD-046-membership-removal.md), [PRD-048](PRD-048-team-membership.md), [PRD-050](PRD-050-team-mentions.md), [PRD-051](PRD-051-team-assignments.md), [PRD-053](PRD-053-team-deletion.md)

## Context
A person may receive access from more than one source. Removing a group membership must preserve independent grants.

## Options offered and your choice
The user adopted [ClickUp team behavior](https://help.clickup.com/hc/en-us/articles/6326036524823-Use-Teams-in-your-organization) within the [workspace role and notification rules](../../ref/BUSINESS.md).

## Decision
Removing someone from a team revokes access derived solely from that team. Direct grants and rights from other teams or locations remain effective under the applicable access rules.

## Consequences
Team removal does not remove the person's workspace membership or individual assignments.

## Acceptance criteria
- **Given** a task shared only through one team, **When** an Admin removes the person from that team, **Then** the person loses access to the task.
- **Given** a direct view grant and a team edit grant, **When** team membership ends, **Then** the person retains direct view access without team editing rights.
- **Given** two teams independently granting access, **When** the user leaves one, **Then** the remaining team's grant continues to apply.
- **Given** a member with individual assignments, **When** they are removed only from a team, **Then** workspace membership and individual assignments remain.
