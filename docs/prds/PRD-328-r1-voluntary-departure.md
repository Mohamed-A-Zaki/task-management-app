# PRD-328: Leaving a Workspace removes live responsibilities

- **Status:** Approved
- **Date:** 2026-12-31
- **Release:** R1
- **Feature:** [FEAT-005](../features/FEAT-005-membership.md)
- **Related:** [PRD-036](PRD-036-owner-departure.md), [PRD-045](PRD-045-invitation-acceptance.md), [PRD-046](PRD-046-membership-removal.md), [PRD-052](PRD-052-team-removal.md), [PRD-115](PRD-115-assigned-comments.md), supersedes [PRD-211](PRD-211-voluntary-departure.md) for R1

## Context
Departure can be voluntary. Outstanding work still needs an owner.

## Options offered and your choice
The user chose option A to separate release records and adopt the reviewed scope recommendations. The [release plan](../../ref/BUSINESS.md) governs timing. This split retains the source decisions and their evidence within the stated scope. It does not resolve outstanding review questions by default.

## Decision
Non-owners may confirm departure. On departure or removal end direct and Team grants, pending invitations issued by the participant and individual task, comment and checklist assignments. Keep unresolved work open and preserve authorship. Rejoining requires a fresh valid grant.

## Consequences
Departed participants retain attribution without outstanding assignments.

## Acceptance criteria
- **Given** a former participant rejoins, **When** they open shared work, **Then** old private grants do not return.
- **Given** an Owner has not transferred, **When** they try to leave, **Then** ownership is preserved.
- **Given** an assigned commenter leaves, **When** cleanup completes, **Then** the action remains unresolved without the departed assignee.
