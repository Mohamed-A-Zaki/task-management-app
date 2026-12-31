# PRD-060: Only the primary List supplies inherited task permissions

- **Status:** Superseded by [PRD-308](PRD-308-r1-primary-list-access.md)
- **Release successors:** R1 [PRD-308](PRD-308-r1-primary-list-access.md), R2 [PRD-353](PRD-353-r2-secondary-placements-never-expand-the-home-audience.md)
- **Date:** 2026-12-30
- **Feature:** [FEAT-007](../features/FEAT-007-access-inheritance.md)
- **Related:** [PRD-055](PRD-055-public-inheritance.md), [PRD-056](PRD-056-private-boundaries.md), [PRD-057](PRD-057-permission-precedence.md), [PRD-059](PRD-059-hidden-items.md)

## Context
A task can appear in multiple Lists. A secondary placement must not expose private work or change existing rights.

## Options offered and your choice
Provided by the user in the business description; no options were offered. See [product rules](../../ref/BUSINESS.md).

## Decision
Only the task's primary List supplies List-based inherited access. A direct task grant follows [PRD-057](PRD-057-permission-precedence.md). Secondary Lists neither expand nor reduce task access.

## Consequences
[FEAT-035](../features/FEAT-035-multiple-lists.md) must filter secondary appearances using the same effective task permission.

## Acceptance criteria
- **Given** primary view and secondary full with no task grant, **When** the user tries to edit the task, **Then** only view applies.
- **Given** primary edit and secondary view, **When** the user opens the task, **Then** edit remains available.
- **Given** only secondary List access and no task grant, **When** the user browses that List, **Then** the task is absent.
- **Given** a valid direct comment grant without primary List access, **When** the user follows the task link, **Then** comment applies without opening the parent.
