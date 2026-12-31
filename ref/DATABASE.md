# DATABASE.md — TaskHub

**المدخلات:** `BUSINESS.md` (بديل مؤقت للـ PRDs) و`TECHNICAL.md` و`ARCHITECTURE.md`.
**النوع:** Relational. PostgreSQL + Prisma، ومعاه Redis (queues وcache)، Meilisearch (فهرس بحث بيتبني من Postgres)، وObject Storage (محتوى الملفات).

## 1. اتفاقيات عامة

- `[DB-001]` الأسماء snake_case، والجداول جمع.
- `[DB-002]` الـ PK هو `id uuid` (UUIDv7).
- `[DB-003]` كل جدول tenant فيه `workspace_id` و`UNIQUE(workspace_id, id)`، والـ FKs بين جداول الـ tenant **مركبة** `(workspace_id, x_id)` عشان يستحيل ربط بيانات بين workspaces.
- `[DB-004]` RLS مفعّل على كل جداول الـ tenant: `workspace_id = current_setting('app.workspace_id')`.
- `[DB-005]` `created_at` و`updated_at` بـ `timestamptz` UTC. والجداول القابلة للتعديل من المستخدم فيها `created_by`.
- `[DB-006]` الحذف `deleted_at` والأرشفة `archived_at`.
- `[DB-007]` الحالات الثابتة `text` + `CHECK` (أسهل في الـ migration من enum).
- `[DB-008]` الفلوس `numeric(19,4)` + `currency char(3)`.
- `[DB-009]` الترتيب `position text` (fractional index) بـ collation "C".
- `[DB-010]` `version int` على tasks وlocations وviews وdoc_pages للـ realtime.
- `[DB-011]` `jsonb` للإعدادات بس (filters, config)، مش لبيانات ليها علاقات.

- `[DB-015]` استثناءات RLS: المستخدم يشوف صفوفه في `memberships` والـ workspaces بتاعته (`app.user_id`). البحث بـ token (دعوة، API token، رابط أو form عام، webhook وارد) عن طريق functions محدودة بترجع الـ workspace_id بس وبعدين يتظبط الـ context. `billing_events` عام.
- `[DB-016]` أي عمود `color` قيمته من الـ 10 ألوان في `DESIGN-SYSTEM.md` (`CHECK`).

في الجداول تحت، الأعمدة العامة (`id`, `workspace_id`, التواريخ) مش مكررة.

## 2. الرسومات

### 2.1 الأعضاء والصلاحيات

```mermaid
erDiagram
    users ||--o{ memberships : has
    workspaces ||--o{ memberships : has
    workspaces ||--o{ teams : has
    teams ||--o{ team_members : has
    users ||--o{ team_members : joins
    workspaces ||--o{ invitations : sends
    roles ||--o{ memberships : customizes
    locations ||--o{ access_grants : shared_by
```

### 2.2 الهيكل والتاسكات

```mermaid
erDiagram
    workspaces ||--o{ locations : contains
    locations ||--o{ locations : parent_of
    locations }o--o| status_sets : uses
    status_sets ||--o{ statuses : has
    locations ||--o{ tasks : home_of
    tasks ||--o{ tasks : parent_of
    statuses ||--o{ tasks : current
    tasks ||--o{ task_lists : also_in
    locations ||--o{ task_lists : includes
    tasks ||--o{ task_assignees : has
    users ||--o{ task_assignees : assigned
    tasks ||--o{ task_dependencies : blocks
    tasks ||--o{ checklists : has
    checklists ||--o{ checklist_items : has
    tasks ||--o{ comments : has
    field_definitions ||--o{ field_values : has
    tasks ||--o{ field_values : has
    tasks ||--o{ time_entries : tracked
```

### 2.3 المحتوى والتخطيط

```mermaid
erDiagram
    docs ||--o{ doc_pages : has
    doc_pages ||--o{ doc_pages : parent_of
    doc_pages ||--o{ doc_versions : history
    locations ||--o{ views : has
    locations ||--o| sprints : is
    goals ||--o{ goal_targets : has
    dashboards ||--o{ dashboard_cards : has
    forms ||--o{ form_submissions : receives
    form_submissions ||--o| tasks : creates
    automations ||--o{ automation_runs : logs
    channels ||--o{ messages : has
    channels ||--o{ channel_members : has
```

## 3. الجداول

### 3.1 Identity (جداول عامة من غير `workspace_id`)

| الجدول | أهم الأعمدة | القيود والـ indexes |
|---|---|---|
| `users` | email, name, avatar_file_key, locale, timezone, theme, email_verified_at, deleted_at | unique `lower(email)` |
| `accounts`, `sessions`, `verifications`, `two_factors` | حسب schema الخاصة بـ Better Auth | متتعدلش يدوي |
| `platform_admins` | user_id, role | unique user_id |

### 3.2 Workspace وBilling

| الجدول | أهم الأعمدة | القيود |
|---|---|---|
| `workspaces` | name, slug, task_prefix, task_seq, plan (beta/free/core/business/enterprise), settings jsonb, suspended_at, deleted_at | unique slug |
| `memberships` | user_id, role (owner/admin/member/limited/guest), custom_role_id, status | unique (workspace, user)، وpartial unique لـ owner واحد |
| `roles` | name, permissions text[] | unique (workspace, name) |
| `teams`, `team_members` | name, handle / team_id, user_id | unique handle |
| `invitations` | email, role, token_hash, expires_at, accepted_at, revoked_at | unique pending (workspace, email) |
| `subscriptions` | provider, provider_ref, plan, cycle, status, seats, trial_ends_at, period_end, grace_ends_at | unique workspace |
| `billing_events` | provider_event_id, type, payload | unique provider_event_id |
| `usage_counters` | metric, period_start, used | unique (workspace, metric, period) |
| `credit_ledger` | user_id, delta, reason, ref_id, period_start | append-only |

### 3.3 Access

| الجدول | أهم الأعمدة | القيود |
|---|---|---|
| `access_grants` | location_id / task_id / doc_id / dashboard_id / channel_id, user_id / team_id, level (view/comment/edit/full) | `CHECK num_nonnulls(targets)=1` و`num_nonnulls(user_id,team_id)=1`، وunique لكل (target, principal) |
| `public_links` | doc_id / form_id / view_id, token_hash, expires_at, revoked_at | unique token_hash |

### 3.4 Hierarchy

| الجدول | أهم الأعمدة | القيود |
|---|---|---|
| `locations` | type (space/folder/list), parent_id, path ltree, name, color, icon, description, is_private, status_set_id (null = يورث), clickapps jsonb (Space)، position, archived_at, deleted_at, deletion_batch_id | GiST على path (الـ labels هي الـ UUID من غير شرطات)، وindex (workspace, parent_id, position) |
| `status_sets` | name | |
| `statuses` | status_set_id, name, color, group (not_started/active/done/closed), position, wip_limit | unique (set, lower(name)) |
| `favorites`, `recents` | user_id, target_type, target_id | unique لكل user وtarget |

`[DB-012]` الـ Space والـ Folder والـ List في جدول واحد، عشان الوراثة والمشاركة والنقل يبقوا بمنطق واحد. قواعد الأب (list مبيبقاش أب، ومفيش subfolder جوه subfolder) بتتفرض في الـ domain وبـ trigger.

### 3.5 Tasks

| الجدول | أهم الأعمدة | القيود والـ indexes |
|---|---|---|
| `tasks` | home_list_id, parent_id, root_id, depth, seq, title varchar(500), description_state bytea, description_text, status_id, priority smallint, type_id, start_date, due_date, start_has_time, due_has_time, time_estimate_sec, sprint_points, position, recurrence_id, version, closed_at, archived_at, deleted_at, deletion_batch_id | unique (workspace, seq)، `CHECK depth<=7`، `CHECK due>=start`، وindexes: (list, status, position)، (list, due_date)، (parent_id)، (root_id)، (workspace, updated_at) |
| `task_types` | name, icon, is_milestone | unique name |
| `task_lists` | task_id, list_id, position | unique (task, list) |
| `task_assignees` | task_id, user_id / team_id | `CHECK num_nonnulls=1`، وpartial unique (task, user) و(task, team)، وindex (user_id, task_id) |
| `task_watchers` | task_id, user_id | unique |
| `tags`, `task_tags` | space_id, name, color / task_id, tag_id | unique (space, lower(name)) |
| `task_dependencies` | blocker_id, blocked_id | unique، `CHECK blocker<>blocked` |
| `task_links` | task_id, linked_task_id / linked_doc_id | target واحد بس |
| `checklists`, `checklist_items` | task_id, name / checklist_id, text, checked, assignee_id, position | |
| `recurrences` | rule (RRULE), trigger (on_close/schedule), next_run_at, ended_at | index next_run_at |
| `recurrence_runs` | recurrence_id, occurrence_at, task_id | unique (recurrence, occurrence_at) |

### 3.6 Custom Fields

| الجدول | أهم الأعمدة | القيود |
|---|---|---|
| `field_definitions` | location_id (null = workspace), name, type, config jsonb, required, position, deleted_at | |
| `field_options` | field_id, label, color, position | |
| `field_values` | task_id, field_id, value_text, value_number numeric, value_date, value_bool, value_json | unique (task, field)، indexes (field, value_text/number/date) |
| `field_value_items` | task_id, field_id, option_id / user_id / linked_task_id / file_id | للقيم المتعددة، وتارجت واحد |

`[DB-013]` قيم الـ formula والـ rollup والـ auto progress بتتخزن في `field_values` وبيعيد حسابها worker، عشان الفلترة والترتيب.

### 3.7 Collaboration

| الجدول | أهم الأعمدة | القيود |
|---|---|---|
| `comments` | task_id / doc_page_id / file_id, parent_id, author_id, body jsonb, anchor jsonb (proofing), assigned_to, resolved_at, scheduled_at, deleted_at | target واحد |
| `reactions` | comment_id / message_id, user_id, emoji | unique |
| `files` | storage_key, name, mime, size, scan_status, uploaded_by, deleted_at | unique storage_key |
| `attachments` | file_id, task_id / comment_id / message_id / doc_page_id | target واحد |
| `channels` | type (channel/dm/group_dm), location_id, name, is_private | |
| `channel_members` | channel_id, user_id, last_read_message_id, muted | unique |
| `messages` | channel_id, parent_id, author_id, kind (message/post), title, body jsonb, pinned_at, task_id, deleted_at | index (channel, id desc) |
| `calls` | channel_id / task_id, room_ref, started_at, ended_at | |
| `call_participants` | call_id, user_id, joined_at, left_at | |

### 3.8 Docs وViews وWhiteboards

| الجدول | أهم الأعمدة | القيود |
|---|---|---|
| `docs` | location_id, title, is_private, is_wiki, verified_at, protected, archived_at, deleted_at | |
| `doc_pages` | doc_id, parent_id, title, content_state bytea (Yjs), content_text, position, version | |
| `doc_versions` | page_id, content_state, created_by | تتمسح بعد 90 يوم |
| `doc_tags` | doc_id, name | unique |
| `whiteboards` | location_id, name, content_state bytea | |
| `views` | location_id (null = Everything), type, name, visibility (private/shared/protected), owner_id, is_default, config jsonb, position | partial unique default لكل location |
| `view_user_state` | view_id, user_id, overrides jsonb | unique |
| `templates` | kind, name, payload jsonb, visibility | |

Mind Map وMap وGantt وWorkload **Views فوق نفس البيانات** ومالهاش جداول. السعة بتتخزن في `member_capacities` (user_id, view_id, unit, amount).

### 3.9 Time وSprints وGoals وDashboards

| الجدول | أهم الأعمدة | القيود |
|---|---|---|
| `time_entries` | task_id, user_id, started_at, ended_at, duration_sec, billable, note, timesheet_id | **partial unique (workspace_id, user_id) where ended_at is null** |
| `time_entry_tags` | entry_id, name | unique |
| `timesheets` | user_id, week_start, status (open/submitted/approved/rejected), reviewed_by | unique (user, week) |
| `sprint_folders` | folder_id, length_weeks, auto_rollover | `CHECK 1..4` |
| `sprints` | list_id, folder_id, start_date, end_date, status (planned/active/done) | partial unique active لكل folder |
| `sprint_snapshots` | sprint_id, day, total_points, done_points, status_counts jsonb | unique (sprint, day) |
| `goal_folders`, `goals` | name / folder_id, owner_id, due_date | |
| `goal_targets` | goal_id, type (number/money/bool/tasks), start, target, current | |
| `goal_target_tasks` | target_id, task_id | unique |
| `dashboards`, `dashboard_cards` | name, is_private, refresh_sec / type, config jsonb, layout jsonb | |

### 3.10 Forms وAutomations وNotifications

| الجدول | أهم الأعمدة | القيود |
|---|---|---|
| `forms` | list_id, name, schema jsonb, branding jsonb, active | |
| `form_submissions` | form_id, answers jsonb, task_id, ip_hash | |
| `automations` | location_id, name, trigger jsonb, conditions jsonb, actions jsonb, active, created_by | index (location, trigger type) |
| `automation_runs` | automation_id, event_id, status, depth, attempts, error | unique (automation, event)، retention 30 يوم |
| `notifications` | user_id, type, actor_id, target_type, target_id, is_important, read_at, snoozed_until, cleared_at, event_id | unique (user, event)، index (user, cleared_at, created_at) |
| `notification_preferences` | user_id, type, channel, enabled | unique |
| `push_subscriptions` | user_id, endpoint, keys | unique endpoint |
| `reminders` | user_id, task_id, note, remind_at, sent_at | index remind_at where sent_at is null |
| `notes` | user_id, content jsonb | Notepad |

### 3.11 API وIntegrations وAI وAdmin

| الجدول | أهم الأعمدة | القيود |
|---|---|---|
| `api_tokens` | user_id, name, token_hash, scopes, expires_at, revoked_at | unique hash |
| `oauth_apps`, `oauth_grants` | client_id, secret_hash, redirect_uris / app_id, user_id, scopes | unique client_id |
| `webhooks`, `webhook_deliveries` | url, secret_enc, events / webhook_id, event_id, status, attempts | unique (webhook, event) |
| `integrations` | provider, user_id, credentials_enc, config jsonb, status | |
| `external_links` | task_id, provider, external_id, url | unique (provider, external_id, task) |
| `email_messages` | task_id, direction, message_id, from, to, body | unique message_id |
| `sso_configs`, `scim_tokens` | type, config jsonb, domain / token_hash | domain متحقق وunique |
| `ai_agents` | name, instructions, autopilot, active | |
| `ai_runs` | agent_id, user_id, status, credits, input_ref, output_ref | |
| `ai_actions` | run_id, action jsonb, status (pending/approved/rejected/executed), approved_by | |
| `ai_chunks` | source_type, source_id, chunk, embedding vector | HNSW + فلترة workspace |
| `meeting_notes` | call_id, summary, doc_id | |
| `import_jobs`, `export_jobs` | type, status, file_id, report jsonb | |
| `feature_flags` | key, enabled | unique (workspace, key) |
| `support_access` | admin_id, granted_by, reason, expires_at | |

### 3.12 البنية التحتية

| الجدول | أهم الأعمدة | القيود |
|---|---|---|
| `activity_events` | actor_id, entity_type, entity_id, action, changes jsonb, created_at | append-only، partition شهري، PK (created_at, id)، index (workspace, entity, created_at) |
| `audit_logs` | actor_id, action, target, ip, metadata, created_at | append-only، partition شهري |
| `outbox_events` | type, aggregate_id, payload, processed_at, attempts | index where processed_at is null |
| `idempotency_keys` | user_id, key, request_hash, response, expires_at | unique (user, key) |

## 4. ملكية الجداول

`[DB-014]` كل module يكتب في جداوله بس (ARCH-008):

| Module | الجداول |
|---|---|
| identity | users, accounts, sessions, verifications, two_factors, sso_configs, scim_tokens |
| workspaces | workspaces, memberships, teams, team_members, invitations |
| billing | subscriptions, billing_events, credit_ledger |
| files | files |
| access | roles, access_grants, public_links |
| hierarchy | locations, status_sets, statuses, favorites, recents |
| custom-fields | field_* |
| tasks | tasks, task_*, tags, checklists, checklist_items, recurrences, recurrence_runs |
| comments / attachments | comments, reactions (تعليقات ورسائل) / attachments |
| chat / calls | channels, channel_members, messages / calls, call_participants, meeting_notes |
| docs / whiteboards / views | doc*, / whiteboards / views, view_user_state, member_capacities |
| time / sprints / goals | time_*, timesheets / sprint_* / goal_* |
| forms / templates | forms, form_submissions / templates |
| notifications | notifications, notification_preferences, push_subscriptions, reminders, notes |
| dashboards / import-export | dashboards, dashboard_cards / import_jobs, export_jobs |
| public-api / integrations | api_tokens, oauth_*, webhooks, webhook_deliveries / integrations, external_links, email_messages |
| automations / ai | automations, automation_runs / ai_* |
| admin | platform_admins, support_access |
| common | usage_counters, activity_events, audit_logs, outbox_events, idempotency_keys, feature_flags |

## 5. قواعد البيزنس ومكان فرضها

| القاعدة | تتفرض فين |
|---|---|
| Owner واحد، Timer واحد، Sprint active واحد | partial unique index |
| عمق 7، تاريخ النهاية بعد البداية | CHECK |
| حد 1,000 subtask | transaction مع lock على الـ root |
| منع دوائر dependencies | transaction مع advisory lock للـ workspace + recursive CTE |
| منع دوائر الـ formula | domain وقت حفظ التعريف |
| معرّف التاسك | `UPDATE workspaces SET task_seq = task_seq + 1 RETURNING` في نفس الـ transaction |
| حدود الباقة | زيادة atomic في `usage_counters` |
| رصيد AI ميبقاش سالب | lock ثم فحص ثم إدخال في `credit_ledger` |
| Subtask في نفس list الأب | domain + trigger |
| `home_list_id` يشاور على list | trigger |
| حدود التخزين | `usage_counters` وقت تأكيد الرفع |
| Required field قبل الإقفال | domain في use case الإقفال |
| Status مطابق لـ status set بتاع الـ list | domain، ومعاه mapping عند النقل |
| Timesheet معتمد مقفول | domain + trigger |
| تكرار من غير duplicate | unique على `recurrence_runs` |

## 6. دورة حياة البيانات

- **Trash:** استرجاع 30 يوم ثم حذف نهائي بـ job على دفعات. حذف location أو task يعلّم الأبناء بنفس `deletion_batch_id` (عمود في `locations` و`tasks`) عشان يرجعوا مع بعض.
- **Workspace محذوف:** 30 يوم ثم مسح الصفوف والملفات وفهرس البحث والـ embeddings.
- **مستخدم محذوف:** البيانات الشخصية تتمسح والصف يفضل باسم "مستخدم محذوف"، عشان المراجع متتكسرش.
- **Retention:** `automation_runs` 30 يوم، `doc_versions` 90 يوم، `outbox_events` المتنفذة 7 أيام، `audit_logs` سنة.

## 7. الأمان والـ Migrations

- يوزر `app` من غير ownership (خاضع لـ RLS)، ويوزر `migrator` للـ schema، ويوزر `system` محدود للـ jobs اللي بتلف على كل الـ workspaces.
- الـ tokens والـ secrets متخزنة hash، واللي محتاجين نقراه (integrations, webhooks) مشفّر.
- Prisma Migrate بأسلوب expand/contract. الـ RLS والـ partitions والـ partial indexes وltree وpgvector في SQL migrations يدوية.
- Seed: أنواع التاسك، status set افتراضي، قوالب البداية. بيانات تجريبية للـ local بس.

## 8. Decision Log

| ID | القرار | المصدر | الحالة |
|---|---|---|---|
| DB-001, 002, 005–011 | الاتفاقيات | TECHNICAL 27, 33, 36 + defaults | Approved |
| DB-003, 004 | عزل الـ tenants | TECHNICAL 26 | Approved |
| DB-012 | جدول `locations` موحّد | TECHNICAL 28 | Approved |
| DB-013 | تخزين القيم المحسوبة | اقتراح | Approved |
| DB-014 | ملكية الجداول | ARCH-008 | Approved |
| DB-015 | استثناءات RLS | TECHNICAL 26 | Approved |
| DB-016 | ألوان ثابتة | DESIGN-SYSTEM 2.3 | Approved |

تسليم الملف للأيجنت معناه اعتماد القرارات دي. **معلق:** أعمدة مزود الدفع (بعد اختياره)، وأبعاد الـ embedding (بعد اختيار موديل الـ AI).
