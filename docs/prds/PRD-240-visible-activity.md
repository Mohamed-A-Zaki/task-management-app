# PRD-240: Activity reveals only permitted events in stable order

- **Status:** Approved
- **Date:** 2026-12-31
- **Feature:** [FEAT-023](../features/FEAT-023-activity-and-embeds.md)
- **Related:** [PRD-059](PRD-059-hidden-items.md), [PRD-127](PRD-127-activity-history.md), [PRD-128](PRD-128-external-embeds.md)

## Context
Historical changes can expose private work. Simultaneous edits need predictable order.

## Options offered and your choice
[Business baseline](../../ref/BUSINESS.md) and [review](../PRODUCT-REVIEW.md) with [reference evidence](https://help.clickup.com/hc/en-us/articles/6310079875095-Intro-to-Activity-view). Approved under delegated review resolution. Details beyond the sources are local defaults selected under that delegation, without a separate vote.

## Decision
Record creation, field change, assignment, comment, move, share, archive, deletion and restore in acceptance order, newest first with stable ties. Keep item activity for the life of the retained item. Recheck target and actor visibility, omit hidden events and replace inaccessible actors with a generic label. Recheck embeds at open and refresh without preserving a revoked preview.

## Consequences
Activity history cannot substitute for administrative audit retention.

## Acceptance criteria
- **Given** simultaneous edits, **When** the feed reloads, **Then** the order is unchanged.
- **Given** an actor becomes inaccessible, **When** a visible event opens, **Then** no actor details appear.
- **Given** an embed or target loses access, **When** the view refreshes, **Then** no cached preview or private event appears.
