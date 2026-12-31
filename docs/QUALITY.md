# Quality matrix

[Project Foundation](features/FEAT-063-project-foundation.md) uses the [approved npm contract](tdrs/TDR-073-quality-commands.md). **Planned, not executed.** Run each applicable command from the owning frontend/ or backend/ directory. Run both for shared changes. Missing applicable scripts or evidence block closure.

## Levels
| Level | Checks |
|---|---|
| Low | lint, typecheck |
| Medium | lint, typecheck, related |
| High | lint, typecheck, related, e2e, security |

High risk also requires failure and permission cases, sdd-qa and sdd-reviewer. Run both reviews for a finished feature.

## Commands
| Check | Command |
|---|---|
| lint | `npm run lint` |
| typecheck | `npm run typecheck` |
| related | `npm run test:related -- {files}` |
| feature | `npm run test:feature -- {feature}` |
| e2e | `npm run test:e2e` |
| full | `npm run test:full` |
| security | `npm run security` |
| build | `npm run build` |

Use task Touches paths for `{files}` and the feature ID for `{feature}`. Record actual commands, environment, results and reasons for inapplicable checks. An empty required test selection is not a pass.

## Mandatory gates

Risk checks supplement [technical sections 8?10](../ref/TECHNICAL.md). The checker prints a subset. Verify the remaining applicable gates separately.

- **Before product journeys:** demonstrate the [foundation](prds/PRD-384-local-readiness.md) locally with production configuration, security headers, rate limits, alerts, restoration and rollback.
- **Every task:** meet acceptance criteria without temporary code, mock production data or unfinished work. Check server validation, [permissions and tenant isolation](tdrs/TDR-061-permission-matrix.md), safe error handling and redacted logs. Check indexes, pagination, query counts, backward-compatible migrations and documented environment settings. Verify locally with compose.prod.yaml and on staging once available.
- **CI:** require [independent builds and scans](tdrs/TDR-063-delivery-pipelines.md), [unit](tdrs/TDR-058-unit-tests.md) and [integration](tdrs/TDR-059-integration-tests.md) tests, plus [browser tests](tdrs/TDR-060-browser-tests.md) for core journeys in Arabic and English. Check responsive layout, direction, loading, empty and error states and [accessibility](tdrs/TDR-033-wcag-aa.md).
- **Feature:** lint, typecheck, feature tests and applicable end-to-end journeys. Review evidence before completion.
- **Release:** run lint, typecheck, full suite, build and security checks. Require [load targets](tdrs/TDR-062-load-tests.md), no high or critical scan findings, an operational runbook and tested [rollback](prds/PRD-392-verified-rollback.md). Record [recovery evidence](tdrs/TDR-068-backup-recovery.md).
