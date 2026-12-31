# PRD-063: Free guests have read-only access to eligible shared items

- **Status:** Superseded by [PRD-310](PRD-310-r1-guest-sharing-limits.md)
- **Release successors:** R1 [PRD-310](PRD-310-r1-guest-sharing-limits.md), R2 [PRD-350](PRD-350-r2-doc-publishing-and-direct-guest-access-remain-distinct.md), R2 [PRD-354](PRD-354-r2-guest-permissions-and-seat-checks-follow-the-commercial.md)
- **Date:** 2026-12-30
- **Feature:** [FEAT-008](../features/FEAT-008-sharing-and-guests.md)
- **Related:** [PRD-040](PRD-040-restricted-roles.md), [PRD-048](PRD-048-team-membership.md), [PRD-054](PRD-054-permission-levels.md), [PRD-057](PRD-057-permission-precedence.md), [PRD-061](PRD-061-sharing-authority.md)

## Context
The product reserves configurable guest permissions for Core and above. Nested folders need an explicit eligibility rule.

## Options offered and your choice
**Question:** Approve the six sharing and guest decisions, including showing permission sources and treating a Subfolder like a Folder for guests?

| # | Option | Recommended | Your choice |
|---|---|---|---|
| A | Approve and write the files with read-only Free guests because customization starts at Core | Yes | Yes |
| B | Approve with read and comment access for Free guests | | |
| C | Change something else | | |
| D | Not decided yet | | |

**Outcome:** Approved: option A chosen.

## Decision
Guests may receive access only to shared Folders, Subfolders, Lists, Tasks and Docs. A Subfolder follows the Folder rule. Free guests are limited to view, including through team grants. From Core onward the sharer may choose a higher level within role limits. Team membership never opens a Space or the member directory to a Guest.

## Consequences
Apply the plan ceiling to effective access regardless of grant source. The item still requires an applicable share.

## Acceptance criteria
- **Given** a Free guest with a shared Subfolder, **When** they open it, **Then** they can read its accessible content but cannot comment.
- **Given** a Free guest in a team with full task access, **When** they try to edit or share that task, **Then** both actions are denied and access is limited to view.
- **Given** a Core guest with an explicit comment grant on a Doc, **When** they comment, **Then** the comment is allowed.
- **Given** a Guest on any plan in a team with Space access, **When** they request the Space or directory, **Then** neither is available.
