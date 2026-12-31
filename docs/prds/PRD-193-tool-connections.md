# PRD-193: Connected tools retain independent access boundaries

- **Status:** Superseded by [PRD-285](PRD-285-connection-lifecycle.md)
- **Date:** 2026-12-31
- **Feature:** [FEAT-057](../features/FEAT-057-connected-tools.md)
- **Related:** [PRD-189](PRD-189-developer-authorization.md), [PRD-059](PRD-059-hidden-items.md)

## Context
Teams link files and updates across providers. Each source has its own audience.

## Options offered and your choice
Approved under the user's standing instruction. Sources include the [project brief](../../ref/BUSINESS.md) and the [feature scope](../features/FEAT-057-connected-tools.md). See also the [ClickUp reference](https://help.clickup.com/hc/en-us/articles/12580135233559-Intro-to-the-App-Center) for the corresponding product behavior. Project-specific limits come from the brief.

## Decision
Support Google Drive, Dropbox and OneDrive file references, Slack and Microsoft Teams updates, GitHub and GitLab development links, Figma design references, Zoom meetings and Zapier or Make workflows. Only operate within active provider grants and Workspace access.

## Consequences
A shared reference does not make a private source public.

## Acceptance criteria
- **Given** a linked design, **When** an authorized reader opens it, **Then** the provider permits access.
- **Given** a file provider is disconnected, **When** a user requests a new link, **Then** that connection is unavailable.
- **Given** a private repository link, **When** an unauthorized reader follows it, **Then** protected content stays hidden.
