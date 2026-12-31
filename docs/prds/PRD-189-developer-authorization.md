# PRD-189: Developer access is bounded by the authorizing identity

- **Status:** Approved
- **Date:** 2026-12-31
- **Feature:** [FEAT-056](../features/FEAT-056-developer-access.md)
- **Related:** [PRD-059](PRD-059-hidden-items.md), [PRD-324](PRD-324-r2-usage-allowances.md), [PRD-369](PRD-369-r4-public-developer-requests-share-a-workspace-minute-window.md)

## Context
Individuals and distributed apps need distinct authorization paths. Neither should expand the user's rights.

## Options offered and your choice
Approved under the user's standing instruction. Sources include the [project brief](../../ref/BUSINESS.md) and the [feature scope](../features/FEAT-056-developer-access.md). See also the [ClickUp reference](https://help.clickup.com/hc/en-us/articles/6303422883095-Create-your-own-app-with-the-ClickUp-API) for the corresponding product behavior. Project-specific limits come from the brief.

## Decision
Personal tokens authorize individual REST API use. Third-party apps use OAuth grants. Honor current permissions, revocation and the plan's per-minute limit for each request.

## Consequences
A grant cannot keep access after the user loses it.

## Acceptance criteria
- **Given** a permitted personal token, **When** a readable task is requested, **Then** its allowed data is returned.
- **Given** a granted app, **When** the member loses item access, **Then** the next request excludes the item.
- **Given** a revoked grant, **When** the app requests work, **Then** the request fails.
