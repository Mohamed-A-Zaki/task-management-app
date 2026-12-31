# PRD-039: Roles apply independently in each workspace

- **Status:** Approved
- **Date:** 2026-12-30
- **Feature:** [FEAT-005](../features/FEAT-005-membership.md)
- **Related:** [PRD-033](PRD-033-workspace-owner.md), [PRD-034](PRD-034-workspace-switching.md), [PRD-306](PRD-306-r1-restricted-roles.md), [PRD-041](PRD-041-membership-administration.md)

## Context
One account may work for different organizations. Authority must stay within the current membership.

## Options offered and your choice
Provided by the user in the business description; no options were offered. See [membership rules](../../ref/BUSINESS.md).

## Decision
Each account holds one role per workspace. Owners and Admins manage settings, with deletion and ownership transfer reserved for the Owner. Members can access public content and create Spaces and tasks.

## Consequences
An administrative role does not grant automatic access to private content.

## Acceptance criteria
- **Given** a Member, **When** they open public work and create a Space or task, **Then** the role permits these operations.
- **Given** an Admin in one workspace who is a Member in another, **When** they switch to the latter, **Then** admin rights do not follow.
- **Given** an Admin, **When** they request ownership transfer or deletion, **Then** the action is denied.
