# PRD-194: Assistant answers use only work the requester can read

- **Status:** Approved
- **Date:** 2026-12-31
- **Feature:** [FEAT-058](../features/FEAT-058-assistant-and-credits.md)
- **Related:** [PRD-059](PRD-059-hidden-items.md), [PRD-321](PRD-321-r1-workspace-search.md)

## Context
Search spans tasks, Docs and conversations. Even a summary could disclose private activity.

## Options offered and your choice
Approved under the user's standing instruction. Sources include the [project brief](../../ref/BUSINESS.md) and the [feature scope](../features/FEAT-058-assistant-and-credits.md). See also the [ClickUp reference](https://help.clickup.com/hc/en-us/articles/32907048863895-Deep-Search-with-ClickUp-Brain) for the corresponding product behavior. Project-specific limits come from the brief.

## Decision
Search, summarize and draft from currently readable Workspace sources only. Exclude restricted material from generated text, references, titles and counts. Drafting alone does not send or publish content.

## Consequences
An earlier answer cannot act as a continuing access grant.

## Acceptance criteria
- **Given** a readable task and Doc, **When** the user requests a summary, **Then** both may inform the answer.
- **Given** a draft request, **When** the assistant finishes, **Then** the draft is available without sending.
- **Given** a formerly readable channel, **When** access is revoked before another question, **Then** the channel contributes no content or reference.
