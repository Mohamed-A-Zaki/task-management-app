# PRD-243: Keyboard actions respect focus and the current surface

- **Status:** Approved
- **Date:** 2026-12-31
- **Feature:** [FEAT-026](../features/FEAT-026-global-search.md)
- **Related:** [PRD-023](PRD-023-interface-language.md), [PRD-316](PRD-316-r1-quick-undo.md), [PRD-321](PRD-321-r1-workspace-search.md), [PRD-134](PRD-134-task-recovery.md)

## Context
Global commands can conflict with text editing. A disconnected app must not imply a successful write.

## Options offered and your choice
[Business baseline](../../ref/BUSINESS.md) and [review](../PRODUCT-REVIEW.md) with [reference evidence](https://help.clickup.com/hc/en-us/articles/6309030550167-Use-keyboard-shortcuts). Approved under delegated review resolution. Details beyond the sources are local defaults selected under that delegation, without a separate vote.

## Decision
Support Ctrl or Command plus K for search, arrows and Enter for results, Escape to dismiss, and Ctrl or Command plus Z for eligible latest moves or deletions outside editors. Inside an editor preserve text undo. Use logical RTL focus order. Offer installation where supported. When disconnected show a clear unavailable state, retain only a nonprivate shell after reload and require revalidation before reconnecting.

## Consequences
Installed and browser sessions obey the same permissions.

## Acceptance criteria
- **Given** focus is in rich text, **When** undo runs, **Then** only the text edit is reversed.
- **Given** an RTL result picker closes, **When** Escape is pressed, **Then** focus returns to the initiating control.
- **Given** an installed session reloads offline, **When** a private URL is opened, **Then** no cached private content or false success appears.
