# PRD-098: Each workflow has four groups and one default starting status

- **Status:** Approved
- **Date:** 2026-12-31
- **Feature:** [FEAT-013](../features/FEAT-013-status-workflows.md)
- **Related:** [PRD-086](PRD-086-status-inheritance.md), [PRD-099](PRD-099-closed-status.md)

## Context
Teams need a predictable starting point for new tasks. Some teams distinguish several stages before work begins.

## Options offered and your choice
The [project brief](../../ref/BUSINESS.md) defines the groups. [Manage task statuses](https://help.clickup.com/hc/en-us/articles/6309452618647-Manage-task-statuses) defines the Open type. [Not Started statuses](https://help.clickup.com/hc/en-us/articles/6309432702103-Not-Started-Statuses) documents additional waiting stages. Assumed default, confirmed by the user in the summary.

## Decision
Each effective status set has four groups named Not Started, Active, Done and Closed. Not Started contains exactly one Open-type status, the default for new tasks. Other Not Started statuses are allowed. Active represents work in progress.

## Consequences
Additional waiting stages do not change the default. [PRD-086](PRD-086-status-inheritance.md) governs who may customize the set.

## Acceptance criteria
- **Given** a List with an inherited workflow, **When** you create a task without specifying a status, **Then** the task starts in the inherited Open-type status.
- **Given** a workflow with an Open-type status, **When** you add another waiting stage under Not Started, **Then** the new stage is available and Open remains the default.
- **Given** a workflow with one Open-type status, **When** you try to remove the only Open type or add a second one, **Then** the change is rejected.
