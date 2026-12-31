# PRD-369: Public developer requests share a Workspace minute window

- **Status:** Approved
- **Date:** 2026-12-31
- **Release:** R4
- **Feature:** [FEAT-056](../features/FEAT-056-developer-access.md)
- **Related:** [PRD-324](PRD-324-r2-usage-allowances.md), [PRD-344](PRD-344-r1-beta-access.md), [PRD-346](PRD-346-r2-usage-windows.md), [PRD-189](PRD-189-developer-authorization.md), supersedes [PRD-143](PRD-143-usage-allowances.md), [PRD-249](PRD-249-beta-access.md), [PRD-252](PRD-252-usage-windows.md) for R4

## Context
Automation, AI and API consumption have different units. The tier order is Free, Core, Business, Enterprise.

## Options offered and your choice
The user chose option A to separate release records and adopt the reviewed scope recommendations. The [release plan](../../ref/BUSINESS.md) governs timing. This split retains the source decisions and their evidence within the stated scope. It does not resolve outstanding review questions by default.

## Decision
Public access starts with developer access. Count across all tokens per Workspace per UTC minute. Free, Core, Business and Enterprise allow respectively 100, 100, 1000 and 10000 requests. Do not create separate allowances per token.

## Consequences
A second credential does not add capacity.

## Acceptance criteria
- **Given** two Core tokens together reach 100, **When** usage is checked, **Then** the allowance is exhausted.
- **Given** the next UTC minute begins, **When** a valid request arrives, **Then** capacity is available.
- **Given** a Business client sends request 1001 in one minute, **When** the request is evaluated, **Then** it is limited.
