# PRD-027: Users decide whether to adopt a detected timezone change

- **Status:** Approved
- **Date:** 2026-12-30
- **Feature:** [FEAT-003](../features/FEAT-003-personal-profile.md)
- **Related:** [PRD-026](PRD-026-personal-timezone.md)

## Context
Travel may change the device clock. A traveler may still work on their home schedule.

## Options offered and your choice
The user adopted the documented [ClickUp personal settings](https://help.clickup.com/hc/en-us/articles/6311968998167-My-Settings) and confirmed this behavior in the summary.

## Decision
When change notifications are enabled and the device enters a different timezone, users can adopt it, keep the current zone or keep it and disable future prompts.

## Consequences
A detected change alone does not replace the selected timezone.

## Acceptance criteria
- **Given** an enabled prompt and a new device zone, **When** the user accepts, **Then** the new zone becomes the preference.
- **Given** a timezone prompt, **When** the user declines, **Then** the selected zone remains unchanged.
- **Given** the user declined and disabled alerts, **When** the device changes zones again, **Then** no prompt appears and the preference stays unchanged.
