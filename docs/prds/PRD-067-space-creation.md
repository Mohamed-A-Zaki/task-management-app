# PRD-067: Owners, Admins and Members can create Spaces

- **Status:** Superseded by [PRD-311](PRD-311-r1-space-creation.md)
- **Release successors:** R1 [PRD-311](PRD-311-r1-space-creation.md), R2 [PRD-355](PRD-355-r2-all-space-activation-paths-share-the-commercial-cap.md)
- **Date:** 2026-12-30
- **Feature:** [FEAT-009](../features/FEAT-009-spaces-and-folders.md)
- **Related:** [PRD-032](PRD-032-workspace-onboarding.md), [PRD-039](PRD-039-workspace-roles.md), [PRD-040](PRD-040-restricted-roles.md), [PRD-073](PRD-073-active-space-limit.md)

## Context
Teams organize their work in Spaces within a workspace. Creation authority depends on the current membership.

## Options offered and your choice
Provided by the user in the business description; no options were offered. See [product rules](../../ref/BUSINESS.md).

## Decision
Owners, Admins and Members may create a Space in their workspace within its active Space limit. Limited Members and Guests cannot create Spaces.

## Consequences
A different role in another workspace does not change this permission.

## Acceptance criteria
- **Given** an Owner, Admin or Member below the limit, **When** they create a Space, **Then** the new Space belongs to the selected workspace.
- **Given** a Limited Member with full access to a Folder, **When** they request a new Space, **Then** creation is denied.
- **Given** a Guest who owns a different workspace, **When** they try to create a Space here, **Then** creation is denied.
