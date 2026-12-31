# PRD-114: Task replies stay attached to their discussion

- **Status:** Superseded by [PRD-303](PRD-303-threaded-feedback.md)
- **Date:** 2026-12-31
- **Feature:** [FEAT-016](../features/FEAT-016-task-discussions.md)
- **Related:** [PRD-054](PRD-054-permission-levels.md), [PRD-051](PRD-051-team-assignments.md)

## Context
Several conversations can run on one task. Readers need to follow a reply in context.

## Options offered and your choice
Approved under the user's standing instruction. Sources include the [project brief](../../ref/BUSINESS.md) and the [feature scope](../features/FEAT-016-task-discussions.md). See also the [ClickUp reference](https://help.clickup.com/hc/en-us/articles/6311126397591-Assign-comments) for the corresponding product behavior. Project-specific limits come from the brief.

## Decision
People with comment access can post rich text, mention people or Teams, attach files, react and reply in a thread. Authors can schedule publication, edit or delete their own comments. Full access permits deleting another person's comment.

## Consequences
A mention never grants task access.

## Acceptance criteria
- **Given** a scheduled reply, **When** its publication time arrives, **Then** it appears under its original comment.
- **Given** two authors, **When** one edits their own text, **Then** the other author's text stays unchanged.
- **Given** comment access only, **When** a user tries to delete another author's reply, **Then** the reply remains.
