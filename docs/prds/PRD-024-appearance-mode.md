# PRD-024: Users can follow the device or choose light or dark mode

- **Status:** Approved
- **Date:** 2026-12-30
- **Feature:** [FEAT-003](../features/FEAT-003-personal-profile.md)
- **Related:** [PRD-023](PRD-023-interface-language.md), [PRD-025](PRD-025-interface-color.md)

## Context
Lighting preferences vary by person and device. A fixed preference should survive device appearance changes.

## Options offered and your choice
The user adopted the documented [ClickUp appearance modes](https://help.clickup.com/hc/en-us/articles/6309134405655-Dark-Mode). The initial mode follows the device. Assumed default, confirmed by the user in the summary.

## Decision
The initial mode follows the device. Users can select automatic, light or dark mode.

## Consequences
A fixed mode takes precedence over the device preference.

## Acceptance criteria
- **Given** automatic mode, **When** the device changes from light to dark, **Then** the interface becomes dark.
- **Given** fixed light mode, **When** the device switches to dark, **Then** the interface stays light.
- **Given** fixed dark mode, **When** the device switches to light, **Then** the interface stays dark.
- **Given** a device in light mode, **When** the user returns from fixed dark to automatic, **Then** the interface becomes light.
