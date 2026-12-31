# PRD-048: People can join multiple teams without changing their workspace role

- **Status:** Approved
- **Date:** 2026-12-30
- **Feature:** [FEAT-006](../features/FEAT-006-teams.md)
- **Related:** [PRD-039](PRD-039-workspace-roles.md), [PRD-306](PRD-306-r1-restricted-roles.md), [PRD-047](PRD-047-team-administration.md), [PRD-049](PRD-049-pending-team-membership.md), [PRD-052](PRD-052-team-removal.md)

## Context
Cross-functional work can involve several groups. Team participation must respect the person's existing role.

## Options offered and your choice
The user adopted [ClickUp team behavior](https://help.clickup.com/hc/en-us/articles/6326036524823-Use-Teams-in-your-organization) within the [workspace role and notification rules](../../ref/BUSINESS.md).

## Decision
Workspace participants including Limited Members and Guests may join any number of teams in their workspace. Team membership does not change workspace roles or lift their restrictions.

## Consequences
A team may include different roles. Pending invitees follow [PRD-049](PRD-049-pending-team-membership.md).

## Acceptance criteria
- **Given** a Member already in several teams, **When** an Admin adds them to another, **Then** all memberships remain active.
- **Given** a Guest joins a team, **When** they request the member directory, **Then** access remains denied.
- **Given** a Limited Member joins a team, **When** they try to create a Space, **Then** the role restriction still applies.
- **Given** an outsider with no invitation, **When** an Admin tries to add them directly as an active participant, **Then** no active membership is created.
