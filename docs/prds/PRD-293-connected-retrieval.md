# PRD-293: Connected search includes only explicitly enabled readable sources

- **Status:** Approved
- **Date:** 2026-12-31
- **Feature:** [FEAT-058](../features/FEAT-058-assistant-and-credits.md)
- **Related:** [PRD-321](PRD-321-r1-workspace-search.md), [PRD-194](PRD-194-assistant-access.md), [PRD-329](PRD-329-r1-access-recheck.md), [PRD-374](PRD-374-r5-assistant-responses-recheck-permissions-at-delivery.md)

## Context
Workspace search and AI retrieval can span a provider. A connected account does not make its whole repository public.

## Options offered and your choice
[Business baseline](../../ref/BUSINESS.md) and [review](../PRODUCT-REVIEW.md) with [reference evidence](https://help.clickup.com/hc/en-us/articles/24640565638935-Connected-Search-and-ClickUp-AI). Approved under delegated review resolution. Details beyond the sources are local defaults selected under that delegation, without a separate vote.

## Decision
An Owner or Admin enables provider search for the Workspace. Each user separately opts into their own permitted Drive, OneDrive, Dropbox or connected work references. Label the source and honor provider and local permissions before retrieval and again before presentation. Remove inaccessible results, excerpts and generated answers on failure or revocation. Leave unrelated providers outside search scope.

## Consequences
Unavailable providers cannot be replaced by stale private results.

## Acceptance criteria
- **Given** a user enables one readable folder, **When** Arabic search matches a file, **Then** the labeled result links to its source.
- **Given** the same account connects another folder without selecting it, **When** search runs, **Then** that folder is absent.
- **Given** the source is revoked during generation, **When** the answer completes, **Then** no derived content is delivered.
