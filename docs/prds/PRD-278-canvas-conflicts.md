# PRD-278: Canvas undo respects subsequent collaborators' edits

- **Status:** Approved
- **Date:** 2026-12-31
- **Feature:** [FEAT-052](../features/FEAT-052-whiteboards.md)
- **Related:** [PRD-182](PRD-182-shared-canvas.md), [PRD-183](PRD-183-canvas-task.md), [PRD-329](PRD-329-r1-access-recheck.md)

## Context
Concurrent object movement can invalidate undo. A linked task can become private independently.

## Options offered and your choice
[Business baseline](../../ref/BUSINESS.md) and [review](../PRODUCT-REVIEW.md) with [reference evidence](https://help.clickup.com/hc/en-us/articles/6326615000471-Intro-to-Whiteboards). Approved under delegated review resolution. Details beyond the sources are local defaults selected under that delegation, without a separate vote.

## Decision
Editors may move and delete objects. Later accepted moves determine position. Deletion wins over stale edits and removes dangling connectors. Undo reverses only the actor's latest unchanged operation after rights checks. Removing a task reference never deletes its task. Resolve preview rights per viewer on every share or refresh.

## Consequences
A stale gesture cannot resurrect an object.

## Acceptance criteria
- **Given** two editors move one note, **When** both changes arrive, **Then** the later accepted position appears.
- **Given** a connector target disappears, **When** the board refreshes, **Then** the connector disappears too.
- **Given** another user edits the object before undo, **When** undo is requested, **Then** their work remains intact.
