# PRD-212: Team changes recompute recipients before delivery

- **Status:** Approved
- **Date:** 2026-12-31
- **Feature:** [FEAT-006](../features/FEAT-006-teams.md)
- **Related:** [PRD-048](PRD-048-team-membership.md), [PRD-050](PRD-050-team-mentions.md), [PRD-051](PRD-051-team-assignments.md), [PRD-052](PRD-052-team-removal.md), [PRD-057](PRD-057-permission-precedence.md), [PRD-320](PRD-320-r1-event-delivery.md)

## Context
A person can have several access sources. Removing a roster entry may or may not remove access.

## Options offered and your choice
[Business baseline](../../ref/BUSINESS.md) and [review](../PRODUCT-REVIEW.md). Approved under delegated review resolution. Details beyond the sources are local defaults selected under that delegation, without a separate vote.

## Decision
Recompute access for each delivery and outstanding Team assignment after roster changes. Preserve independent rights and the group assignment. Notify a person once per event and channel even through multiple Teams. A former teammate needs an independent subscription or recipient reason.

## Consequences
Past Team membership never confers future notification rights.

## Acceptance criteria
- **Given** two mentioned Teams overlap, **When** an eligible person belongs to both, **Then** one notice per enabled channel arrives.
- **Given** a former teammate retains a direct grant, **When** a Team-only mention occurs, **Then** they may read but receive no Team delivery.
- **Given** all grants disappear, **When** a queued notice runs, **Then** no preview or notification is sent.
