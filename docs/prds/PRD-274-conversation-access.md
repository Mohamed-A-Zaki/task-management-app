# PRD-274: Chat visibility follows current channel and participant rights

- **Status:** Approved
- **Date:** 2026-12-31
- **Feature:** [FEAT-050](../features/FEAT-050-messaging.md)
- **Related:** [PRD-054](PRD-054-permission-levels.md), [PRD-059](PRD-059-hidden-items.md), [PRD-309](PRD-309-r1-sharing-authority.md), [PRD-329](PRD-329-r1-access-recheck.md), supersedes [PRD-179](PRD-179-chat-audience.md)

## Context
Direct conversations and linked work have different audiences. Search cannot broaden either one. This decision supersedes [PRD-179](PRD-179-chat-audience.md).

## Options offered and your choice
[Business baseline](../../ref/BUSINESS.md) and [review](../PRODUCT-REVIEW.md) with [reference evidence](https://help.clickup.com/hc/en-us/articles/30090074843415-What-are-Channels). Approved under delegated review resolution. Details beyond the sources are local defaults selected under that delegation, without a separate vote.

## Decision
Owners, Admins and Members can create public, private and Space or List linked channels. Linked creation requires full location rights. Channel managers control membership within role limits. Public channels follow Workspace visibility, private channels require membership and linked channels also require location access. Direct and group messages are participant-only. Recheck search, pins, threads, mentions, reactions and unread counts on membership changes. A mention never invites an outsider.

## Consequences
Losing linked access removes live and historical visibility immediately.

## Acceptance criteria
- **Given** an eligible channel manager adds a member, **When** the member opens a private thread, **Then** permitted history appears.
- **Given** a participant leaves a linked List, **When** their feed refreshes, **Then** channel previews and counts disappear.
- **Given** a nonparticipant searches direct messages, **When** a matching message exists, **Then** no result appears.
