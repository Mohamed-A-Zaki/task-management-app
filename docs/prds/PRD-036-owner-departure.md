# PRD-036: The Owner must transfer ownership before leaving

- **Status:** Approved
- **Date:** 2026-12-30
- **Feature:** [FEAT-004](../features/FEAT-004-workspace-lifecycle.md)
- **Related:** [PRD-033](PRD-033-workspace-owner.md), [PRD-035](PRD-035-ownership-transfer.md)

## Context
Ordinary departure must never leave a workspace without an owner. Starting a transfer is insufficient to establish a successor.

## Options offered and your choice
Provided by the user in the business description; no options were offered. See [workspace rules](../../ref/BUSINESS.md).

## Decision
The current Owner cannot leave the workspace until ownership has successfully transferred.

## Consequences
Once transfer succeeds the former Owner can leave as an Admin under the ordinary membership rules.

## Acceptance criteria
- **Given** an Owner who has completed transfer, **When** the former Owner requests departure, **Then** the ownership restriction no longer applies.
- **Given** a sole participant who owns the workspace, **When** they try to leave, **Then** departure is blocked.
- **Given** a cancelled or failed transfer, **When** the Owner tries to leave, **Then** the Owner remains a member.
