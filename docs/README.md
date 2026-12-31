# Project docs: specs and plan

All specifications and the task plan for this project, produced step by step with the spec-driven development skills. Code lives at the project root, never in this folder.

```
Features + PRDs -> TDRs -> Design System -> Product Design -> Database Design -> Architecture -> Tasks -> Implementation
```

## Project map

<!-- sdd:index:start -->
| # | Step | Output | Items | Approved | Not approved | Blocked | Gate |
|---|---|---|---|---|---|---|---|
| 1 | PRDs | [`prds/README.md`](prds/README.md) | 393 | 339 | 0 | 0 | passed |
| 2 | TDRs | [`tdrs/README.md`](tdrs/README.md) | 73 | 73 | 0 | 0 | passed |
| 3 | Design System | [`design-system/README.md`](design-system/README.md) | 10 | 9 | 0 | 0 | passed |
| 4 | Product Design | [`design/README.md`](design/README.md) | 15 | 15 | 0 | 0 | passed |
| 5 | Database Design | [`DATABASE.md`](DATABASE.md) | 12 | 12 | 0 | 0 | passed |
| 6 | Architecture | [`ARCHITECTURE.md`](ARCHITECTURE.md) | 15 | 15 | 0 | 0 | passed |
| 7 | Tasks | [`tasks/README.md`](tasks/README.md) | 15 | 0 ready / 1 done | 0 | 13 | open (13 pending) |
| 8 | Implementation | code at the project root | - | - | - | - | tracked per task in [`tasks/README.md`](tasks/README.md) |

| Epic | Status | Features done/total |
|---|---|---|
| EPIC-001 Identity | Active | 0/3 |
| EPIC-002 Workspaces and members | Active | 0/3 |
| EPIC-003 Permissions | Active | 0/2 |
| EPIC-004 Work hierarchy | Active | 0/3 |
| EPIC-005 Tasks | Active | 0/4 |
| EPIC-006 Collaboration basics | Active | 0/3 |
| EPIC-007 Core views | Active | 0/5 |
| EPIC-008 Notifications and home | Active | 0/3 |
| EPIC-009 Platform operations | Active | 0/2 |
| EPIC-010 Billing and limits | Active | 0/2 |
| EPIC-011 Custom fields and types | Active | 0/2 |
| EPIC-012 Advanced tasks | Active | 0/3 |
| EPIC-013 Documents | Active | 0/2 |
| EPIC-014 Forms templates and import | Active | 0/3 |
| EPIC-015 Planning views | Active | 0/2 |
| EPIC-016 Time | Active | 0/2 |
| EPIC-017 Sprints goals and dashboards | Active | 0/3 |
| EPIC-018 Automations | Active | 0/2 |
| EPIC-019 Chat and posts | Active | 0/2 |
| EPIC-020 Visual collaboration | Active | 0/2 |
| EPIC-021 Meetings recording and proofing | Active | 0/2 |
| EPIC-022 API and integrations | Active | 0/2 |
| EPIC-023 Artificial intelligence | Active | 0/3 |
| EPIC-024 Enterprise | Active | 0/2 |
| EPIC-025 Platform Foundation | Active | 0/1 |

| Feature | Status | PRDs | Tasks done/total | Next |
|---|---|---|---|---|
| FEAT-001 Registration and sign-in | Planning | 11/11 | 0/0 | plan its tasks |
| FEAT-002 Account security | Designing | 12/12 | 0/0 | ready for Planning (run TDR/design/DB/ARCH skills first if the feature needs new decisions) |
| FEAT-003 Personal profile | Designing | 12/12 | 0/0 | ready for Planning (run TDR/design/DB/ARCH skills first if the feature needs new decisions) |
| FEAT-004 Workspace lifecycle | Designing | 9/9 | 0/0 | ready for Planning (run TDR/design/DB/ARCH skills first if the feature needs new decisions) |
| FEAT-005 Membership | Designing | 9/9 | 0/0 | ready for Planning (run TDR/design/DB/ARCH skills first if the feature needs new decisions) |
| FEAT-006 Teams | Designing | 8/8 | 0/0 | ready for Planning (run TDR/design/DB/ARCH skills first if the feature needs new decisions) |
| FEAT-007 Access inheritance | Designing | 8/8 | 0/0 | ready for Planning (run TDR/design/DB/ARCH skills first if the feature needs new decisions) |
| FEAT-008 Sharing and guests | Designing | 8/8 | 0/0 | ready for Planning (run TDR/design/DB/ARCH skills first if the feature needs new decisions) |
| FEAT-009 Spaces and folders | Designing | 8/8 | 0/0 | ready for Planning (run TDR/design/DB/ARCH skills first if the feature needs new decisions) |
| FEAT-010 Lists and lifecycle | Designing | 9/9 | 0/0 | ready for Planning (run TDR/design/DB/ARCH skills first if the feature needs new decisions) |
| FEAT-011 Space preferences | Designing | 8/8 | 0/0 | ready for Planning (run TDR/design/DB/ARCH skills first if the feature needs new decisions) |
| FEAT-012 Task management | Designing | 13/13 | 0/0 | ready for Planning (run TDR/design/DB/ARCH skills first if the feature needs new decisions) |
| FEAT-013 Status workflows | Designing | 7/7 | 0/0 | ready for Planning (run TDR/design/DB/ARCH skills first if the feature needs new decisions) |
| FEAT-014 Subtasks and checklists | Designing | 9/9 | 0/0 | ready for Planning (run TDR/design/DB/ARCH skills first if the feature needs new decisions) |
| FEAT-015 Bulk operations | Designing | 5/5 | 0/0 | ready for Planning (run TDR/design/DB/ARCH skills first if the feature needs new decisions) |
| FEAT-016 Task discussions | Designing | 5/5 | 0/0 | ready for Planning (run TDR/design/DB/ARCH skills first if the feature needs new decisions) |
| FEAT-017 Attachments | Designing | 3/3 | 0/0 | ready for Planning (run TDR/design/DB/ARCH skills first if the feature needs new decisions) |
| FEAT-018 Live activity | Designing | 3/3 | 0/0 | ready for Planning (run TDR/design/DB/ARCH skills first if the feature needs new decisions) |
| FEAT-019 List and filters | Designing | 4/4 | 0/0 | ready for Planning (run TDR/design/DB/ARCH skills first if the feature needs new decisions) |
| FEAT-020 Board | Designing | 3/3 | 0/0 | ready for Planning (run TDR/design/DB/ARCH skills first if the feature needs new decisions) |
| FEAT-021 Calendar | Designing | 2/2 | 0/0 | ready for Planning (run TDR/design/DB/ARCH skills first if the feature needs new decisions) |
| FEAT-022 Table | Designing | 3/3 | 0/0 | ready for Planning (run TDR/design/DB/ARCH skills first if the feature needs new decisions) |
| FEAT-023 Activity and embeds | Designing | 3/3 | 0/0 | ready for Planning (run TDR/design/DB/ARCH skills first if the feature needs new decisions) |
| FEAT-024 Inbox and delivery | Designing | 3/3 | 0/0 | ready for Planning (run TDR/design/DB/ARCH skills first if the feature needs new decisions) |
| FEAT-025 My work | Designing | 4/4 | 0/0 | ready for Planning (run TDR/design/DB/ARCH skills first if the feature needs new decisions) |
| FEAT-026 Global search | Designing | 3/3 | 0/0 | ready for Planning (run TDR/design/DB/ARCH skills first if the feature needs new decisions) |
| FEAT-027 Platform support | Designing | 4/4 | 0/0 | ready for Planning (run TDR/design/DB/ARCH skills first if the feature needs new decisions) |
| FEAT-028 Export and audit | Designing | 4/4 | 0/0 | ready for Planning (run TDR/design/DB/ARCH skills first if the feature needs new decisions) |
| FEAT-029 Subscriptions | Designing | 4/4 | 0/0 | ready for Planning (run TDR/design/DB/ARCH skills first if the feature needs new decisions) |
| FEAT-030 Plan entitlements | Designing | 13/13 | 0/0 | ready for Planning (run TDR/design/DB/ARCH skills first if the feature needs new decisions) |
| FEAT-031 Field definitions | Designing | 6/6 | 0/0 | ready for Planning (run TDR/design/DB/ARCH skills first if the feature needs new decisions) |
| FEAT-032 Calculated fields | Designing | 3/3 | 0/0 | ready for Planning (run TDR/design/DB/ARCH skills first if the feature needs new decisions) |
| FEAT-033 Dependencies | Designing | 6/6 | 0/0 | ready for Planning (run TDR/design/DB/ARCH skills first if the feature needs new decisions) |
| FEAT-034 Recurrence | Designing | 3/3 | 0/0 | ready for Planning (run TDR/design/DB/ARCH skills first if the feature needs new decisions) |
| FEAT-035 Multiple lists | Designing | 4/4 | 0/0 | ready for Planning (run TDR/design/DB/ARCH skills first if the feature needs new decisions) |
| FEAT-036 Collaborative docs | Designing | 4/4 | 0/0 | ready for Planning (run TDR/design/DB/ARCH skills first if the feature needs new decisions) |
| FEAT-037 Wikis and publishing | Designing | 4/4 | 0/0 | ready for Planning (run TDR/design/DB/ARCH skills first if the feature needs new decisions) |
| FEAT-038 Forms | Designing | 4/4 | 0/0 | ready for Planning (run TDR/design/DB/ARCH skills first if the feature needs new decisions) |
| FEAT-039 Template library | Designing | 2/2 | 0/0 | ready for Planning (run TDR/design/DB/ARCH skills first if the feature needs new decisions) |
| FEAT-040 Data import | Designing | 3/3 | 0/0 | ready for Planning (run TDR/design/DB/ARCH skills first if the feature needs new decisions) |
| FEAT-041 Gantt and timeline | Designing | 3/3 | 0/0 | ready for Planning (run TDR/design/DB/ARCH skills first if the feature needs new decisions) |
| FEAT-042 Workload and team | Designing | 2/2 | 0/0 | ready for Planning (run TDR/design/DB/ARCH skills first if the feature needs new decisions) |
| FEAT-043 Time tracking | Designing | 5/5 | 0/0 | ready for Planning (run TDR/design/DB/ARCH skills first if the feature needs new decisions) |
| FEAT-044 Timesheets | Designing | 3/3 | 0/0 | ready for Planning (run TDR/design/DB/ARCH skills first if the feature needs new decisions) |
| FEAT-045 Sprints | Designing | 7/7 | 0/0 | ready for Planning (run TDR/design/DB/ARCH skills first if the feature needs new decisions) |
| FEAT-046 Goals | Designing | 2/2 | 0/0 | ready for Planning (run TDR/design/DB/ARCH skills first if the feature needs new decisions) |
| FEAT-047 Dashboards and reports | Designing | 4/4 | 0/0 | ready for Planning (run TDR/design/DB/ARCH skills first if the feature needs new decisions) |
| FEAT-048 Automation rules | Designing | 4/4 | 0/0 | ready for Planning (run TDR/design/DB/ARCH skills first if the feature needs new decisions) |
| FEAT-049 Run history | Designing | 4/4 | 0/0 | ready for Planning (run TDR/design/DB/ARCH skills first if the feature needs new decisions) |
| FEAT-050 Messaging | Designing | 5/5 | 0/0 | ready for Planning (run TDR/design/DB/ARCH skills first if the feature needs new decisions) |
| FEAT-051 Posts | Designing | 2/2 | 0/0 | ready for Planning (run TDR/design/DB/ARCH skills first if the feature needs new decisions) |
| FEAT-052 Whiteboards | Designing | 3/3 | 0/0 | ready for Planning (run TDR/design/DB/ARCH skills first if the feature needs new decisions) |
| FEAT-053 Mind maps and maps | Designing | 4/4 | 0/0 | ready for Planning (run TDR/design/DB/ARCH skills first if the feature needs new decisions) |
| FEAT-054 Calls and recordings | Designing | 3/3 | 0/0 | ready for Planning (run TDR/design/DB/ARCH skills first if the feature needs new decisions) |
| FEAT-055 Proofing | Designing | 2/2 | 0/0 | ready for Planning (run TDR/design/DB/ARCH skills first if the feature needs new decisions) |
| FEAT-056 Developer access | Designing | 7/7 | 0/0 | ready for Planning (run TDR/design/DB/ARCH skills first if the feature needs new decisions) |
| FEAT-057 Connected tools | Designing | 10/10 | 0/0 | ready for Planning (run TDR/design/DB/ARCH skills first if the feature needs new decisions) |
| FEAT-058 Assistant and credits | Designing | 6/6 | 0/0 | ready for Planning (run TDR/design/DB/ARCH skills first if the feature needs new decisions) |
| FEAT-059 AI productivity | Designing | 6/6 | 0/0 | ready for Planning (run TDR/design/DB/ARCH skills first if the feature needs new decisions) |
| FEAT-060 Agents and MCP | Designing | 3/3 | 0/0 | ready for Planning (run TDR/design/DB/ARCH skills first if the feature needs new decisions) |
| FEAT-061 Enterprise identity | Designing | 4/4 | 0/0 | ready for Planning (run TDR/design/DB/ARCH skills first if the feature needs new decisions) |
| FEAT-062 Governance | Designing | 4/4 | 0/0 | ready for Planning (run TDR/design/DB/ARCH skills first if the feature needs new decisions) |
| FEAT-063 Project Foundation | Building | 10/10 | 1/15 | unblock or finish remaining tasks |

Generated by `sdd_check.py index` on 2026-12-31. Do not edit between the markers.
<!-- sdd:index:end -->

## Where things are

| What | Where |
|---|---|
| Epics (optional) | `epics/` (step 1) |
| Features | `features/` (step 1) |
| Product decisions | `prds/` (step 1) |
| Technical decisions | `tdrs/` (step 2) |
| Visual language and components | `design-system/` (step 3) |
| Screens, flow, client approval | `design/` (step 4) |
| Data model | `DATABASE.md` (step 5) |
| Structure and dependency rules | `ARCHITECTURE.md` (step 6) |
| Task plan | `tasks/<feature-folder>/` (step 7) |
| Quality matrix | `QUALITY.md` |

The table above is generated; the links appear as each output is created.
