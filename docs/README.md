# Project docs: specs and plan

All specifications and the task plan for this project, produced step by step with the spec-driven development skills. Code lives at the project root, never in this folder.

```
Features + PRDs -> TDRs -> Design System -> Product Design -> Database Design -> Architecture -> Tasks -> Implementation
```

## Project map

<!-- sdd:index:start -->
| # | Step | Output | Items | Approved | Not approved | Blocked | Gate |
|---|---|---|---|---|---|---|---|
| 1 | PRDs | [`prds/README.md`](prds/README.md) | 88 | 87 | 0 | 0 | passed |
| 2 | TDRs | `tdrs/README.md` (not created yet) | 0 | 0 | 0 | 0 | - |
| 3 | Design System | `design-system/README.md` (not created yet) | 0 | 0 | 0 | 0 | - |
| 4 | Product Design | `design/README.md` (not created yet) | 0 | 0 | 0 | 0 | - |
| 5 | Database Design | `DATABASE.md` (not created yet) | 0 | 0 | 0 | 0 | - |
| 6 | Architecture | `ARCHITECTURE.md` (not created yet) | 0 | 0 | 0 | 0 | - |
| 7 | Tasks | `tasks/README.md` (not created yet) | 0 | 0 ready / 0 done | 0 | 0 | - |
| 8 | Implementation | code at the project root | - | - | - | - | after tasks exist |

| Epic | Status | Features done/total |
|---|---|---|
| EPIC-001 Identity | Active | 0/3 |
| EPIC-002 Workspaces and members | Active | 0/3 |
| EPIC-003 Permissions | Active | 0/2 |
| EPIC-004 Work hierarchy | Active | 0/3 |
| EPIC-005 Tasks | Planned later | 0/4 |
| EPIC-006 Collaboration basics | Planned later | 0/3 |
| EPIC-007 Core views | Planned later | 0/5 |
| EPIC-008 Notifications and home | Planned later | 0/3 |
| EPIC-009 Platform operations | Planned later | 0/2 |
| EPIC-010 Billing and limits | Planned later | 0/2 |
| EPIC-011 Custom fields and types | Planned later | 0/2 |
| EPIC-012 Advanced tasks | Planned later | 0/3 |
| EPIC-013 Documents | Planned later | 0/2 |
| EPIC-014 Forms templates and import | Planned later | 0/3 |
| EPIC-015 Planning views | Planned later | 0/2 |
| EPIC-016 Time | Planned later | 0/2 |
| EPIC-017 Sprints goals and dashboards | Planned later | 0/3 |
| EPIC-018 Automations | Planned later | 0/2 |
| EPIC-019 Chat and posts | Planned later | 0/2 |
| EPIC-020 Visual collaboration | Planned later | 0/2 |
| EPIC-021 Meetings recording and proofing | Planned later | 0/2 |
| EPIC-022 API and integrations | Planned later | 0/2 |
| EPIC-023 Artificial intelligence | Planned later | 0/3 |
| EPIC-024 Enterprise | Planned later | 0/2 |

| Feature | Status | PRDs | Tasks done/total | Next |
|---|---|---|---|---|
| FEAT-001 Registration and sign-in | Designing | 10/10 | 0/0 | ready for Planning (run TDR/design/DB/ARCH skills first if the feature needs new decisions) |
| FEAT-002 Account security | Designing | 9/9 | 0/0 | ready for Planning (run TDR/design/DB/ARCH skills first if the feature needs new decisions) |
| FEAT-003 Personal profile | Designing | 10/10 | 0/0 | ready for Planning (run TDR/design/DB/ARCH skills first if the feature needs new decisions) |
| FEAT-004 Workspace lifecycle | Designing | 8/8 | 0/0 | ready for Planning (run TDR/design/DB/ARCH skills first if the feature needs new decisions) |
| FEAT-005 Membership | Designing | 8/8 | 0/0 | ready for Planning (run TDR/design/DB/ARCH skills first if the feature needs new decisions) |
| FEAT-006 Teams | Designing | 7/7 | 0/0 | ready for Planning (run TDR/design/DB/ARCH skills first if the feature needs new decisions) |
| FEAT-007 Access inheritance | Designing | 7/7 | 0/0 | ready for Planning (run TDR/design/DB/ARCH skills first if the feature needs new decisions) |
| FEAT-008 Sharing and guests | Designing | 6/6 | 0/0 | ready for Planning (run TDR/design/DB/ARCH skills first if the feature needs new decisions) |
| FEAT-009 Spaces and folders | Designing | 7/7 | 0/0 | ready for Planning (run TDR/design/DB/ARCH skills first if the feature needs new decisions) |
| FEAT-010 Lists and lifecycle | Designing | 8/8 | 0/0 | ready for Planning (run TDR/design/DB/ARCH skills first if the feature needs new decisions) |
| FEAT-011 Space preferences | Designing | 7/7 | 0/0 | ready for Planning (run TDR/design/DB/ARCH skills first if the feature needs new decisions) |
| FEAT-012 Task management | Planned later | 0/0 | 0/0 | start specifying (write its PRDs) |
| FEAT-013 Status workflows | Planned later | 0/0 | 0/0 | start specifying (write its PRDs) |
| FEAT-014 Subtasks and checklists | Planned later | 0/0 | 0/0 | start specifying (write its PRDs) |
| FEAT-015 Bulk operations | Planned later | 0/0 | 0/0 | start specifying (write its PRDs) |
| FEAT-016 Task discussions | Planned later | 0/0 | 0/0 | start specifying (write its PRDs) |
| FEAT-017 Attachments | Planned later | 0/0 | 0/0 | start specifying (write its PRDs) |
| FEAT-018 Live activity | Planned later | 0/0 | 0/0 | start specifying (write its PRDs) |
| FEAT-019 List and filters | Planned later | 0/0 | 0/0 | start specifying (write its PRDs) |
| FEAT-020 Board | Planned later | 0/0 | 0/0 | start specifying (write its PRDs) |
| FEAT-021 Calendar | Planned later | 0/0 | 0/0 | start specifying (write its PRDs) |
| FEAT-022 Table | Planned later | 0/0 | 0/0 | start specifying (write its PRDs) |
| FEAT-023 Activity and embeds | Planned later | 0/0 | 0/0 | start specifying (write its PRDs) |
| FEAT-024 Inbox and delivery | Planned later | 0/0 | 0/0 | start specifying (write its PRDs) |
| FEAT-025 My work | Planned later | 0/0 | 0/0 | start specifying (write its PRDs) |
| FEAT-026 Global search | Planned later | 0/0 | 0/0 | start specifying (write its PRDs) |
| FEAT-027 Platform support | Planned later | 0/0 | 0/0 | start specifying (write its PRDs) |
| FEAT-028 Export and audit | Planned later | 0/0 | 0/0 | start specifying (write its PRDs) |
| FEAT-029 Subscriptions | Planned later | 0/0 | 0/0 | start specifying (write its PRDs) |
| FEAT-030 Plan entitlements | Planned later | 0/0 | 0/0 | start specifying (write its PRDs) |
| FEAT-031 Field definitions | Planned later | 0/0 | 0/0 | start specifying (write its PRDs) |
| FEAT-032 Calculated fields | Planned later | 0/0 | 0/0 | start specifying (write its PRDs) |
| FEAT-033 Dependencies | Planned later | 0/0 | 0/0 | start specifying (write its PRDs) |
| FEAT-034 Recurrence | Planned later | 0/0 | 0/0 | start specifying (write its PRDs) |
| FEAT-035 Multiple lists | Planned later | 0/0 | 0/0 | start specifying (write its PRDs) |
| FEAT-036 Collaborative docs | Planned later | 0/0 | 0/0 | start specifying (write its PRDs) |
| FEAT-037 Wikis and publishing | Planned later | 0/0 | 0/0 | start specifying (write its PRDs) |
| FEAT-038 Forms | Planned later | 0/0 | 0/0 | start specifying (write its PRDs) |
| FEAT-039 Template library | Planned later | 0/0 | 0/0 | start specifying (write its PRDs) |
| FEAT-040 Data import | Planned later | 0/0 | 0/0 | start specifying (write its PRDs) |
| FEAT-041 Gantt and timeline | Planned later | 0/0 | 0/0 | start specifying (write its PRDs) |
| FEAT-042 Workload and team | Planned later | 0/0 | 0/0 | start specifying (write its PRDs) |
| FEAT-043 Time tracking | Planned later | 0/0 | 0/0 | start specifying (write its PRDs) |
| FEAT-044 Timesheets | Planned later | 0/0 | 0/0 | start specifying (write its PRDs) |
| FEAT-045 Sprints | Planned later | 0/0 | 0/0 | start specifying (write its PRDs) |
| FEAT-046 Goals | Planned later | 0/0 | 0/0 | start specifying (write its PRDs) |
| FEAT-047 Dashboards and reports | Planned later | 0/0 | 0/0 | start specifying (write its PRDs) |
| FEAT-048 Automation rules | Planned later | 0/0 | 0/0 | start specifying (write its PRDs) |
| FEAT-049 Run history | Planned later | 0/0 | 0/0 | start specifying (write its PRDs) |
| FEAT-050 Messaging | Planned later | 0/0 | 0/0 | start specifying (write its PRDs) |
| FEAT-051 Posts | Planned later | 0/0 | 0/0 | start specifying (write its PRDs) |
| FEAT-052 Whiteboards | Planned later | 0/0 | 0/0 | start specifying (write its PRDs) |
| FEAT-053 Mind maps and maps | Planned later | 0/0 | 0/0 | start specifying (write its PRDs) |
| FEAT-054 Calls and recordings | Planned later | 0/0 | 0/0 | start specifying (write its PRDs) |
| FEAT-055 Proofing | Planned later | 0/0 | 0/0 | start specifying (write its PRDs) |
| FEAT-056 Developer access | Planned later | 0/0 | 0/0 | start specifying (write its PRDs) |
| FEAT-057 Connected tools | Planned later | 0/0 | 0/0 | start specifying (write its PRDs) |
| FEAT-058 Assistant and credits | Planned later | 0/0 | 0/0 | start specifying (write its PRDs) |
| FEAT-059 AI productivity | Planned later | 0/0 | 0/0 | start specifying (write its PRDs) |
| FEAT-060 Agents and MCP | Planned later | 0/0 | 0/0 | start specifying (write its PRDs) |
| FEAT-061 Enterprise identity | Planned later | 0/0 | 0/0 | start specifying (write its PRDs) |
| FEAT-062 Governance | Planned later | 0/0 | 0/0 | start specifying (write its PRDs) |

Generated by `sdd_check.py index` on 2026-12-30. Do not edit between the markers.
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
