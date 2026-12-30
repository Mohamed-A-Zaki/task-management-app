# PRD-025: A personal interface color applies across workspaces

- **Status:** Approved
- **Date:** 2026-12-30
- **Feature:** [FEAT-003](../features/FEAT-003-personal-profile.md)
- **Related:** [PRD-022](PRD-022-personal-avatar.md), [PRD-024](PRD-024-appearance-mode.md)

## Context
Users may participate in several workspaces. Teammates can have different visual preferences.

## Options offered and your choice
The user adopted the documented [ClickUp personal settings](https://help.clickup.com/hc/en-us/articles/6311968998167-My-Settings) and confirmed this behavior in the summary.

## Decision
A user's selected interface color applies to that user in every workspace they create or join.

## Consequences
The choice does not change shared workspace styling for other users.

## Acceptance criteria
- **Given** two memberships, **When** the user chooses a color and switches workspaces, **Then** the selected color applies in both.
- **Given** a saved color, **When** the user joins another workspace, **Then** the same color applies there.
- **Given** two users in one workspace, **When** one changes their color, **Then** the other user's choice is unchanged.
