# PRD-021: Users can edit their full name across workspaces

- **Status:** Approved
- **Date:** 2026-12-30
- **Feature:** [FEAT-003](../features/FEAT-003-personal-profile.md)
- **Related:** [PRD-001](PRD-001-one-account-per-email.md), [PRD-005](PRD-005-registration-fields.md), [PRD-022](PRD-022-personal-avatar.md)

## Context
Colleagues identify contributors by name. A name change must preserve attribution.

## Options offered and your choice
The user adopted the documented [ClickUp personal settings](https://help.clickup.com/hc/en-us/articles/6311968998167-My-Settings) and confirmed this behavior in the summary. Names cannot be blank and changes preserve attribution across workspaces. Assumed default, confirmed by the user in the summary.

## Decision
The full name must contain a non-whitespace character. Changing it updates the same account in all workspaces without reassigning existing work.

## Consequences
Past contributions remain associated with their author.

## Acceptance criteria
- **Given** a named user, **When** a new name is saved, **Then** the profile shows the new name.
- **Given** two workspace memberships, **When** the user changes their name, **Then** both show the new name and existing work retains its author.
- **Given** an existing name, **When** an empty or whitespace-only name is submitted, **Then** the change is rejected and the original name remains.
