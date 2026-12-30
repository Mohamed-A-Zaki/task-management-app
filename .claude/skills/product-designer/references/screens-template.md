# docs/design/README.md format

```markdown
# Product design

Open: [prototype](prototype/index.html)

## Flow map
(one mermaid flowchart per main journey; nodes carry SCR IDs)

## Screens
| ID | Screen | Status | Date | Related | Source | Roles | States |
|---|---|---|---|---|---|---|---|
| SCR-001 | Login | Not approved | 2026-01-01 | PRD-001, FEAT-001 | [file](prototype/screens/SCR-001-login.html) | guest | default, error |

## Approvals
| Date | Approved by | Screens | Note |
|---|---|---|---|

## Feedback
| # | Screen | Comment | Type | Result |
|---|---|---|---|---|
```

Status: `Approved`, `Not approved`, `Blocked`, `Superseded by SCR-NNN`, `Rejected`. Numbers are never reused. `Related` lists the PRDs the screen serves: the checker uses it to gate the feature.
