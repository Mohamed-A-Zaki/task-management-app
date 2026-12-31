# PRD-234: Reconnecting editors reconcile against current access and version

- **Status:** Approved
- **Date:** 2026-12-31
- **Feature:** [FEAT-018](../features/FEAT-018-live-activity.md)
- **Related:** [PRD-059](PRD-059-hidden-items.md), [PRD-118](PRD-118-live-fields.md), [PRD-119](PRD-119-shared-description.md)

## Context
A connection can fail during editing. Blind replay could overwrite a collaborator.

## Options offered and your choice
[Business baseline](../../ref/BUSINESS.md) and [review](../PRODUCT-REVIEW.md). Approved under delegated review resolution. Details beyond the sources are local defaults selected under that delegation, without a separate vote.

## Decision
On reconnect refresh rights and current accepted state before replay. Preserve ordinary field order by acceptance, merge independent text operations once and present overlapping incompatible text as an explicit comparison for authorized editors. Keep the shared version until resolution. On revocation clear private cached content and reject queued writes.

## Consequences
Offline work is never represented as already published.

## Acceptance criteria
- **Given** independent paragraphs changed, **When** an editor reconnects, **Then** both appear once.
- **Given** both replace the same words incompatibly, **When** sync runs, **Then** the accepted text remains until an editor resolves.
- **Given** access was revoked offline, **When** the device reconnects, **Then** queued edits fail and restricted content disappears.
