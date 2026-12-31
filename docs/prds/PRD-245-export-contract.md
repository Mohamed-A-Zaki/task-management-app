# PRD-245: Only Owners and Admins can retrieve a Workspace export

- **Status:** Superseded by [PRD-342](PRD-342-r1-export-contract.md)
- **Release successors:** R1 [PRD-342](PRD-342-r1-export-contract.md), R2 [PRD-362](PRD-362-r2-document-discovery-and-exports-recheck-page-access.md), R4 [PRD-363](PRD-363-r4-search-and-workspace-exports-respect-conversation-membership.md), R3 [PRD-364](PRD-364-r3-workspace-reports-and-time-exports-enforce-current-rights.md)
- **Date:** 2026-12-31
- **Feature:** [FEAT-028](../features/FEAT-028-export-and-audit.md)
- **Related:** [PRD-058](PRD-058-private-administration.md), [PRD-059](PRD-059-hidden-items.md), [PRD-137](PRD-137-workspace-export.md), [PRD-138](PRD-138-basic-audit.md), [PRD-213](PRD-213-access-recheck.md)

## Context
A complete export needs defined coverage. A privileged role is not a blanket private share.

## Options offered and your choice
[Business baseline](../../ref/BUSINESS.md) and [review](../PRODUCT-REVIEW.md) with [reference evidence](https://help.clickup.com/hc/en-us/articles/6310786693015-How-do-I-export-my-Workspace-s-data). Approved under delegated review resolution. Details beyond the sources are local defaults selected under that delegation, without a separate vote.

## Decision
Owner and Admin can request an inventory and portable copy of readable locations, tasks, fields, relationships, comments, clean attachments, Docs, messages, time, reports, settings and membership data in the released scope. Exclude credentials, restricted content and private notes. Report omissions without hidden titles. Deliver only to the still-authorized requester for 24 hours. Invalidate on audience change and require regeneration. Keep table exports separate.

## Consequences
Even the Owner cannot export unshared private work by default.

## Acceptance criteria
- **Given** an Admin requests a permitted export, **When** it completes, **Then** the inventory reconciles counts and attachments.
- **Given** a link reaches 24 hours, **When** it is requested, **Then** the requester must regenerate.
- **Given** a Member or demoted requester, **When** they request the file, **Then** no file is returned.
