# PRD-032: A named workspace starts with a Space from a template

- **Status:** Approved
- **Date:** 2026-12-30
- **Feature:** [FEAT-004](../features/FEAT-004-workspace-lifecycle.md)
- **Related:** [PRD-031](PRD-031-workspace-participation.md), [PRD-033](PRD-033-workspace-owner.md)

## Context
A new team needs a place to organize its work. A solo user needs the same starting point without inviting anyone.

## Options offered and your choice
Provided by the user in the business description; no options were offered. See [workspace rules](../../ref/BUSINESS.md). The name cannot be blank. Assumed default, confirmed by the user in the summary.

## Decision
The creator supplies a workspace name containing at least one non-whitespace character, optionally invites people and creates the first Space from a template.

## Consequences
Skipping invitations does not block setup. Invitation management belongs to [FEAT-005](../features/FEAT-005-membership.md).

## Acceptance criteria
- **Given** a valid name and invited teammates, **When** the creator completes onboarding with a template, **Then** the first Space uses that template.
- **Given** a solo creator, **When** the creator skips invitations and completes template setup, **Then** the workspace has its first Space.
- **Given** a blank or whitespace-only name, **When** the creator submits it, **Then** setup cannot finish with that name.
