# PRD-258: A secondary placement cannot broaden the home audience

- **Status:** Approved
- **Date:** 2026-12-31
- **Feature:** [FEAT-035](../features/FEAT-035-multiple-lists.md)
- **Related:** [PRD-308](PRD-308-r1-primary-list-access.md), [PRD-102](PRD-102-move-status-mapping.md), [PRD-153](PRD-153-secondary-lists.md), [PRD-332](PRD-332-r1-space-switches.md), [PRD-337](PRD-337-r1-subtree-move.md), [PRD-353](PRD-353-r2-secondary-placements-never-expand-the-home-audience.md), [PRD-356](PRD-356-r2-strict-mode-depends-on-active-dependencies.md), [PRD-357](PRD-357-r2-placement-settings-retain-secondary-list-data.md), [PRD-375](PRD-375-r2-destination-fields-apply-after-defaults-and-mapping.md)

## Context
A direct task share and a secondary List are different access routes. The secondary context must not expose private membership.

## Options offered and your choice
[Business baseline](../../ref/BUSINESS.md) and [review](../PRODUCT-REVIEW.md) with [reference evidence](https://help.clickup.com/hc/en-us/articles/6309958824727-Tasks-in-Multiple-Lists). Approved under delegated review resolution. Details beyond the sources are local defaults selected under that delegation, without a separate vote.

## Decision
Require full task authority and target creation rights to add or remove a secondary placement. Require current access to the secondary List, home List and task to render that placement. A direct share can open the task itself without revealing either hidden List. Primary changes use the whole-tree move checks. Hide invalid placements immediately, retaining disabled placements under the local tool policy.

## Consequences
Disabling the tool does not permanently erase saved placement choices.

## Acceptance criteria
- **Given** a permitted reader sees both Lists, **When** an editor changes priority, **Then** both routes show the same value.
- **Given** only a direct task grant remains, **When** the reader opens its link, **Then** the task opens but the secondary listing is absent.
- **Given** home access is revoked mid-session, **When** the secondary view refreshes, **Then** the row and count vanish.
