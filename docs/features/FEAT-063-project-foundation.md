# FEAT-063: Project Foundation

- **Status:** Building
- **Date:** 2026-12-31
- **Epic:** [EPIC-025](../epics/EPIC-025-platform-foundation.md)
- **Depends on:** None
- **Issue:** [#90](https://github.com/Mohamed-A-Zaki/task-management-app/issues/90)

## Summary
R1 starts here before [registration and sign-in](FEAT-001-registration-and-sign-in.md). The team must demonstrate the shared foundation in a local production-like environment under [technical sections 9 and 10](../../ref/TECHNICAL.md).

## In scope
- Build and verify both applications independently in CI and run them together locally with Docker and production configuration.
- Establish PostgreSQL persistence, Prisma migrations and a tested rollback path.
- Provide shared authentication and session infrastructure, security headers and rate limiting.
- Enforce workspace isolation and server-side permissions with tests.
- Support transactional event delivery, queued work and authorized realtime connections.
- Provide shared design tokens, Arabic and English resources and bidirectional layouts.
- Demonstrate safe logging, error tracking, actionable alerts, backups and verified restoration.

## Out of scope
- Registration, verification, recovery, Google linking and sign-in screens remain in [FEAT-001](FEAT-001-registration-and-sign-in.md).
- Production deployment and later-release work are outside this feature.

## Scope decision
On 2026-12-31 the owner approved a separate R1 foundation epic and feature before identity implementation. The proposed task numbers are provisional. Review the quality matrix, session store adapter and cookie persistence at the technical decision step before task approval.
