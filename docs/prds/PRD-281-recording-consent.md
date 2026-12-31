# PRD-281: Meetings require participant consent before recording

- **Status:** Approved
- **Date:** 2026-12-31
- **Feature:** [FEAT-054](../features/FEAT-054-calls-and-recordings.md)
- **Related:** [PRD-116](PRD-116-attachment-size.md), [PRD-117](PRD-117-attachment-scan.md), [PRD-186](PRD-186-syncup-capacity.md), [PRD-187](PRD-187-recorded-clips.md), [PRD-329](PRD-329-r1-access-recheck.md)

## Context
A personal screen clip differs from a recorded call. Late arrivals can change the audience.

## Options offered and your choice
[Business baseline](../../ref/BUSINESS.md) and [review](../PRODUCT-REVIEW.md) with [reference evidence](https://help.clickup.com/hc/en-us/articles/30463405364759-SyncUps-feature-availability-and-limits). Approved under delegated review resolution. Details beyond the sources are local defaults selected under that delegation, without a separate vote.

## Decision
Keep the local 50-person call ceiling. Only a host with attachment rights may start meeting recording after every participant consents. Display active capture and pause before a new participant contributes until consent is received. Stop on withdrawal. Store the result as a scanned attachment in the announced destination with its access and Trash rules. Standalone clips remain separate. Leaving a call does not expand access.

## Consequences
A refusal permits continuing the call without recording.

## Acceptance criteria
- **Given** all participants consent, **When** the host starts capture, **Then** everyone sees recording status.
- **Given** a new person joins, **When** consent is pending, **Then** capture pauses.
- **Given** a participant withdraws, **When** the host continues the call, **Then** capture stops and no later speech is included.
