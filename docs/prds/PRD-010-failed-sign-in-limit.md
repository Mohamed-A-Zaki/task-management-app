# PRD-010: Five failed attempts within 15 minutes block the same source and account pair for 15 minutes from the fifth failure

- **Status:** Approved
- **Date:** 2026-12-30
- **Feature:** [FEAT-001](../features/FEAT-001-registration-and-sign-in.md)
- **Related:** [PRD-014](PRD-014-sign-in-completion.md), [PRD-011](PRD-011-session-duration.md)

## Context
Repeated guesses require friction. A shared error avoids disclosing registered addresses.

## Options offered and your choice
Five failed attempts within 15 minutes block the same source and account pair for 15 minutes from the fifth failure. Failure messages do not reveal account existence. Assumed default, confirmed by the user in the summary.

## Decision
Five failed attempts within 15 minutes block the same source and account pair for 15 minutes from the fifth failure. Failure messages do not reveal account existence.

## Consequences
Other sources or accounts do not inherit this pair's block.

## Acceptance criteria
- **Given** four recent failures, **When** a fifth attempt is made, **Then** the attempt is evaluated.
- **Given** five failures in ten minutes, **When** the same pair retries before the block ends, **Then** the attempt is blocked.
- **Given** a blocked pair, **When** exactly 15 minutes have passed since the fifth failure, **Then** the next attempt is evaluated.
- **Given** known and unknown addresses, **When** invalid credentials are submitted, **Then** both receive the same generic failure.
- **Given** a blocked pair, **When** another source tries the account, **Then** this block does not apply.
