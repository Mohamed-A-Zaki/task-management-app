# PRD-383: Personal List placement

- **Status:** Approved
- **Date:** 2026-12-31
- **Release:** R1
- **Feature:** [FEAT-025](../features/FEAT-025-my-work.md)
- **Related:** [PRD-341](PRD-341-r1-personal-queue.md), [PRD-068](PRD-068-folder-hierarchy.md), [PRD-074](PRD-074-list-management.md), [PRD-311](PRD-311-r1-space-creation.md)

## Context
Each participant needs a private Personal List in each participating Workspace. Lists require a parent and users may lack permission to create one.

## Options offered and your choice
The user approved 1A on 2026-12-31. Option A uses a system-managed Space in each Workspace. Option B places Personal Lists outside the Space hierarchy. Option C defers the decision.

## Decision
The system manages one dedicated Space per Workspace and creates each participant's private Personal List directly under it. Each participant can see only their own Personal List in that Space. Receiving a List grants no management rights on the Space and no access to sibling Lists.

## Consequences
Participants do not need to create the Space or List themselves. Their existing role limits on creating Spaces and Lists remain in effect.

## Acceptance criteria
- **Given** two participants in one Workspace, **When** their Personal Lists are provisioned, **Then** both Lists have the same dedicated Space as their direct parent.
- **Given** a participant with a Personal List, **When** they browse the Space or follow a direct link to another participant's List, **Then** the other List is hidden and access is denied.
- **Given** a participant who cannot create Spaces, **When** the system provides their Personal List, **Then** they can use it without acquiring permission to create or manage Spaces.
- **Given** a participant in two Workspaces, **When** they switch Workspaces, **Then** each Personal List belongs to the dedicated Space in its own Workspace.
