# PRD-342: Owner and Admin exports respect the current audience

- **Status:** Approved
- **Date:** 2026-12-31
- **Release:** R1
- **Feature:** [FEAT-028](../features/FEAT-028-export-and-audit.md)
- **Related:** [PRD-307](PRD-307-r1-private-administration.md), [PRD-059](PRD-059-hidden-items.md), [PRD-322](PRD-322-r1-workspace-export.md), [PRD-138](PRD-138-basic-audit.md), [PRD-329](PRD-329-r1-access-recheck.md), supersedes [PRD-245](PRD-245-export-contract.md) for R1

## Context
A complete export needs defined coverage. A privileged role is not a blanket private share.

## Options offered and your choice
The user chose option A to separate release records and adopt the reviewed scope recommendations. The [release plan](../../ref/BUSINESS.md) governs timing. This split retains the source decisions and their evidence within the stated scope. It does not resolve outstanding review questions by default.

## Decision
Allow Owner and Admin to request an inventory and portable copy of readable locations, tasks, fields, comments, clean files, settings and membership data. Exclude credentials, restricted content and private notes. Report omissions without hidden titles. Deliver only to the authorized requester for 24 hours. Invalidate on audience change and require regeneration. Table exports remain separate.

## Consequences
A changed audience requires a fresh export.

## Acceptance criteria
- **Given** an Admin requests a permitted export, **When** it completes, **Then** the inventory reconciles counts and attachments.
- **Given** a link reaches 24 hours, **When** it is requested, **Then** the requester must regenerate.
- **Given** a Member or demoted requester, **When** they request the file, **Then** no file is returned.
