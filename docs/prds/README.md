# Product decisions

[Feature map](../features/README.md) · [FEAT-001](../features/FEAT-001-registration-and-sign-in.md)

| ID | Title | Status | Summary |
|---|---|---|---|
| [PRD-001](PRD-001-one-account-per-email.md) | One account per email | Approved | An email identifies one account across workspaces. |
| [PRD-002](PRD-002-sign-in-methods.md) | Sign-in methods | Approved | Users can register and sign in with email and password or Google. |
| [PRD-003](PRD-003-password-minimum.md) | Password minimum | Approved | Registration passwords require at least 10 characters. |
| [PRD-004](PRD-004-email-verification.md) | Email verification | Approved | Email ownership is mandatory before workspace access. |
| [PRD-005](PRD-005-registration-fields.md) | Registration fields | Approved | Email registration requires full name, email and password. |
| [PRD-006](PRD-006-google-verification.md) | Google verification | Approved | Google confirmation counts as proof of the supplied email, otherwise send a verification email. |
| [PRD-007](PRD-007-google-linking.md) | Google linking | Approved | An existing password account requires original sign-in followed by explicit Google linking in settings. |
| [PRD-008](PRD-008-pending-access.md) | Pending access | Approved | Pending users can correct their email, request another message or sign out without entering a workspace. |
| [PRD-009](PRD-009-verification-link-lifecycle.md) | Verification link lifecycle | Approved | A single-use link expires 24 hours after issue. Resending is available after 1 minute and invalidates the previous link. |
| [PRD-010](PRD-010-failed-sign-in-limit.md) | Failed sign-in limit | Approved | Five failed attempts within 15 minutes block the same source and account pair for 15 minutes from the fifth failure. Failure messages do not reveal account existence. |
| [PRD-011](PRD-011-session-duration.md) | Session duration | Approved | Sessions have no default absolute or idle expiry. Users can sign out. |

## Not approved (pending)
None.

## Glossary
- Workspace: a shared work environment with its own membership.
- Pending: registration awaiting email ownership proof.
- Linking: authorizing Google access to an existing account.

## Out of scope / for later ADRs
- Session storage, verification delivery and source identification need technical decisions.
- Account security and profile preferences belong to [FEAT-002](../features/FEAT-002-account-security.md) and [FEAT-003](../features/FEAT-003-personal-profile.md).
