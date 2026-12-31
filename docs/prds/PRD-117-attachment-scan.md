# PRD-117: Only scanned attachments are downloadable

- **Status:** Approved
- **Date:** 2026-12-31
- **Feature:** [FEAT-017](../features/FEAT-017-attachments.md)
- **Related:** [PRD-059](PRD-059-hidden-items.md)

## Context
Shared files may contain malware. Readers need protection before retrieving a file.

## Options offered and your choice
Approved under the user's standing instruction. Sources include the [project brief](../../ref/BUSINESS.md) and the [feature scope](../features/FEAT-017-attachments.md). See also the [ClickUp reference](https://help.clickup.com/hc/en-us/articles/6309666546199-Add-attachments-to-tasks) for the corresponding product behavior. Project-specific limits come from the brief.

## Decision
An attachment requires a clean malware scan and current access to its parent before download. Pending, failed and unsafe scans do not qualify.

## Consequences
A previously copied link cannot bypass either check.

## Acceptance criteria
- **Given** a clean file, **When** an authorized reader downloads it, **Then** the file is delivered.
- **Given** an unfinished scan, **When** a reader requests the file, **Then** download remains unavailable.
- **Given** an unsafe file or revoked access, **When** a download is requested, **Then** no file is delivered.
