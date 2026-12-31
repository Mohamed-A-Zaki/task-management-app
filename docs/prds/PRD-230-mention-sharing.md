# PRD-230: Individual mentions require an explicit share when access is missing

- **Status:** Approved
- **Date:** 2026-12-31
- **Feature:** [FEAT-016](../features/FEAT-016-task-discussions.md)
- **Related:** [PRD-050](PRD-050-team-mentions.md), [PRD-051](PRD-051-team-assignments.md), [PRD-054](PRD-054-permission-levels.md), [PRD-059](PRD-059-hidden-items.md), [PRD-092](PRD-092-assignment-access.md), [PRD-303](PRD-303-threaded-feedback.md)

## Context
A mention can expose a private title. Assignment does not itself grant access.

## Options offered and your choice
[Business baseline](../../ref/BUSINESS.md) and [review](../PRODUCT-REVIEW.md) with [reference evidence](https://help.clickup.com/hc/en-us/articles/6309266954263-Share-Spaces-Folders-Subfolders-Lists-and-tasks). Approved under delegated review resolution. Details beyond the sources are local defaults selected under that delegation, without a separate vote.

## Decision
Before a personal mention of an inaccessible user, offer an authorized explicit share under current role rules. On refusal or missing authority leave plain text without a live mention, assignment, preview or notification. An outside invitation must be accepted before any delivery. Team mentions remain restricted to eligible members.

## Consequences
Typing a name alone cannot disclose private work.

## Acceptance criteria
- **Given** an authorized author confirms sharing, **When** a verified recipient gains access, **Then** the mention may notify them.
- **Given** the author declines, **When** the comment is posted, **Then** only plain text remains.
- **Given** a pending invitee, **When** the comment is delivered, **Then** no private notice is sent.
