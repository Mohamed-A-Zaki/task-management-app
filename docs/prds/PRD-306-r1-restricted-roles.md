# PRD-306: Restricted roles see only shared work

- **Status:** Approved
- **Date:** 2026-12-31
- **Release:** R1
- **Feature:** [FEAT-005](../features/FEAT-005-membership.md)
- **Related:** [PRD-039](PRD-039-workspace-roles.md), [PRD-042](PRD-042-invitation-scope.md), [PRD-327](PRD-327-r1-scoped-invitations.md), supersedes [PRD-040](PRD-040-restricted-roles.md) for R1

## Context
External collaborators need project-specific access. Internal contributors may also work within a limited scope.

## Options offered and your choice
The user chose option A to separate release records and adopt the reviewed scope recommendations. The [release plan](../../ref/BUSINESS.md) governs timing. This split retains the source decisions and their evidence within the stated scope. It does not resolve outstanding review questions by default.

## Decision
Limited Members see only shared work and cannot create Spaces. Guests may access only explicitly shared Folders, Subfolders, Lists and tasks within their grant. Guests cannot browse the member directory.

## Consequences
A shared task exposes neither the directory nor its parent.

## Acceptance criteria
- **Given** a Limited Member with one shared List, **When** they browse workspace content, **Then** only shared work is visible.
- **Given** a Limited Member, **When** they request a new Space, **Then** creation is denied.
- **Given** a Guest with a shared Task, **When** they open that Task, **Then** access follows its share without granting unrelated content.
- **Given** a Guest, **When** they request the member directory, **Then** access is denied.
