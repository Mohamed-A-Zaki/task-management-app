# PRD-047: Only Owners and Admins manage named workspace teams

- **Status:** Approved
- **Date:** 2026-12-30
- **Feature:** [FEAT-006](../features/FEAT-006-teams.md)
- **Related:** [PRD-039](PRD-039-workspace-roles.md), [PRD-041](PRD-041-membership-administration.md), [PRD-048](PRD-048-team-membership.md), [PRD-053](PRD-053-team-deletion.md)

## Context
A team groups people for collaboration within one workspace. Distinct names help people select the intended group.

## Options offered and your choice
The user adopted [ClickUp team behavior](https://help.clickup.com/hc/en-us/articles/6326036524823-Use-Teams-in-your-organization) within the [workspace role and notification rules](../../ref/BUSINESS.md). Team edits, roster management and deletion are reserved for the Owner and Admins. Assumed default, confirmed by the user in the summary.

## Decision
Only the workspace Owner and Admins can create or rename teams, manage their rosters and delete teams. Each team requires a name unique within its workspace and can have an empty roster.

## Consequences
A name used elsewhere does not reserve it in this workspace. Deletion follows [PRD-053](PRD-053-team-deletion.md).

## Acceptance criteria
- **Given** an Owner, **When** they create a uniquely named team without adding anyone, **Then** the team exists with an empty roster.
- **Given** an Admin, **When** they rename a team to another team's name in this workspace, **Then** the rename is rejected.
- **Given** a name used only in another workspace, **When** an Admin creates a team here with that name, **Then** creation succeeds.
- **Given** an ordinary Member, **When** they attempt to create, rename, change membership or delete a team, **Then** no team or roster changes.
