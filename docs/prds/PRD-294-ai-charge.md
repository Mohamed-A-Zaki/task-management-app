# PRD-294: A completed AI operation consumes one disclosed credit

- **Status:** Approved
- **Date:** 2026-12-31
- **Feature:** [FEAT-058](../features/FEAT-058-assistant-and-credits.md)
- **Related:** [PRD-324](PRD-324-r2-usage-allowances.md), [PRD-194](PRD-194-assistant-access.md), [PRD-195](PRD-195-credit-pool.md), [PRD-346](PRD-346-r2-usage-windows.md), [PRD-370](PRD-370-r5-ai-capacity-follows-active-eligible-seats-and-utc.md)

## Context
Shared credits can be spent concurrently. The local product needs predictable charges independent of the future provider.

## Options offered and your choice
[Business baseline](../../ref/BUSINESS.md) and [review](../PRODUCT-REVIEW.md) with [reference evidence](https://help.clickup.com/hc/en-us/articles/44297094474391-AI-Credits-availability-and-limits). Approved under delegated review resolution. Details beyond the sources are local defaults selected under that delegation, without a separate vote.

## Decision
Charge one credit per successful requested answer, draft, field result, suggestion set, meeting summary, dictation, image or agent reasoning step. Show the unit cost and maximum approved spend first. Reserve from the current Workspace before work. Charge each usable authorized result once, release failed, withheld or cancelled outputs and bill only successful parts of a batch. Resolve reservations against their original month without carryover. Ordinary manual actions and non-AI search do not spend AI credits.

## Consequences
A retry of the same operation cannot charge twice.

## Acceptance criteria
- **Given** three field results are requested, **When** two usable results arrive and one fails, **Then** two credits are spent.
- **Given** two requests compete for the final credit, **When** both begin, **Then** one reservation succeeds.
- **Given** access is revoked before delivery, **When** the result is withheld, **Then** the reservation is released.
