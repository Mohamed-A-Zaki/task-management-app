# PRD-311: Only Owners, Admins and Members create Spaces

- **Status:** Approved
- **Date:** 2026-12-31
- **Release:** R1
- **Feature:** [FEAT-009](../features/FEAT-009-spaces-and-folders.md)
- **Related:** [PRD-032](PRD-032-workspace-onboarding.md), [PRD-039](PRD-039-workspace-roles.md), [PRD-306](PRD-306-r1-restricted-roles.md), supersedes [PRD-067](PRD-067-space-creation.md) for R1

## Context
Teams organize their work in Spaces within a workspace. Creation authority depends on the current membership.

## Options offered and your choice
The user chose option A to separate release records and adopt the reviewed scope recommendations. The [release plan](../../ref/BUSINESS.md) governs timing. This split retains the source decisions and their evidence within the stated scope. It does not resolve outstanding review questions by default.

## Decision
Owners, Admins and Members may create Spaces in their current Workspace. Limited Members and Guests cannot create Spaces.

## Consequences
A Folder-level permission does not confer Workspace creation rights.

## Acceptance criteria
- **Given** an Owner, Admin or Member, **When** they create a Space, **Then** the new Space belongs to the selected workspace.
- **Given** a Limited Member with full access to a Folder, **When** they request a new Space, **Then** creation is denied.
- **Given** a Guest who owns a different workspace, **When** they try to create a Space here, **Then** creation is denied.
