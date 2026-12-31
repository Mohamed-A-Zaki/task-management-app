# Nasaq Architecture

This document records approved R1 changes for Project Foundation and registration and sign-in. The [original baseline](../ref/ARCHITECTURE.md) is read-only. Other features remain outside this review.

## R1 registration and sign-in ([FEAT-001](features/FEAT-001-registration-and-sign-in.md))

This section specializes the existing modular monolith. Only the module and feature `index.ts` files expose public APIs. Keep migrations in `backend/prisma/` and API and worker startup in `backend/src/entrypoints/`.

### Backend

```text
backend/src/modules/identity/
  index.ts                    Public exports
  identity.module.ts          NestJS wiring
  http/
    controllers/              REST endpoints
    strategies/               Passport Local and Google
    guards/                   Server access checks
    schemas/                  Zod request validation
  application/
    registration/             Create accounts
    sign-in/                  Authenticate and link Google explicitly
    verification/             Issue and consume email proof
    password-reset/           Recovery and revocation
    sessions/                 Start and end sessions
  domain/
    rules/                    Pure policies
    events/                   Event definitions
  data/
    repositories/             Prisma access
    session-store/            PostgreSQL session persistence
    login-attempts/           Redis failure windows
  jobs/                       Identity mail consumers
  tests/                      Module tests
```

**[ARCH-042](#arch-042)** Passport strategies and NestJS guards MUST stay in `identity/http/`. Controllers delegate to application use cases. Validate OAuth state against the initiating session and operation. Enforce access on the server even when a route is hidden in the UI ([TDR-001](tdrs/TDR-001-passport.md), [TDR-002](tdrs/TDR-002-local-strategy.md), [TDR-003](tdrs/TDR-003-google-oauth.md), [TDR-007](tdrs/TDR-007-route-guards.md), [TDR-049](tdrs/TDR-049-google-return.md)).

**[ARCH-043](#arch-043)** HTTP and job adapters MUST invoke `identity/application/` for identity operations. Require original authentication and explicit linking for existing password accounts. Complete required factors before granting authenticated access. Pending email verification permits correction, resend and sign-out without workspace access. Keep domain rules independent of NestJS, HTTP and Prisma ([PRD-007](prds/PRD-007-google-linking.md), [PRD-008](prds/PRD-008-pending-access.md), [PRD-014](prds/PRD-014-sign-in-completion.md)).

**[ARCH-044](#arch-044)** Identity persistence MUST stay in `identity/data/`. Use global [identity tables](DATABASE.md#r1-identity) outside tenant context. Keep server sessions in PostgreSQL and source/account failure windows in Redis. Reset credentials and revoke sessions in one transaction. Session age or inactivity alone MUST NOT revoke access ([TDR-005](tdrs/TDR-005-server-sessions.md), [TDR-006](tdrs/TDR-006-session-store.md), [TDR-034](tdrs/TDR-034-workspace-rls.md), [TDR-046](tdrs/TDR-046-login-window.md), [PRD-011](prds/PRD-011-session-duration.md), [PRD-204](prds/PRD-204-password-recovery.md)).

### Frontend

```text
frontend/src/
  routes/                     Thin page composition
  features/auth/
    index.ts                  Public exports
    components/               Presentation
    hooks/                    Behavior and TanStack Query
    services/                 Requests and query keys
    schemas/                  Form validation
    stores/                   Zustand UI state only
    lib/                      Pure helpers
  shared/
    api/                      Generated schema.d.ts and HTTP client
    components/ui/            Shared controls
    i18n/                     Arabic and English resources
```

**[ARCH-045](#arch-045)** The [15 approved screens](design/README.md) MUST use the auth feature and [design system](design-system/README.md). Keep tokens and themes in `app/styles/`, use logical CSS properties and derive direction from language. Generate types from `backend/openapi.json` per [TDR-022](tdrs/TDR-022-openapi-typescript.md). Never import backend source. Await server confirmation for authentication changes and keep server data in TanStack Query ([TDR-024](tdrs/TDR-024-server-state.md), [TDR-025](tdrs/TDR-025-ui-state.md), [TDR-027](tdrs/TDR-027-tailwind.md), [TDR-031](tdrs/TDR-031-logical-layout.md), [TDR-032](tdrs/TDR-032-feature-organization.md)).

### Worker

**[ARCH-046](#arch-046)** Identity MUST record issuance with its outbox event atomically through `common/outbox`. The relay queues only the event reference through BullMQ. The `identity/jobs/` consumer calls the application layer to derive the token from the original event under [TDR-070](tdrs/TDR-070-identity-link-hmac.md) and verify current ownership, purpose, digest and expiry before each send through `common/mail`. Preserve event identity on retries. Never reissue from a retry or persist raw links in jobs, logs or failed queues ([TDR-054](tdrs/TDR-054-transactional-outbox.md), [TDR-055](tdrs/TDR-055-consumer-retries.md), [TDR-057](tdrs/TDR-057-transactional-mail.md)).

### Domain map

| Use case | Requirements | Identity data | Application path | Auth UI |
|---|---|---|---|---|
| Register | [PRD-001](prds/PRD-001-one-account-per-email.md), [PRD-003](prds/PRD-003-password-minimum.md), [PRD-005](prds/PRD-005-registration-fields.md) | `users`, `password_credentials` | `registration/` | Register |
| Verify | [PRD-004](prds/PRD-004-email-verification.md), [PRD-006](prds/PRD-006-google-verification.md), [PRD-008](prds/PRD-008-pending-access.md), [PRD-009](prds/PRD-009-verification-link-lifecycle.md) | `users`, `verification_tokens` | `verification/` | Verify email and correct address |
| Sign in and link | [PRD-007](prds/PRD-007-google-linking.md), [PRD-010](prds/PRD-010-failed-sign-in-limit.md), [PRD-014](prds/PRD-014-sign-in-completion.md) | `google_identities`, `password_credentials`, Redis | `sign-in/` | Sign in, Google return, linking and challenge |
| Manage access | [PRD-011](prds/PRD-011-session-duration.md) | `sessions` | `sessions/` | Signed-in state and sign-out |
| Recover | [PRD-204](prds/PRD-204-password-recovery.md) | `verification_tokens`, `password_credentials`, `sessions` | `password-reset/` | Request, receipt, reset and confirmation |

### Dependency checks

| Caller | Allowed | Forbidden |
|---|---|---|
| HTTP or jobs | Application use cases | Direct Prisma calls |
| Application | Domain, data and common interfaces | Controllers or job consumers |
| Domain | Pure rules and events | NestJS, Prisma or HTTP imports |
| Auth components | Hooks and shared UI | Direct API calls or backend imports |

Enforce import boundaries with ESLint ([TDR-069](tdrs/TDR-069-code-quality.md)). Verify revocation and stale mail retries in integration tests and both locales in browser tests ([TDR-059](tdrs/TDR-059-integration-tests.md), [TDR-060](tdrs/TDR-060-browser-tests.md)).

### Decision log, 2026-12-31

The owner approved the proposed paths and responsibilities together (A, recommended and chosen). Other options were B, revise the layout, and C, not decided yet.

| ID | Decision | Related | Status | Date |
|---|---|---|---|---|
| <a id="arch-042"></a>[ARCH-042](#arch-042) | HTTP authentication adapters | [TDR-001](tdrs/TDR-001-passport.md), [TDR-007](tdrs/TDR-007-route-guards.md) | Approved | 2026-12-31 |
| <a id="arch-043"></a>[ARCH-043](#arch-043) | Identity use cases | [TDR-014](tdrs/TDR-014-nestjs.md), [PRD-014](prds/PRD-014-sign-in-completion.md) | Approved | 2026-12-31 |
| <a id="arch-044"></a>[ARCH-044](#arch-044) | Identity persistence boundary | [TDR-006](tdrs/TDR-006-session-store.md), [TDR-046](tdrs/TDR-046-login-window.md) | Approved | 2026-12-31 |
| <a id="arch-045"></a>[ARCH-045](#arch-045) | Auth feature layout | [TDR-032](tdrs/TDR-032-feature-organization.md) | Approved | 2026-12-31 |
| <a id="arch-046"></a>[ARCH-046](#arch-046) | Identity mail consumer | [TDR-070](tdrs/TDR-070-identity-link-hmac.md) | Approved | 2026-12-31 |

**Resolved on 2026-12-31:** The [Prisma session adapter](tdrs/TDR-071-prisma-session-store.md) and [browser persistence policy](tdrs/TDR-072-persistent-cookie.md) resolve the previous deferral. Verify restart, inactivity, cleanup, cookie loss and explicit revocation.

## R1 Project Foundation ([FEAT-063](features/FEAT-063-project-foundation.md))

### Manual delivery closure

[ARCH-047](#arch-047) The administrative command MUST authenticate the operator and check explicit operational permission for the target scope before requesting closure. Use the [server permission boundary](tdrs/TDR-044-permissions.md) and [restricted runtime privileges](tdrs/TDR-040-database-roles.md). Do not infer authority from workspace ownership, direct database access or a caller-supplied actor ID.

The command MUST call the outbox operation with verified actor context, target and reason. The operation coordinates [delivery state](DATABASE.md#db-027) and [audit evidence](DATABASE.md#db-028) in one transaction. Recheck Failed status under concurrency control. Reject unauthorized, stale and blank-reason requests. If another attempt wins, do not overwrite its result. Return confirmation only after commit. Keep sensitive content out of command output and logs.

No product route or new screen is exposed. Test denial across scopes, repeated requests, concurrent success, failed audit writes and retention under the [quality matrix](QUALITY.md).

### Foundation layout

The owner approved option A for [EPIC-025](epics/EPIC-025-platform-foundation.md) on 2026-12-31. FoundationModule assembles shared providers. The frontend composes its own shared resources. This is a planned layout, with no additional product screens.

```text
.github/workflows/                    Independent application checks
compose.yaml                          Local development
compose.prod.yaml                     Production-like rehearsal
deploy/                               Provisioning, backup, recovery and rollback
backend/
  Dockerfile
  prisma/                             Schema and reviewed migrations
  openapi.json                        Generated API contract
  src/
    entrypoints/                      api.ts, worker.ts, realtime.ts
    modules/
      foundation/
        index.ts                      Public composition API
        foundation.module.ts          NestJS provider wiring
      identity/                       Sessions and authentication
      workspaces/                     Workspace and membership repositories
      access/                         Grant loading
    common/
      config/                         Validated environment
      db/                             Shared database client
      tenancy/                        Transaction-local workspace context
      permissions/                    Pure policy evaluation
      outbox/                         Events, deliveries and receipts
      audit/                          Append-only evidence
      queue/                          Relay and retry infrastructure
      realtime/                       Transport and room integration
      logging/                        Redacted telemetry
      errors/                         Shared failure representation
      mail/                           Delivery interface
  test/                               Integration, permissions and load checks
frontend/
  Dockerfile
  src/
    app/                              Providers, router and styles
    routes/                           Page composition
    shared/
      api/                            Generated types and HTTP client
      components/ui/                  Shared controls
      i18n/                           Language resources and initialization
  e2e/                                Browser journeys
```

### Composition and runtime boundaries

[ARCH-048](#arch-048) Maintain independent npm projects and lockfiles. Generate the foundation module using the approved Nest CLI workflow. FoundationModule MUST only wire common providers and configuration. Keep shared implementations in backend common and frontend shared. Domain modules retain use cases and repositories. Generate frontend types from the API contract without importing server code ([TDR-012](tdrs/TDR-012-project-layout.md), [TDR-014](tdrs/TDR-014-nestjs.md), [TDR-021](tdrs/TDR-021-cli-pinning.md), [TDR-022](tdrs/TDR-022-openapi-typescript.md)).

[ARCH-049](#arch-049) Each entry point MUST initialize only its required providers. API handles requests, worker handles relay and consumers, realtime handles authorized connections. Loading shared providers must not start a second listener or consumer. Compose domain adapters at startup through public exports. Recheck access on reconnect and before live delivery ([TDR-013](tdrs/TDR-013-modular-monolith.md), [TDR-056](tdrs/TDR-056-realtime-gateway.md)).

| Caller | Allowed | Forbidden |
|---|---|---|
| Entry points | FoundationModule and public module exports | Deep imports of repository internals |
| FoundationModule | Common provider registration | Business operations, domain repositories or job handlers |
| Domain modules | Common contracts and permitted lower-layer public APIs | Importing FoundationModule as a service locator |
| Common infrastructure | Shared interfaces and pure policies | Importing foundation or domain modules |
| Frontend shared | Shared UI, localization and generated contract types | Feature internals or backend source |

### Data and domain map

| Responsibility | Requirement | Owner and storage |
|---|---|---|
| Local readiness | [PRD-384](prds/PRD-384-local-readiness.md) | Entry points, CI and deployment rehearsal |
| Protected access | [PRD-385](prds/PRD-385-protected-access.md) | Identity owns users and sessions under [DB-022](DATABASE.md#db-022) |
| Isolation | [PRD-386](prds/PRD-386-workspace-isolation.md) | Workspaces owns workspaces and memberships under [DB-023](DATABASE.md#db-023) |
| Authorization | [PRD-387](prds/PRD-387-server-permissions.md) | Access loads grants for common permission policies |
| Event processing | [PRD-388](prds/PRD-388-event-processing.md) | Common outbox owns outbox_events, event_deliveries and event_consumptions |
| Direction | [PRD-389](prds/PRD-389-interface-direction.md) | Shared controls, localized labels and validation feedback |
| Alerting | [PRD-390](prds/PRD-390-operational-alerts.md) | Logging and runtime health checks |
| Recovery and rollback | [PRD-391](prds/PRD-391-verified-recovery.md), [PRD-392](prds/PRD-392-verified-rollback.md) | Deployment tooling and verified recovery evidence |
| Manual closure | [PRD-393](prds/PRD-393-manual-delivery-closure.md) | Administrative command and common audit own the operation and audit_logs respectively |

[ARCH-050](#arch-050) Tenant operations MUST use the same transaction client throughout withTenant. Authenticate first, set transaction-local user context, verify membership and only then set workspace context. Enforce RLS under restricted runtime roles. Keep global session data separate and Prisma access in owning data adapters. Apply compatible migrations through the dedicated migration role ([TDR-038](tdrs/TDR-038-tenant-transactions.md), [TDR-039](tdrs/TDR-039-membership-context.md), [TDR-040](tdrs/TDR-040-database-roles.md), [TDR-042](tdrs/TDR-042-expand-contract.md), [TDR-071](tdrs/TDR-071-prisma-session-store.md)).

[ARCH-051](#arch-051) Application use cases MUST check current resource and action permissions for HTTP, jobs and realtime. Keep policies pure. Pass grants from access through public interfaces. Workspace ownership alone cannot authorize the [administrative command](#arch-047). Reject unauthorized or stale context ([TDR-044](tdrs/TDR-044-permissions.md)).

[ARCH-052](#arch-052) The producer MUST save the change, [event](DATABASE.md#db-024) and [required deliveries](DATABASE.md#db-027) atomically. Relay committed work only. Consumers revalidate scope and skip terminal deliveries. Commit each local effect with its [unique receipt](DATABASE.md#db-025) and success transition. External effects need provider-specific duplicate handling. Failed work remains investigable. Serialize final completion with retries and audited closure. Apply [cleanup](DATABASE.md#db-028) only after seven full days from terminal completion, preserving [independent receipts](DATABASE.md#db-026). Dispatch alone never starts retention ([TDR-054](tdrs/TDR-054-transactional-outbox.md), [TDR-055](tdrs/TDR-055-consumer-retries.md)).

[ARCH-053](#arch-053) Each runtime MUST emit redacted logs, errors and health signals. Use pino, OpenTelemetry and Sentry under [TDR-067](tdrs/TDR-067-observability.md). Alert on service unavailability, resource pressure and exhausted work. Keep payloads and credentials out of telemetry. Diagnostic logs cannot replace audit evidence.

### Interface and verification

[ARCH-054](#arch-054) Shared controls MUST consume the [token catalog](design-system/tokens.md) through app/styles. Initialize shared translations and set document language and direction together. Apply [direction rules](design-system/rtl-and-i18n.md) to labels and active errors. Reuse the [approved foundation scope](design/README.md) without adding a standalone route ([TDR-026](tdrs/TDR-026-radix-components.md), [TDR-027](tdrs/TDR-027-tailwind.md), [TDR-030](tdrs/TDR-030-react-i18next.md), [TDR-031](tdrs/TDR-031-logical-layout.md), [TDR-033](tdrs/TDR-033-wcag-aa.md)).

[ARCH-055](#arch-055) Both pipelines MUST enforce the [quality matrix](QUALITY.md) and module boundaries. Include integration tests under runtime privileges, permission denials, duplicate delivery, closure races and recovery failures. Verify applicable journeys in both locales. Planned scripts require execution evidence before closure ([TDR-059](tdrs/TDR-059-integration-tests.md), [TDR-060](tdrs/TDR-060-browser-tests.md), [TDR-061](tdrs/TDR-061-permission-matrix.md), [TDR-063](tdrs/TDR-063-delivery-pipelines.md), [TDR-069](tdrs/TDR-069-code-quality.md), [TDR-073](tdrs/TDR-073-quality-commands.md)).

[ARCH-056](#arch-056) Before product implementation the team MUST rehearse the production configuration locally. Validate required settings at startup, document them in `.env.example` and exclude real secrets. Exercise security headers, rate limits, alerts, encrypted backup restoration and rollback to a compatible version. Verify workspace boundaries and delivery evidence after recovery. Use the approved recovery objectives and record results. Rehearsal does not authorize deployment ([TDR-052](tdrs/TDR-052-secret-storage.md), [TDR-064](tdrs/TDR-064-environment-parity.md), [TDR-068](tdrs/TDR-068-backup-recovery.md)).

### Foundation decision log

| ID | Decision | Related | Status | Date |
|---|---|---|---|---|
| <a id="arch-047"></a>[ARCH-047](#arch-047) | Require an audited administrative command for manual closure | [PRD-393](prds/PRD-393-manual-delivery-closure.md), [DB-028](DATABASE.md#db-028) | Approved | 2026-12-31 |
| <a id="arch-048"></a>[ARCH-048](#arch-048) | Compose shared providers in FoundationModule | [TDR-012](tdrs/TDR-012-project-layout.md), [TDR-014](tdrs/TDR-014-nestjs.md) | Approved | 2026-12-31 |
| <a id="arch-049"></a>[ARCH-049](#arch-049) | Separate runtime startup | [TDR-013](tdrs/TDR-013-modular-monolith.md), [TDR-056](tdrs/TDR-056-realtime-gateway.md) | Approved | 2026-12-31 |
| <a id="arch-050"></a>[ARCH-050](#arch-050) | Scope tenant transactions | [PRD-386](prds/PRD-386-workspace-isolation.md), [TDR-038](tdrs/TDR-038-tenant-transactions.md) | Approved | 2026-12-31 |
| <a id="arch-051"></a>[ARCH-051](#arch-051) | Enforce current permissions | [PRD-387](prds/PRD-387-server-permissions.md), [TDR-044](tdrs/TDR-044-permissions.md) | Approved | 2026-12-31 |
| <a id="arch-052"></a>[ARCH-052](#arch-052) | Coordinate durable event processing | [PRD-388](prds/PRD-388-event-processing.md), [TDR-055](tdrs/TDR-055-consumer-retries.md) | Approved | 2026-12-31 |
| <a id="arch-053"></a>[ARCH-053](#arch-053) | Redact operational telemetry | [PRD-390](prds/PRD-390-operational-alerts.md), [TDR-067](tdrs/TDR-067-observability.md) | Approved | 2026-12-31 |
| <a id="arch-054"></a>[ARCH-054](#arch-054) | Share localized controls | [PRD-389](prds/PRD-389-interface-direction.md), [TDR-031](tdrs/TDR-031-logical-layout.md) | Approved | 2026-12-31 |
| <a id="arch-055"></a>[ARCH-055](#arch-055) | Verify each project independently | [PRD-384](prds/PRD-384-local-readiness.md), [TDR-073](tdrs/TDR-073-quality-commands.md) | Approved | 2026-12-31 |
| <a id="arch-056"></a>[ARCH-056](#arch-056) | Rehearse local recovery and rollback | [PRD-391](prds/PRD-391-verified-recovery.md), [PRD-392](prds/PRD-392-verified-rollback.md), [TDR-068](tdrs/TDR-068-backup-recovery.md) | Approved | 2026-12-31 |

The owner selected A (recommended), an authorized operator command without new UI. Alternatives were B, define a management screen and permissions first, and C, not decided yet.

For [ARCH-048](#arch-048), A (recommended, chosen) distributes services across common and shared with FoundationModule for composition. Alternatives were B, centralize services in the foundation module, C, omit the module, and D, not decided yet. [ARCH-049](#arch-049) through [ARCH-056](#arch-056) derive from the linked approved decisions. No foundation architecture choices remain pending.
