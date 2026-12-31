# PRD-062: Sharing managers can inspect access sources and change direct grants

- **Status:** Approved
- **Date:** 2026-12-30
- **Feature:** [FEAT-008](../features/FEAT-008-sharing-and-guests.md)
- **Related:** [PRD-054](PRD-054-permission-levels.md), [PRD-057](PRD-057-permission-precedence.md), [PRD-059](PRD-059-hidden-items.md), [PRD-309](PRD-309-r1-sharing-authority.md), [PRD-065](PRD-065-share-revocation.md)

## Context
A grant may come from another location or a team. Managers need to understand effective rights without exposing restricted ancestors.

## Options offered and your choice
The user adopted [ClickUp sharing behavior](https://help.clickup.com/hc/en-us/articles/6309266954263-Share-Spaces-Folders-Subfolders-Lists-and-tasks) within the [product rules](../../ref/BUSINESS.md). Show access sources without exposing hidden locations. Assumed default, confirmed by the user in the summary.

## Decision
A user authorized to manage sharing can inspect recipients, their effective access and the source of each grant. They can change direct grants on the selected item. Inherited access identifies its origin only to the extent the manager can see it.

## Consequences
For an inaccessible source the manager can see that access is inherited without learning the hidden source's identity or content.

## Acceptance criteria
- **Given** a sharing manager and an individual grant, **When** the manager changes comment to view, **Then** the effective access reflects the revised grant under the precedence rules.
- **Given** access inherited from a visible List, **When** the manager inspects the task, **Then** the List is identified as the source.
- **Given** a hidden parent supplying access, **When** the manager inspects the source, **Then** inheritance is indicated without disclosing the parent's name, link or content.
