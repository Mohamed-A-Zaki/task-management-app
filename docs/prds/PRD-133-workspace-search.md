# PRD-133: Global search returns only currently readable results

- **Status:** Superseded by [PRD-321](PRD-321-r1-workspace-search.md)
- **Release successors:** R1 [PRD-321](PRD-321-r1-workspace-search.md), R2 [PRD-362](PRD-362-r2-document-discovery-and-exports-recheck-page-access.md), R4 [PRD-363](PRD-363-r4-search-and-workspace-exports-respect-conversation-membership.md)
- **Date:** 2026-12-31
- **Feature:** [FEAT-026](../features/FEAT-026-global-search.md)
- **Related:** [PRD-059](PRD-059-hidden-items.md)

## Context
Work can be written in Arabic or English. Users need one place to find it.

## Options offered and your choice
Approved under the user's standing instruction. Sources include the [project brief](../../ref/BUSINESS.md) and the [feature scope](../features/FEAT-026-global-search.md). See also the [ClickUp reference](https://help.clickup.com/hc/en-us/articles/6533695640343-What-is-the-AI-Command-Bar) for the corresponding product behavior. Project-specific limits come from the brief.

## Decision
Ctrl+K opens the command palette with keyboard navigation and Arabic and English search across tasks, Docs, Chat and comments. Include accessible archived tasks and exclude inaccessible results, snippets and counts.

## Consequences
A direct shortcut has the same access checks as navigation.

## Acceptance criteria
- **Given** an Arabic comment, **When** its reader searches matching Arabic text, **Then** the comment is discoverable.
- **Given** an archived task, **When** a reader searches its title, **Then** it can still be found.
- **Given** access was revoked, **When** a former reader repeats a search, **Then** no result or snippet reveals the item.
