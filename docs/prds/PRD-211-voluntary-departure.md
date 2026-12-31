# PRD-211: Departure removes live responsibilities without restoring them on rejoin

- **Status:** Superseded by [PRD-328](PRD-328-r1-voluntary-departure.md)
- **Release successors:** R1 [PRD-328](PRD-328-r1-voluntary-departure.md), R3 [PRD-372](PRD-372-r3-departing-reviewers-return-assignments-to-the-queue.md), R5 [PRD-373](PRD-373-r5-deprovisioning-performs-ordinary-membership-cleanup.md)
- **Date:** 2026-12-31
- **Feature:** [FEAT-005](../features/FEAT-005-membership.md)
- **Related:** [PRD-036](PRD-036-owner-departure.md), [PRD-045](PRD-045-invitation-acceptance.md), [PRD-046](PRD-046-membership-removal.md), [PRD-052](PRD-052-team-removal.md), [PRD-115](PRD-115-assigned-comments.md), [PRD-168](PRD-168-weekly-approval.md)

## Context
Departure can be voluntary. Outstanding work still needs an owner.

## Options offered and your choice
[Business baseline](../../ref/BUSINESS.md) and [review](../PRODUCT-REVIEW.md) with [reference evidence](https://help.clickup.com/hc/en-us/articles/6310514663319-Remove-someone-from-a-Workspace). Approved under delegated review resolution. Details beyond the sources are local defaults selected under that delegation, without a separate vote.

## Decision
Non-owners may confirm their own departure. Apply the same cleanup on removal or deprovisioning. End direct and Team grants, pending invitations issued by the person and individual assignments including comments and checklist items. Keep unresolved work open, return pending reviews to the admin queue and preserve authorship. Rejoin only by a new valid grant.

## Consequences
Other Workspaces and independent Team assignments remain intact.

## Acceptance criteria
- **Given** a departing reviewer, **When** removal completes, **Then** pending reviews return to the queue.
- **Given** a former participant rejoins, **When** they open shared work, **Then** old private grants do not return.
- **Given** an Owner has not transferred, **When** they try to leave, **Then** ownership is preserved.
