# Technical decisions

## R1 foundations and registration

[Technical decision 46](../../ref/TECHNICAL.md#auth-46) is superseded. Decision 76 points to this group. Approval covers design choices only. Runtime verification is outstanding.

| ID | Decision | Status |
|---|---|---|
| [TDR-001](TDR-001-passport.md) | Use @nestjs/passport in NestJS Identity | Approved |
| [TDR-002](TDR-002-local-strategy.md) | Use Passport Local for email and password | Approved |
| [TDR-003](TDR-003-google-oauth.md) | Use Passport Google OAuth 2.0 | Approved |
| [TDR-004](TDR-004-argon2id.md) | Hash passwords with Argon2id | Approved |
| [TDR-005](TDR-005-server-sessions.md) | Manage server sessions with express-session | Approved |
| [TDR-006](TDR-006-session-store.md) | Store sessions in PostgreSQL | Approved |
| [TDR-007](TDR-007-route-guards.md) | Protect NestJS routes with Guards | Approved |
| [TDR-008](TDR-008-totp.md) | Verify TOTP in the Identity module | Approved |
| [TDR-009](TDR-009-session-cookie.md) | Use HttpOnly, Secure and SameSite session cookies | Approved |
| [TDR-010](TDR-010-strict-typescript.md) | Use strict TypeScript and Node.js LTS | Approved |
| [TDR-011](TDR-011-npm.md) | Manage dependencies with npm | Approved |
| [TDR-012](TDR-012-project-layout.md) | Keep frontend and backend independent | Approved |
| [TDR-013](TDR-013-modular-monolith.md) | Run a modular monolith with separate entry points | Approved |
| [TDR-014](TDR-014-nestjs.md) | Build the backend with NestJS | Approved |
| [TDR-015](TDR-015-react-vite.md) | Build a React SPA with Vite | Approved |
| [TDR-016](TDR-016-postgresql.md) | Use PostgreSQL as the relational database | Approved |
| [TDR-017](TDR-017-prisma.md) | Use Prisma for data access | Approved |
| [TDR-018](TDR-018-redis-bullmq.md) | Use Redis and BullMQ for queued work | Approved |
| [TDR-019](TDR-019-rest-openapi.md) | Publish a versioned REST contract with OpenAPI | Approved |
| [TDR-020](TDR-020-zod.md) | Validate API DTOs and forms with Zod | Approved |
| [TDR-021](TDR-021-cli-pinning.md) | Record exact generator versions at project creation | Approved |
| [TDR-022](TDR-022-openapi-typescript.md) | Generate only TypeScript types with openapi-typescript | Approved |
| [TDR-023](TDR-023-code-based-routing.md) | Define TanStack Router routes in TypeScript | Approved |
| [TDR-024](TDR-024-server-state.md) | Keep server state in TanStack Query | Approved |
| [TDR-025](TDR-025-ui-state.md) | Use Zustand for shared UI state | Approved |
| [TDR-026](TDR-026-radix-components.md) | Use shadcn/ui with Radix UI primitives | Approved |
| [TDR-027](TDR-027-tailwind.md) | Style the frontend with Tailwind CSS | Approved |
| [TDR-028](TDR-028-lucide.md) | Use Lucide for interface icons | Approved |
| [TDR-029](TDR-029-registration-forms.md) | Connect React Hook Form to Zod validation | Approved |
| [TDR-030](TDR-030-react-i18next.md) | Bind i18next to React with react-i18next | Approved |
| [TDR-031](TDR-031-logical-layout.md) | Use logical CSS properties for RTL and LTR | Approved |
| [TDR-032](TDR-032-feature-organization.md) | Organize frontend code by feature | Approved |
| [TDR-033](TDR-033-wcag-aa.md) | Use WCAG 2.1 AA as the accessibility baseline | Approved |
| [TDR-034](TDR-034-workspace-rls.md) | Isolate workspaces with PostgreSQL row-level security | Approved |
| [TDR-035](TDR-035-postgres-version.md) | Require PostgreSQL 18 or a compatible newer release | Approved |
| [TDR-036](TDR-036-native-uuidv7.md) | Generate UUIDv7 identifiers in PostgreSQL | Approved |
| [TDR-037](TDR-037-tenant-foreign-keys.md) | Scope tenant relationships with composite foreign keys | Approved |
| [TDR-038](TDR-038-tenant-transactions.md) | Run tenant queries through withTenant transactions | Approved |
| [TDR-039](TDR-039-membership-context.md) | Verify membership before setting workspace context | Approved |
| [TDR-040](TDR-040-database-roles.md) | Separate app, migrator and system database roles | Approved |
| [TDR-041](TDR-041-utc-instants.md) | Store instants as timestamptz and use UTC | Approved |
| [TDR-042](TDR-042-expand-contract.md) | Evolve schemas through expand and contract | Approved |
| [TDR-043](TDR-043-migration-deploy.md) | Apply migrations once per deployment through GitHub Actions | Approved |
| [TDR-044](TDR-044-permissions.md) | Centralize authorization in common/permissions | Approved |
| [TDR-045](TDR-045-redis-limits.md) | Share request limits through Redis | Approved |
| [TDR-046](TDR-046-login-window.md) | Use a Redis sorted set for each login failure window | Approved |
| [TDR-047](TDR-047-csrf-sessions.md) | Bind CSRF tokens to server sessions | Approved |
| [TDR-048](TDR-048-cookie-lax.md) | Set the session cookie explicitly to SameSite=Lax | Approved |
| [TDR-049](TDR-049-google-return.md) | Validate OAuth state on the Google GET callback | Approved |
| [TDR-050](TDR-050-content-security-policy.md) | Enforce a Content Security Policy on the web application | Approved |
| [TDR-051](TDR-051-asvs-level-two.md) | Verify applicable controls against OWASP ASVS Level 2 | Approved |
| [TDR-052](TDR-052-secret-storage.md) | Separate deployment secrets from repository configuration | Approved |
| [TDR-053](TDR-053-encryption-boundaries.md) | Protect transport, recoverable secrets and backups | Approved |
| [TDR-054](TDR-054-transactional-outbox.md) | Commit delivery events with domain changes | Approved |
| [TDR-055](TDR-055-consumer-retries.md) | Make consumers idempotent and retain failed work | Approved |
| [TDR-056](TDR-056-realtime-gateway.md) | Use Socket.IO with a Redis adapter for the R1 gateway | Approved |
| [TDR-057](TDR-057-transactional-mail.md) | Use SMTP and React Email for account messages | Approved |
| [TDR-058](TDR-058-unit-tests.md) | Use Vitest for unit tests | Approved |
| [TDR-059](TDR-059-integration-tests.md) | Use Testcontainers with real PostgreSQL and Redis | Approved |
| [TDR-060](TDR-060-browser-tests.md) | Run Playwright journeys in Arabic and English | Approved |
| [TDR-061](TDR-061-permission-matrix.md) | Test each endpoint against roles and workspace boundaries | Approved |
| [TDR-062](TDR-062-load-tests.md) | Measure release performance with k6 | Approved |
| [TDR-063](TDR-063-delivery-pipelines.md) | Use separate GitHub Actions pipelines for both projects | Approved |
| [TDR-064](TDR-064-environment-parity.md) | Validate production Compose locally before staging | Approved |
| [TDR-065](TDR-065-vps-hosting.md) | Run the R1 stack on a Hostinger VPS with Docker Compose | Approved |
| [TDR-066](TDR-066-server-provisioning.md) | Keep repeatable server setup in deploy/ | Approved |
| [TDR-067](TDR-067-observability.md) | Correlate logs, traces, errors and health signals | Approved |
| [TDR-068](TDR-068-backup-recovery.md) | Use pgBackRest with continuous WAL archiving | Approved |
| [TDR-069](TDR-069-code-quality.md) | Enforce module boundaries with ESLint and format with Prettier | Approved |
| [TDR-070](TDR-070-identity-link-hmac.md) | Derive identity mail tokens with HMAC | Approved |
| [TDR-071](TDR-071-prisma-session-store.md) | Use a Prisma adapter for express-session | Approved |
| [TDR-072](TDR-072-persistent-cookie.md) | Renew persistent authentication cookies within browser limits | Approved |
| [TDR-073](TDR-073-quality-commands.md) | Standardize npm quality scripts per project | Approved |
| [TDR-074](TDR-074-development-reload.md) | Run live development services with Docker Compose | Approved |

## Stack at a glance

| Area | Choice |
|---|---|
| passport | [Use @nestjs/passport in NestJS Identity](TDR-001-passport.md) |
| local-strategy | [Use Passport Local for email and password](TDR-002-local-strategy.md) |
| google-oauth | [Use Passport Google OAuth 2.0](TDR-003-google-oauth.md) |
| argon2id | [Hash passwords with Argon2id](TDR-004-argon2id.md) |
| server-sessions | [Manage server sessions with express-session](TDR-005-server-sessions.md) |
| session-store | [Store sessions in PostgreSQL](TDR-006-session-store.md) |
| route-guards | [Protect NestJS routes with Guards](TDR-007-route-guards.md) |
| totp | [Verify TOTP in the Identity module](TDR-008-totp.md) |
| session-cookie | [Use HttpOnly, Secure and SameSite session cookies](TDR-009-session-cookie.md) |
| strict-typescript | [Use strict TypeScript and Node.js LTS](TDR-010-strict-typescript.md) |
| npm | [Manage dependencies with npm](TDR-011-npm.md) |
| project-layout | [Keep frontend and backend independent](TDR-012-project-layout.md) |
| modular-monolith | [Run a modular monolith with separate entry points](TDR-013-modular-monolith.md) |
| nestjs | [Build the backend with NestJS](TDR-014-nestjs.md) |
| react-vite | [Build a React SPA with Vite](TDR-015-react-vite.md) |
| postgresql | [Use PostgreSQL as the relational database](TDR-016-postgresql.md) |
| prisma | [Use Prisma for data access](TDR-017-prisma.md) |
| redis-bullmq | [Use Redis and BullMQ for queued work](TDR-018-redis-bullmq.md) |
| rest-openapi | [Publish a versioned REST contract with OpenAPI](TDR-019-rest-openapi.md) |
| zod | [Validate API DTOs and forms with Zod](TDR-020-zod.md) |
| cli-pinning | [Record exact generator versions at project creation](TDR-021-cli-pinning.md) |
| openapi-typescript | [Generate only TypeScript types with openapi-typescript](TDR-022-openapi-typescript.md) |
| code-based-routing | [Define TanStack Router routes in TypeScript](TDR-023-code-based-routing.md) |
| server-state | [Keep server state in TanStack Query](TDR-024-server-state.md) |
| ui-state | [Use Zustand for shared UI state](TDR-025-ui-state.md) |
| radix-components | [Use shadcn/ui with Radix UI primitives](TDR-026-radix-components.md) |
| tailwind | [Style the frontend with Tailwind CSS](TDR-027-tailwind.md) |
| lucide | [Use Lucide for interface icons](TDR-028-lucide.md) |
| registration-forms | [Connect React Hook Form to Zod validation](TDR-029-registration-forms.md) |
| react-i18next | [Bind i18next to React with react-i18next](TDR-030-react-i18next.md) |
| logical-layout | [Use logical CSS properties for RTL and LTR](TDR-031-logical-layout.md) |
| feature-organization | [Organize frontend code by feature](TDR-032-feature-organization.md) |
| wcag-aa | [Use WCAG 2.1 AA as the accessibility baseline](TDR-033-wcag-aa.md) |
| workspace-rls | [Isolate workspaces with PostgreSQL row-level security](TDR-034-workspace-rls.md) |
| postgres-version | [Require PostgreSQL 18 or a compatible newer release](TDR-035-postgres-version.md) |
| native-uuidv7 | [Generate UUIDv7 identifiers in PostgreSQL](TDR-036-native-uuidv7.md) |
| tenant-foreign-keys | [Scope tenant relationships with composite foreign keys](TDR-037-tenant-foreign-keys.md) |
| tenant-transactions | [Run tenant queries through withTenant transactions](TDR-038-tenant-transactions.md) |
| membership-context | [Verify membership before setting workspace context](TDR-039-membership-context.md) |
| database-roles | [Separate app, migrator and system database roles](TDR-040-database-roles.md) |
| utc-instants | [Store instants as timestamptz and use UTC](TDR-041-utc-instants.md) |
| expand-contract | [Evolve schemas through expand and contract](TDR-042-expand-contract.md) |
| migration-deploy | [Apply migrations once per deployment through GitHub Actions](TDR-043-migration-deploy.md) |
| permissions | [Centralize authorization in common/permissions](TDR-044-permissions.md) |
| redis-limits | [Share request limits through Redis](TDR-045-redis-limits.md) |
| login-window | [Use a Redis sorted set for each login failure window](TDR-046-login-window.md) |
| csrf-sessions | [Bind CSRF tokens to server sessions](TDR-047-csrf-sessions.md) |
| cookie-lax | [Set the session cookie explicitly to SameSite=Lax](TDR-048-cookie-lax.md) |
| google-return | [Validate OAuth state on the Google GET callback](TDR-049-google-return.md) |
| content-security-policy | [Enforce a Content Security Policy on the web application](TDR-050-content-security-policy.md) |
| asvs-level-two | [Verify applicable controls against OWASP ASVS Level 2](TDR-051-asvs-level-two.md) |
| secret-storage | [Separate deployment secrets from repository configuration](TDR-052-secret-storage.md) |
| encryption-boundaries | [Protect transport, recoverable secrets and backups](TDR-053-encryption-boundaries.md) |
| transactional-outbox | [Commit delivery events with domain changes](TDR-054-transactional-outbox.md) |
| consumer-retries | [Make consumers idempotent and retain failed work](TDR-055-consumer-retries.md) |
| realtime-gateway | [Use Socket.IO with a Redis adapter for the R1 gateway](TDR-056-realtime-gateway.md) |
| transactional-mail | [Use SMTP and React Email for account messages](TDR-057-transactional-mail.md) |
| unit-tests | [Use Vitest for unit tests](TDR-058-unit-tests.md) |
| integration-tests | [Use Testcontainers with real PostgreSQL and Redis](TDR-059-integration-tests.md) |
| browser-tests | [Run Playwright journeys in Arabic and English](TDR-060-browser-tests.md) |
| permission-matrix | [Test each endpoint against roles and workspace boundaries](TDR-061-permission-matrix.md) |
| load-tests | [Measure release performance with k6](TDR-062-load-tests.md) |
| delivery-pipelines | [Use separate GitHub Actions pipelines for both projects](TDR-063-delivery-pipelines.md) |
| environment-parity | [Validate production Compose locally before staging](TDR-064-environment-parity.md) |
| vps-hosting | [Run the R1 stack on a Hostinger VPS with Docker Compose](TDR-065-vps-hosting.md) |
| server-provisioning | [Keep repeatable server setup in deploy/](TDR-066-server-provisioning.md) |
| observability | [Correlate logs, traces, errors and health signals](TDR-067-observability.md) |
| backup-recovery | [Use pgBackRest with continuous WAL archiving](TDR-068-backup-recovery.md) |
| code-quality | [Enforce module boundaries with ESLint and format with Prettier](TDR-069-code-quality.md) |
| identity-link-hmac | [Derive identity mail tokens with HMAC](TDR-070-identity-link-hmac.md) |
| prisma-session-store | [Use a Prisma adapter for express-session](TDR-071-prisma-session-store.md) |
| persistent-cookie | [Renew persistent authentication cookies within browser limits](TDR-072-persistent-cookie.md) |
| quality-commands | [Standardize npm quality scripts per project](TDR-073-quality-commands.md) |
| development-reload | [Run live development services with Docker Compose](TDR-074-development-reload.md) |

## Version policy

Use the latest compatible stable releases at project start after checking documentation and licensing. Select Node.js LTS. Pin npm dependencies in the owning project lockfile and record exact one-off CLI versions under [TDR-021](TDR-021-cli-pinning.md). The [architecture](../../ref/ARCHITECTURE.md) places frontend API code under shared/api. The generated declaration filename is a convention for the CLI example.

## R1 reference behavior

[ClickUp security defaults](https://help.clickup.com/hc/en-us/articles/21797055143575-Default-security-settings) describe non-expiring sessions. [ClickUp Google sign-in](https://help.clickup.com/hc/en-us/articles/21579340362135-Sign-in-with-Google) retains required second-factor checks. Compare these behaviors against [PRD-011](../prds/PRD-011-session-duration.md) and [PRD-014](../prds/PRD-014-sign-in-completion.md) in browser tests. Keep [explicit linking](../prds/PRD-007-google-linking.md) and the local account protection rules. This comparison does not establish full product parity.

## Not approved (pending)

No pending decisions in this group. The wider R1 technical review remains open.

## Deferred decisions

- Resolve actual generator versions at project creation. The commands are templates until that review.
