# PRD-267: Weekly approval requires a different authorized reviewer

- **Status:** Approved
- **Date:** 2026-12-31
- **Feature:** [FEAT-044](../features/FEAT-044-timesheets.md)
- **Related:** [PRD-041](PRD-041-membership-administration.md), [PRD-167](PRD-167-time-corrections.md), [PRD-168](PRD-168-weekly-approval.md), [PRD-328](PRD-328-r1-voluntary-departure.md), [PRD-372](PRD-372-r3-departing-reviewers-return-assignments-to-the-queue.md)

## Context
A person should not approve their own hours. Approved hours need a traceable correction path.

## Options offered and your choice
[Business baseline](../../ref/BUSINESS.md) and [review](../PRODUCT-REVIEW.md) with [reference evidence](https://help.clickup.com/hc/en-us/articles/27090646766231-Timesheet-approvals). Approved under delegated review resolution. Details beyond the sources are local defaults selected under that delegation, without a separate vote.

## Decision
Owners and Admins assign a different active Owner or Admin to review each week's entries. No self-approval. If none exists hold the submission until one is available. Rejection requires a reason and returns edits to the author. The original reviewer or another independent Admin after departure can reopen with a recorded reason. Preserve the prior locked snapshot, create an editable revision and require resubmission and independent approval.

## Consequences
Reopening never edits the approved evidence in place.

## Acceptance criteria
- **Given** a rejection contains a reason, **When** the author corrects and resubmits, **Then** the reviewer sees the revision.
- **Given** an approved period is reopened, **When** a correction is made, **Then** the earlier approved version is unchanged.
- **Given** the author is the sole reviewer, **When** approval is attempted, **Then** the week waits without self-approval.
