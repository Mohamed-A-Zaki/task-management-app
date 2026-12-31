# PRD-283: Developer grants have explicit operations and revocable scope

- **Status:** Approved
- **Date:** 2026-12-31
- **Feature:** [FEAT-056](../features/FEAT-056-developer-access.md)
- **Related:** [PRD-059](PRD-059-hidden-items.md), [PRD-324](PRD-324-r2-usage-allowances.md), [PRD-189](PRD-189-developer-authorization.md), [PRD-329](PRD-329-r1-access-recheck.md), [PRD-346](PRD-346-r2-usage-windows.md), [PRD-369](PRD-369-r4-public-developer-requests-share-a-workspace-minute-window.md)

## Context
A connected application can act long after authorization. A broad account role alone is insufficient.

## Options offered and your choice
[Business baseline](../../ref/BUSINESS.md) and [review](../PRODUCT-REVIEW.md) with [reference evidence](https://help.clickup.com/hc/en-us/articles/6303422883095-Create-your-own-app-with-the-ClickUp-API). Approved under delegated review resolution. Details beyond the sources are local defaults selected under that delegation, without a separate vote.

## Decision
Personal tokens belong to one user. OAuth apps receive explicit consent per Workspace and operation covering location reads, task reads, task creation or updates, comments and webhook management. Unlisted operations require a separate decision. Intersect scopes with the user's current rights and plan for every request. Users revoke their own grants and Owners or Admins can disconnect apps in their Workspace. Stop queued access immediately. Apply the shared Workspace rate window.

## Consequences
Revoking one Workspace grant cannot disconnect an unrelated Workspace.

## Acceptance criteria
- **Given** a read-only app, **When** it reads an accessible task, **Then** only permitted fields return.
- **Given** a second token is used at the shared minute cap, **When** a request arrives, **Then** the same cap applies.
- **Given** a grant is revoked while work is queued, **When** the app attempts a change, **Then** no write occurs.
