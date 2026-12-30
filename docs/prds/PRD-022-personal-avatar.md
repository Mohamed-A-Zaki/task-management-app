# PRD-022: Users can customize their personal avatar

- **Status:** Approved
- **Date:** 2026-12-30
- **Feature:** [FEAT-003](../features/FEAT-003-personal-profile.md)
- **Related:** [PRD-021](PRD-021-full-name.md), [PRD-025](PRD-025-interface-color.md)

## Context
An avatar helps teammates distinguish contributors. Some users prefer to avoid sharing a photo.

## Options offered and your choice
The user adopted the documented [ClickUp personal settings](https://help.clickup.com/hc/en-us/articles/6311968998167-My-Settings) and confirmed this behavior in the summary.

## Decision
Users can choose a default avatar color, upload a personal image or remove their uploaded image.

## Consequences
Removing a photo returns the user to a default avatar.

## Acceptance criteria
- **Given** a default avatar, **When** the user selects a color, **Then** the avatar uses that color.
- **Given** a default avatar, **When** an image upload succeeds, **Then** the image replaces the default avatar.
- **Given** an uploaded image, **When** the user removes it, **Then** the default avatar appears.
- **Given** an existing avatar, **When** the user cancels the image selection, **Then** the avatar is unchanged.
