# Product decisions

[Feature map](../features/README.md) · [FEAT-001](../features/FEAT-001-registration-and-sign-in.md) / [FEAT-002](../features/FEAT-002-account-security.md) / [FEAT-003](../features/FEAT-003-personal-profile.md) / [FEAT-004](../features/FEAT-004-workspace-lifecycle.md) / [FEAT-005](../features/FEAT-005-membership.md) / [FEAT-006](../features/FEAT-006-teams.md) / [FEAT-007](../features/FEAT-007-access-inheritance.md) / [FEAT-008](../features/FEAT-008-sharing-and-guests.md) / [FEAT-009](../features/FEAT-009-spaces-and-folders.md) / [FEAT-010](../features/FEAT-010-lists-and-lifecycle.md) / [FEAT-011](../features/FEAT-011-space-preferences.md)

| ID | Title | Status | Summary |
|---|---|---|---|
| [PRD-001](PRD-001-one-account-per-email.md) | One account per email | Approved | An email identifies one account across workspaces. |
| [PRD-002](PRD-002-sign-in-methods.md) | Sign-in methods | Superseded by [PRD-014](PRD-014-sign-in-completion.md) | Users can register and sign in with email and password or Google. |
| [PRD-003](PRD-003-password-minimum.md) | Password minimum | Approved | Registration passwords require at least 10 characters. |
| [PRD-004](PRD-004-email-verification.md) | Email verification | Approved | Email ownership is mandatory before workspace access. |
| [PRD-005](PRD-005-registration-fields.md) | Registration fields | Approved | Email registration requires full name, email and password. |
| [PRD-006](PRD-006-google-verification.md) | Google verification | Approved | Google confirmation counts as proof of the supplied email, otherwise send a verification email. |
| [PRD-007](PRD-007-google-linking.md) | Google linking | Approved | An existing password account requires original sign-in followed by explicit Google linking in settings. |
| [PRD-008](PRD-008-pending-access.md) | Pending access | Approved | Pending users can correct their email, request another message or sign out without entering a workspace. |
| [PRD-009](PRD-009-verification-link-lifecycle.md) | Verification link lifecycle | Approved | A single-use link expires 24 hours after issue. Resending is available after 1 minute and invalidates the previous link. |
| [PRD-010](PRD-010-failed-sign-in-limit.md) | Failed sign-in limit | Approved | Five failed attempts within 15 minutes block the same source and account pair for 15 minutes from the fifth failure. Failure messages do not reveal account existence. |
| [PRD-011](PRD-011-session-duration.md) | Session duration | Approved | Sessions have no default absolute or idle expiry. Users can sign out. |
| [PRD-012](PRD-012-authenticator-access.md) | Authenticator access | Approved | All users can opt into authenticator protection. |
| [PRD-013](PRD-013-authenticator-enrollment.md) | Authenticator enrollment | Approved | Activation requires proof from the paired app. |
| [PRD-014](PRD-014-sign-in-completion.md) | Sign-in completion | Approved | Protected accounts require a second factor on every new sign-in. |
| [PRD-015](PRD-015-disable-protection.md) | Disable protection | Approved | Turning off protection requires explicit confirmation. |
| [PRD-016](PRD-016-recovery-code-issue.md) | Recovery code issue | Approved | Activation issues ten recovery codes. |
| [PRD-017](PRD-017-google-reauthentication.md) | Google reauthentication | Approved | Google-only accounts confirm identity through Google. |
| [PRD-018](PRD-018-recovery-sign-in.md) | Recovery sign-in | Approved | Each recovery code replaces one second-factor challenge. |
| [PRD-019](PRD-019-recovery-code-replacement.md) | Recovery code replacement | Approved | Recovery sets are shown once and replaced in full. |
| [PRD-020](PRD-020-lost-factor-support.md) | Lost factor support | Approved | Locked-out users must verify ownership with support. |
| [PRD-021](PRD-021-full-name.md) | Full name | Approved | Users can edit their full name across workspaces. |
| [PRD-022](PRD-022-personal-avatar.md) | Personal avatar | Approved | Users can customize their personal avatar. |
| [PRD-023](PRD-023-interface-language.md) | Interface language | Approved | Each user chooses Arabic or English independently. |
| [PRD-024](PRD-024-appearance-mode.md) | Appearance mode | Approved | Users can follow the device or choose light or dark mode. |
| [PRD-025](PRD-025-interface-color.md) | Interface color | Approved | A personal interface color applies across workspaces. |
| [PRD-026](PRD-026-personal-timezone.md) | Personal timezone | Approved | The personal timezone determines the local end of a due date. |
| [PRD-027](PRD-027-timezone-prompts.md) | Timezone prompts | Approved | Users decide whether to adopt a detected timezone change. |
| [PRD-028](PRD-028-clock-format.md) | Clock format | Approved | Users choose a 12-hour or 24-hour clock. |
| [PRD-029](PRD-029-date-format.md) | Date format | Approved | Users choose the order of date components. |
| [PRD-030](PRD-030-week-start.md) | Week start | Approved | Calendar weeks can start on Saturday, Sunday or Monday. |
| [PRD-031](PRD-031-workspace-participation.md) | Workspace participation | Approved | Verified users can create or join any number of workspaces. |
| [PRD-032](PRD-032-workspace-onboarding.md) | Workspace onboarding | Approved | A named workspace starts with a Space from a template. |
| [PRD-033](PRD-033-workspace-owner.md) | Workspace owner | Approved | Every workspace has exactly one owner. |
| [PRD-034](PRD-034-workspace-switching.md) | Workspace switching | Approved | Switching applies the destination workspace's access rules. |
| [PRD-035](PRD-035-ownership-transfer.md) | Ownership transfer | Approved | Only the Owner can confirm transfer to an active Admin or Member. |
| [PRD-036](PRD-036-owner-departure.md) | Owner departure | Approved | The Owner must transfer ownership before leaving. |
| [PRD-037](PRD-037-workspace-deletion.md) | Workspace deletion | Approved | Only the Owner can delete a workspace by confirming its name. |
| [PRD-038](PRD-038-workspace-recovery.md) | Workspace recovery | Approved | Only the owner at deletion can restore a workspace before 30 days elapse. |
| [PRD-039](PRD-039-workspace-roles.md) | Workspace roles | Approved | Roles apply independently in each workspace. |
| [PRD-040](PRD-040-restricted-roles.md) | Restricted roles | Approved | Limited Members and Guests see only shared work. |
| [PRD-041](PRD-041-membership-administration.md) | Membership administration | Approved | Owners and Admins manage membership. |
| [PRD-042](PRD-042-invitation-scope.md) | Invitation scope | Approved | General membership invitations require an Owner or Admin. |
| [PRD-043](PRD-043-guest-invitations.md) | Guest invitations | Approved | Members can invite guests through authorized sharing. |
| [PRD-044](PRD-044-invitation-lifetime.md) | Invitation lifetime | Approved | Pending invitations expire after seven days. |
| [PRD-045](PRD-045-invitation-acceptance.md) | Invitation acceptance | Approved | Only one verified recipient can redeem an invitation. |
| [PRD-046](PRD-046-membership-removal.md) | Membership removal | Approved | Removing a member ends access while preserving authorship. |
| [PRD-047](PRD-047-team-administration.md) | Team administration | Approved | Only Owners and Admins manage named workspace teams. |
| [PRD-048](PRD-048-team-membership.md) | Team membership | Approved | People can join multiple teams without changing their workspace role. |
| [PRD-049](PRD-049-pending-team-membership.md) | Pending team membership | Approved | Team access starts only when the workspace invitation is accepted. |
| [PRD-050](PRD-050-team-mentions.md) | Team mentions | Approved | Team mentions notify only eligible members. |
| [PRD-051](PRD-051-team-assignments.md) | Team assignments | Approved | Teams can receive work as a group without gaining access. |
| [PRD-052](PRD-052-team-removal.md) | Team removal | Approved | Leaving a team removes only access derived from that team. |
| [PRD-053](PRD-053-team-deletion.md) | Team deletion | Approved | Confirmed deletion removes the group without deleting work. |
| [PRD-054](PRD-054-permission-levels.md) | Permission levels | Approved | Item rights accumulate from view through full. |
| [PRD-055](PRD-055-public-inheritance.md) | Public inheritance | Approved | Public items inherit their parent's effective permission. |
| [PRD-056](PRD-056-private-boundaries.md) | Private boundaries | Approved | Private items stop inherited access from above. |
| [PRD-057](PRD-057-permission-precedence.md) | Permission precedence | Approved | The nearest applicable grant wins before comparing sources. |
| [PRD-058](PRD-058-private-administration.md) | Private administration | Approved | Workspace authority alone does not expose private items. |
| [PRD-059](PRD-059-hidden-items.md) | Hidden items | Approved | Unavailable items appear nonexistent. |
| [PRD-060](PRD-060-primary-list-access.md) | Primary list access | Approved | Only the primary List supplies inherited task permissions. |
| [PRD-061](PRD-061-sharing-authority.md) | Sharing authority | Approved | Full access permits scoped sharing with people or teams. |
| [PRD-062](PRD-062-access-sources.md) | Access sources | Approved | Sharing managers can inspect access sources and change direct grants. |
| [PRD-063](PRD-063-guest-sharing-limits.md) | Guest sharing limits | Approved | Free guests have read-only access to eligible shared items. |
| [PRD-064](PRD-064-internal-links.md) | Internal links | Approved | An internal link never grants access. |
| [PRD-065](PRD-065-share-revocation.md) | Share revocation | Approved | Removing a direct grant immediately recalculates access. |
| [PRD-066](PRD-066-external-sharing.md) | External sharing | Approved | External recipients need a verified account and accepted invitation. |
| [PRD-067](PRD-067-space-creation.md) | Space creation | Approved | Owners, Admins and Members can create Spaces. |
| [PRD-068](PRD-068-folder-hierarchy.md) | Folder hierarchy | Approved | Folders allow one optional Subfolder level. |
| [PRD-069](PRD-069-location-details.md) | Location details | Approved | Spaces and folders require a nonblank name. |
| [PRD-070](PRD-070-location-visibility.md) | Location visibility | Approved | Space and folder privacy changes require full access. |
| [PRD-071](PRD-071-personal-ordering.md) | Personal ordering | Approved | Dragging siblings changes only the user's own order. |
| [PRD-072](PRD-072-personal-favorites.md) | Personal favorites | Approved | Favorites are private shortcuts to accessible locations. |
| [PRD-073](PRD-073-active-space-limit.md) | Active Space limit | Approved | Free workspaces allow five active Spaces. |
| [PRD-074](PRD-074-list-management.md) | List management | Approved | Lists require a name and a permitted parent. |
| [PRD-075](PRD-075-location-moves.md) | Location moves | Approved | Moving a location preserves work and recalculates inherited access. |
| [PRD-076](PRD-076-location-copies.md) | Location copies | Approved | Duplicated locations are independent and exclude inaccessible work. |
| [PRD-077](PRD-077-location-archive.md) | Location archive | Approved | Archived locations remain searchable without a retention deadline. |
| [PRD-078](PRD-078-location-trash.md) | Location trash | Approved | Deleted locations remain recoverable for 30 days. |
| [PRD-079](PRD-079-trash-restoration-rights.md) | Trash restoration rights | Approved | Role and prior access limit who can recover deleted locations. |
| [PRD-080](PRD-080-restoration-destination.md) | Restoration destination | Approved | Recovery returns work to its original location. |
| [PRD-081](PRD-081-quick-undo.md) | Quick undo | Approved | Users can undo their latest move or deletion for 30 seconds. |
| [PRD-082](PRD-082-clickapp-administration.md) | ClickApp administration | Approved | Only authorized Owners and Admins can change ClickApps. |
| [PRD-083](PRD-083-space-tools.md) | Space tools | Approved | Optional tools are selected independently per Space. |
| [PRD-084](PRD-084-dependency-enforcement.md) | Dependency enforcement | Approved | Strict dependency mode blocks closure until blockers are resolved. |
| [PRD-085](PRD-085-tool-deactivation.md) | Tool deactivation | Approved | Active work blocks deactivation and saved data survives it. |
| [PRD-086](PRD-086-status-inheritance.md) | Status inheritance | Approved | Locations inherit statuses unless explicitly customized. |
| [PRD-087](PRD-087-required-views.md) | Required views | Approved | List view is mandatory throughout the Space hierarchy. |
| [PRD-088](PRD-088-opening-view.md) | Opening view | Approved | Unavailable opening views fall back to List view. |

## Specification order
Follow the [feature map](../features/README.md) in numerical order, one feature per approval round. Complete product decisions across the map before starting technical decisions. Resume with the first feature still marked Planned later when no feature is being specified.

## Not approved (pending)
None.

## Glossary
- 2FA: a second proof of identity after primary authentication.
- Recovery code: a single-use alternative to an authenticator code.
- Workspace: a shared work environment with its own membership.
- Pending: registration awaiting email ownership proof.
- Linking: authorizing Google access to an existing account.

## Out of scope / for later ADRs
- Session storage, verification delivery and source identification need technical decisions.
- Candidates for review only: SMS, workspace-wide enforcement and administrator-issued temporary login links.
- Team followers and Teams Hub remain candidates for later review.
