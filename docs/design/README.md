# Nasaq (نَسَق) product design

Open the [local review index](prototype/index.html). This interactive prototype covers [registration and sign-in](../features/FEAT-001-registration-and-sign-in.md) only. Use fictional values. No account, delivery, provider authorization or session is created. Passwords are never persisted.

## R1 Project Foundation scope

On 2026-12-31 the project owner approved option A for [FEAT-063](../features/FEAT-063-project-foundation.md). The foundation requires no standalone screens or component playground. Shared controls follow the [component inventory](../design-system/components.md) and [direction rules](../design-system/rtl-and-i18n.md). Verify [PRD-389](../prds/PRD-389-interface-direction.md) in both languages, including a language switch while a validation error is visible.

[Access unavailable](#scr-014) and [Connection interrupted](#scr-015) illustrate existing shared states. All 15 screens and their approvals remain with [registration and sign-in](../features/FEAT-001-registration-and-sign-in.md). This scope approval does not establish implementation or test results.

## Flow map

```mermaid
flowchart TD
 A[SCR-001 Sign in] --> B[SCR-002 Register]
 B --> C[SCR-003 Verify email]
 C -->|Correct address or resend| C
 C -->|Sign out| A
 A --> G[SCR-009 Google return]
 B --> G
 G -->|Unverified| C
 G -->|Existing password account| L[Original sign-in] --> X[SCR-010 Explicit linking]
 A --> R[SCR-004 Request reset] --> D[SCR-005 Receipt] --> E[SCR-006 Reset] --> H[SCR-007 Password changed] --> A
 A --> F[Check required factors]
 G --> F
 F -->|Protected| I[SCR-008 Challenge] --> W[SCR-013 Signed in]
 F -->|Unprotected| W
 C --> J[SCR-012 Verified] --> A
 C --> K[SCR-011 Invalid link] --> C
 E --> K --> R
 A --> T[SCR-015 Retry] --> U[SCR-014 Access lost] --> A
```

## Screens

| ID | Screen | Status | Date | Related | Source | Roles | States |
|---|---|---|---|---|---|---|---|
| <a id="scr-001"></a>SCR-001 | Sign in | Approved | 2026-12-31 | [FEAT-001](../features/FEAT-001-registration-and-sign-in.md), [PRD-001](../prds/PRD-001-one-account-per-email.md), [PRD-007](../prds/PRD-007-google-linking.md), [PRD-010](../prds/PRD-010-failed-sign-in-limit.md), [PRD-014](../prds/PRD-014-sign-in-completion.md) | [Prototype](prototype/screens/SCR-001-sign-in.html) | Guest | default, invalid, Google handoff, recovery handoff |
| <a id="scr-002"></a>SCR-002 | Create account | Approved | 2026-12-31 | [FEAT-001](../features/FEAT-001-registration-and-sign-in.md), [PRD-001](../prds/PRD-001-one-account-per-email.md), [PRD-003](../prds/PRD-003-password-minimum.md), [PRD-004](../prds/PRD-004-email-verification.md), [PRD-005](../prds/PRD-005-registration-fields.md), [PRD-006](../prds/PRD-006-google-verification.md) | [Prototype](prototype/screens/SCR-002-register.html) | Guest | default, invalid, submitting, Google handoff |
| <a id="scr-003"></a>SCR-003 | Verify email | Approved | 2026-12-31 | [FEAT-001](../features/FEAT-001-registration-and-sign-in.md), [PRD-004](../prds/PRD-004-email-verification.md), [PRD-008](../prds/PRD-008-pending-access.md), [PRD-009](../prds/PRD-009-verification-link-lifecycle.md) | [Prototype](prototype/screens/SCR-003-verify.html) | Pending user | waiting, correction, resend cooldown, signed out |
| <a id="scr-004"></a>SCR-004 | Forgot your password? | Approved | 2026-12-31 | [FEAT-001](../features/FEAT-001-registration-and-sign-in.md), [PRD-204](../prds/PRD-204-password-recovery.md) | [Prototype](prototype/screens/SCR-004-recover.html) | Guest | empty, invalid, submitting |
| <a id="scr-005"></a>SCR-005 | Check your inbox | Approved | 2026-12-31 | [FEAT-001](../features/FEAT-001-registration-and-sign-in.md), [PRD-204](../prds/PRD-204-password-recovery.md) | [Prototype](prototype/screens/SCR-005-receipt.html) | Guest | neutral receipt, retry |
| <a id="scr-006"></a>SCR-006 | Choose a new password | Approved | 2026-12-31 | [FEAT-001](../features/FEAT-001-registration-and-sign-in.md), [PRD-003](../prds/PRD-003-password-minimum.md), [PRD-204](../prds/PRD-204-password-recovery.md) | [Prototype](prototype/screens/SCR-006-reset.html) | Reset link holder | invalid, submitting, expired |
| <a id="scr-007"></a>SCR-007 | Password changed | Approved | 2026-12-31 | [FEAT-001](../features/FEAT-001-registration-and-sign-in.md), [PRD-204](../prds/PRD-204-password-recovery.md), [PRD-014](../prds/PRD-014-sign-in-completion.md) | [Prototype](prototype/screens/SCR-007-reset-done.html) | Guest | success, reauthentication |
| <a id="scr-008"></a>SCR-008 | Enter your verification code | Approved | 2026-12-31 | [FEAT-001](../features/FEAT-001-registration-and-sign-in.md), [PRD-014](../prds/PRD-014-sign-in-completion.md) | [Prototype](prototype/screens/SCR-008-challenge.html) | Pending challenge | empty, invalid, cancelled, accepted |
| <a id="scr-009"></a>SCR-009 | Continue with Google | Approved | 2026-12-31 | [FEAT-001](../features/FEAT-001-registration-and-sign-in.md), [PRD-006](../prds/PRD-006-google-verification.md), [PRD-007](../prds/PRD-007-google-linking.md), [PRD-014](../prds/PRD-014-sign-in-completion.md) | [Prototype](prototype/screens/SCR-009-google.html) | Guest | verified, unverified, linked, cancelled |
| <a id="scr-010"></a>SCR-010 | Link your Google account | Approved | 2026-12-31 | [FEAT-001](../features/FEAT-001-registration-and-sign-in.md), [PRD-007](../prds/PRD-007-google-linking.md) | [Prototype](prototype/screens/SCR-010-link-google.html) | Signed-in password owner | confirmation, cancelled, linked |
| <a id="scr-011"></a>SCR-011 | This link is no longer valid | Approved | 2026-12-31 | [FEAT-001](../features/FEAT-001-registration-and-sign-in.md), [PRD-009](../prds/PRD-009-verification-link-lifecycle.md), [PRD-204](../prds/PRD-204-password-recovery.md) | [Prototype](prototype/screens/SCR-011-invalid-link.html) | Link holder | invalid verification or reset link |
| <a id="scr-012"></a>SCR-012 | Email verified | Approved | 2026-12-31 | [FEAT-001](../features/FEAT-001-registration-and-sign-in.md), [PRD-004](../prds/PRD-004-email-verification.md), [PRD-009](../prds/PRD-009-verification-link-lifecycle.md) | [Prototype](prototype/screens/SCR-012-verified.html) | Verified user | success |
| <a id="scr-013"></a>SCR-013 | You’re signed in | Approved | 2026-12-31 | [FEAT-001](../features/FEAT-001-registration-and-sign-in.md), [PRD-011](../prds/PRD-011-session-duration.md), [PRD-014](../prds/PRD-014-sign-in-completion.md) | [Prototype](prototype/screens/SCR-013-signed-in.html) | Authenticated user | success, sign out |
| <a id="scr-014"></a>SCR-014 | Access unavailable | Approved | 2026-12-31 | [FEAT-001](../features/FEAT-001-registration-and-sign-in.md), [PRD-008](../prds/PRD-008-pending-access.md), [PRD-011](../prds/PRD-011-session-duration.md), [PRD-236](../prds/PRD-236-inclusive-use.md) | [Prototype](prototype/screens/SCR-014-access-lost.html) | Access lost | no protected content, reauthentication |
| <a id="scr-015"></a>SCR-015 | Connection interrupted | Approved | 2026-12-31 | [FEAT-001](../features/FEAT-001-registration-and-sign-in.md), [PRD-014](../prds/PRD-014-sign-in-completion.md), [PRD-236](../prds/PRD-236-inclusive-use.md) | [Prototype](prototype/screens/SCR-015-retry.html) | Guest | retry, access lost |

## Review scenarios

Use the preview switches on sign-in and Google return for alternate outcomes. Enter fictional form values and use 123456 for a valid challenge. Preview links simulate the private mailbox separately from the neutral public recovery receipt. Expiry and session revocation are simulated outcomes. No real provider or workspace is accessible.

## Approvals
| Date | Approved by | Screens | Note |
|---|---|---|---|
| 2026-12-31 | Project owner | [SCR-001](#scr-001), [SCR-002](#scr-002), [SCR-003](#scr-003), [SCR-004](#scr-004), [SCR-005](#scr-005), [SCR-006](#scr-006), [SCR-007](#scr-007), [SCR-008](#scr-008), [SCR-009](#scr-009), [SCR-010](#scr-010), [SCR-011](#scr-011), [SCR-012](#scr-012), [SCR-013](#scr-013), [SCR-014](#scr-014), [SCR-015](#scr-015) | Registration and sign-in design only. |

## Feedback
| # | Screen | Comment | Type | Result |
|---|---|---|---|---|
| FB-1 | [Identity screens](prototype/index.html) | Reduce control and type sizes, improve direction and placeholders, add imagery and apply the supplied brand. | Visual design | Revised with [updated typography and marks](../design-system/README.md). Revised design approved on 2026-12-31. |
