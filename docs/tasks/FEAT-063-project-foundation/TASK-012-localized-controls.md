# TASK-012: Localize shared controls

- **Status:** Blocked
- **Date:** 2026-12-31
- **Feature:** [FEAT-063](../../features/FEAT-063-project-foundation.md)
- **Kind:** Build
- **Risk:** Medium
- **Depends on:** [TASK-002](TASK-002-frontend-bootstrap.md)
- **Blocked by:** [TASK-002](TASK-002-frontend-bootstrap.md) must be Done
- **Sources:** [PRD-389](../../prds/PRD-389-interface-direction.md), [TDR-026](../../tdrs/TDR-026-radix-components.md), [TDR-027](../../tdrs/TDR-027-tailwind.md), [TDR-028](../../tdrs/TDR-028-lucide.md), [TDR-030](../../tdrs/TDR-030-react-i18next.md), [TDR-031](../../tdrs/TDR-031-logical-layout.md), [TDR-033](../../tdrs/TDR-033-wcag-aa.md), [ARCH-054](../../ARCHITECTURE.md#arch-054), [tokens](../../design-system/tokens.md), [components](../../design-system/components.md), [rtl-and-i18n](../../design-system/rtl-and-i18n.md), [approved screen-free scope](../../design/README.md), [quality matrix](../../QUALITY.md), [closure requirements](../../../ref/TECHNICAL.md)
- **Touches:** frontend/src/app/, frontend/src/shared/, frontend/e2e/
- **Issue:** [#102](https://github.com/Mohamed-A-Zaki/task-management-app/issues/102)

## What
Render shared controls with approved tokens and language direction.

**Out of scope:** Standalone routes and playgrounds.

## Why
[PRD-389](../../prds/PRD-389-interface-direction.md) requires this outcome. Validation feedback must remain readable when language changes.

## How
Blocked: to be planned once [TASK-002](TASK-002-frontend-bootstrap.md) reach Done.

## Acceptance criteria
- **Given** an active validation error, **When** the user switches between Arabic and English, **Then** lang, dir, labels and error text change together.
- **Given** a narrow viewport, **When** keyboard navigation reaches controls, **Then** focus stays visible with logical spacing and no clipped feedback.
- **Given** an empty, loading or failed state, **When** the locale changes, **Then** accessible status text remains localized without exposing raw errors.
- **Given** the [quality matrix](../../QUALITY.md), **When** requesting closure, **Then** applicable Medium checks, local production verification and [section 10 evidence](../../../ref/TECHNICAL.md) are recorded.

## Blockers
[TASK-002](TASK-002-frontend-bootstrap.md) must be Done.

## Open questions
None.

## Planning decisions
Fully determined by the Approved specs listed in Sources. No options were offered.

## Spec changes
None.
