# PRD-233: File capacity is reserved before upload and released exactly once

- **Status:** Approved
- **Date:** 2026-12-31
- **Feature:** [FEAT-017](../features/FEAT-017-attachments.md)
- **Related:** [PRD-054](PRD-054-permission-levels.md), [PRD-344](PRD-344-r1-beta-access.md), [PRD-117](PRD-117-attachment-scan.md)

## Context
Two files can compete for the final storage. An unfinished scan cannot make a file public.

## Options offered and your choice
[Business baseline](../../ref/BUSINESS.md) and [review](../PRODUCT-REVIEW.md) with [reference evidence](https://help.clickup.com/hc/en-us/articles/6309666546199-Add-attachments-to-tasks). Approved under delegated review resolution. Details beyond the sources are local defaults selected under that delegation, without a separate vote.

## Decision
Comment rights permit comment attachments and edit rights permit direct task files. Count committed and pending bytes together. Use decimal MB and GB. Reject excess before acceptance. Failed, cancelled or unsafe uploads release reserved space and cannot be downloaded. A failed scan requires a fresh clean scan before delivery. Trash counts until permanent deletion. Free capacity only after the last retained copy is removed.

## Consequences
A concurrent request cannot exceed the pool.

## Acceptance criteria
- **Given** two uploads compete for one remaining slot, **When** both finish, **Then** only the fitting file commits.
- **Given** the file exactly fills capacity, **When** it passes scanning, **Then** authorized readers can download.
- **Given** a scan fails twice, **When** cleanup runs, **Then** space returns once and no link works.
