# PRD-221: Task following is a revocable notification subscription

- **Status:** Approved
- **Date:** 2026-12-31
- **Feature:** [FEAT-012](../features/FEAT-012-task-management.md)
- **Related:** [PRD-050](PRD-050-team-mentions.md), [PRD-051](PRD-051-team-assignments.md), [PRD-092](PRD-092-assignment-access.md), [PRD-320](PRD-320-r1-event-delivery.md)

## Context
Assignment and subscription are distinct. A follower may lose access later.

## Options offered and your choice
[Business baseline](../../ref/BUSINESS.md) and [review](../PRODUCT-REVIEW.md) with [reference evidence](https://help.clickup.com/hc/en-us/articles/6309004688663-Add-and-remove-task-followers). Approved under delegated review resolution. Details beyond the sources are local defaults selected under that delegation, without a separate vote.

## Decision
Creators and newly assigned individuals follow automatically. A reader may follow or unfollow. Editors can add or remove eligible readers. Explicit opt-out persists across reassignment until the reader opts back in. Unassignment alone retains a subscription. Losing access removes it. Direct mentions and new assignment events still follow their own preferences.

## Consequences
Following neither grants access nor duplicates notifications.

## Acceptance criteria
- **Given** a newly assigned reader, **When** a colleague comments, **Then** one enabled follower notice arrives.
- **Given** the reader unfollows and is reassigned, **When** a routine update occurs, **Then** no follower notice arrives.
- **Given** a private grant ends, **When** an editor adds the former reader, **Then** no subscription or content is delivered.
