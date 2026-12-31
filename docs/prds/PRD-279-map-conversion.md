# PRD-279: Mind Map edits obey creation and move rules

- **Status:** Approved
- **Date:** 2026-12-31
- **Feature:** [FEAT-053](../features/FEAT-053-mind-maps-and-maps.md)
- **Related:** [PRD-184](PRD-184-mind-map.md), [PRD-333](PRD-333-r1-creation-validation.md), [PRD-337](PRD-337-r1-subtree-move.md), [PRD-377](PRD-377-r4-external-writes-follow-destination-validation.md)

## Context
A freeform node is not automatically work. Hierarchy changes must retain visible meaning.

## Options offered and your choice
[Business baseline](../../ref/BUSINESS.md) and [review](../PRODUCT-REVIEW.md) with [reference evidence](https://help.clickup.com/hc/en-us/articles/6310295262231-Create-and-share-a-Mind-Map). Approved under delegated review resolution. Details beyond the sources are local defaults selected under that delegation, without a separate vote.

## Decision
Explicitly convert a selected freeform node to a task only after previewing its title, target and required values. Replace it with a permission-checked reference on success. Reparenting a task branch uses the complete subtree move rules. Removing a visual reference never deletes the task.

## Consequences
An invalid conversion leaves the drawing editable.

## Acceptance criteria
- **Given** a valid node is confirmed, **When** conversion succeeds, **Then** one new linked task appears.
- **Given** a branch would exceed maximum depth, **When** the user drops it, **Then** its original parent remains.
- **Given** a hidden target is linked, **When** a reader opens the diagram, **Then** no title or location leaks.
