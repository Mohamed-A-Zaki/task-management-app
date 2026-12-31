# PRD-288: File and design connections expose live references only

- **Status:** Approved
- **Date:** 2026-12-31
- **Feature:** [FEAT-057](../features/FEAT-057-connected-tools.md)
- **Related:** [PRD-054](PRD-054-permission-levels.md), [PRD-059](PRD-059-hidden-items.md), [PRD-329](PRD-329-r1-access-recheck.md)

## Context
Designs and files may change outside the Workspace. External permissions remain authoritative.

## Options offered and your choice
[Business baseline](../../ref/BUSINESS.md) and [review](../PRODUCT-REVIEW.md) with [reference evidence](https://help.clickup.com/hc/en-us/articles/6308542207255-Intro-to-cloud-storage). Approved under delegated review resolution. Details beyond the sources are local defaults selected under that delegation, without a separate vote.

## Decision
Editors can attach a selected Google Drive, Dropbox, OneDrive or Figma reference. Resolve the current readable version at open. Source rename or version changes refresh the reference. Removal unlinks only the reference. Never grant provider access or edit the source through a task. An explicit local copy must pass attachment limits and scanning.

## Consequences
Readers with different grants can see different preview availability.

## Acceptance criteria
- **Given** an authorized reader opens a renamed design, **When** the reference refreshes, **Then** its new name appears.
- **Given** a local link is removed, **When** the source is inspected, **Then** the original still exists.
- **Given** provider access is missing, **When** preview is requested, **Then** no restricted name or image appears.
