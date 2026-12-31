# ARCHITECTURE.md — TaskHub

**المدخلات:** `BUSINESS.md` و`TECHNICAL.md`. القواعد الموسومة `[ARCH-xxx]` إلزامية. تسليم الملف للأيجنت معناه اعتمادها. أي تغيير = قاعدة جديدة برقم جديد تلغي القديمة.

## 1. نظرة عامة

- **Backend:** Modular Monolith. image واحدة بتشتغل كـ 3 processes: `api` و`realtime` و`worker`.
- **Frontend:** React SPA بتنظيم Feature-based.
- **التشغيل:** Docker Compose على سيرفر واحد، والملفات والـ backups برا السيرفر.

```mermaid
flowchart TB
    U["Browser"] --> CF["Cloudflare"] --> C["Caddy<br/>TLS + static frontend"]
    C -->|"/api"| API["api"]
    C -->|"/socket.io و /collab"| RT["realtime"]
    API --> PG[("PostgreSQL")]
    RT --> PG
    API --> RD[("Redis")]
    RT <--> RD
    RD --> WK["worker"]
    WK --> PG
    WK --> MS[("Meilisearch")]
    WK --> EXT["Email / AI / Webhooks"]
    API --> ST["Object Storage"]
    API --> MS
```

## 2. شجرة المشروع `[ARCH-001]`

```
project/
├── compose.yaml
├── compose.prod.yaml
├── .env.example
├── deploy/                  # Caddyfile, setup, deploy, backup, restore
├── docs/                    # BUSINESS, TECHNICAL, ARCHITECTURE, prds, tdrs, tasks
├── .github/workflows/       # backend.yml, frontend.yml
├── backend/
│   ├── Dockerfile
│   ├── openapi.json         # العقد (مولّد)
│   ├── events.schema.json   # عقد الـ realtime (مولّد)
│   ├── prisma/              # schema + migrations
│   ├── test/                # integration, permissions matrix, load
│   └── src/
│       ├── entrypoints/     # api.ts, realtime.ts, worker.ts
│       ├── common/          # config, db, tenancy, permissions, outbox,
│       │                    # queue, errors, logging, storage, mail
│       ├── modules/         # identity, workspaces, access, hierarchy,
│       │                    # custom-fields, tasks, comments, ...
│       └── workflows/       # عمليات بتمس أكتر من module
└── frontend/
    ├── Dockerfile
    ├── e2e/
    └── src/
        ├── app/             # providers, router, layouts, styles
        ├── routes/          # صفحات رفيعة بتركّب الـ features
        ├── features/
        └── shared/          # components/ui, hooks, lib, api, i18n, config
```

`[ARCH-002]` ممنوع أي import بين `frontend/` و`backend/`. الفرونت بينسخ ملفات العقد بسكريبت `gen:api`، والـ CI يفشل لو النسخة قديمة.

## 3. طبقات الـ Modules

`[ARCH-003]` المستوى الأعلى يستورد من الأقل بس. **ممنوع** العكس، وممنوع الدوائر.

| المستوى | Modules | Epics |
|---|---|---|
| L0 | `common`: config, db, tenancy, permissions, entitlements, activity, audit, outbox, queue, realtime, errors, logging, storage, mail | كلها |
| L1 | identity | E01 |
| L2 | workspaces, files | E02، E06 |
| L3 | billing, access, hierarchy | E10، E03، E04 |
| L4 | custom-fields | E11 |
| L5 | tasks | E05، E12 |
| L6 | comments, attachments, docs, views, time, sprints, goals, forms, templates, chat, calls, whiteboards, public-api | E06، E07، E13–E17، E19–E22 |
| L7 | notifications (ومعاها reminders وnotes), search, dashboards, integrations, import-export | E08، E14، E17، E22 |
| L8 | automations, ai (ومعاها MCP) | E18، E23 |
| L9 | admin | E09، E24 |

- Enterprise (E24): الـ SSO وSCIM في identity، والـ Custom Roles في access.
- الفرونت بنفس المستويات والأسماء: `common` يقابلها `shared`، وidentity يقابلها `auth`، وaccess يقابلها `sharing`.

`[ARCH-004]` modules نفس المستوى ميستوردوش من بعض. الاستثناء الوحيد: `hierarchy` يستخدم `access`، و`access` ياخد مسار العنصر من اللي بيناديه ومبيستوردش `hierarchy`.

`[ARCH-005]` لو module تحت محتاج يأثر على اللي فوق، ينشر **domain event**. ولو العملية لازم تنجح كلها أو تفشل كلها، تتكتب في `workflows/`.

`[ARCH-034]` حدود الباقة تتفحص عن طريق `common/entitlements` (بيملك `usage_counters`). الـ `billing` بيحدّث الباقة بس.

## 4. Backend

### 4.1 تركيب الـ Module `[ARCH-006]`

```
modules/tasks/
├── index.ts              # الـ public API الوحيد
├── tasks.module.ts
├── http/                 # controllers + DTOs (Zod)
├── application/          # use cases (create-task.ts, move-task.ts)
├── domain/               # قواعد وevents من غير framework
├── data/                 # repositories (Prisma)
├── jobs/                 # queue consumers
└── tests/
```

`[ARCH-007]` الاتجاه: `http / jobs → application → domain`، و`application → data`. الـ `domain` ميعرفش Nest ولا Prisma ولا HTTP.

`[ARCH-008]` Prisma يتستخدم في `data/` بس، وكل module بيكتب في جداوله هو بس. التقارير (dashboards, search) ليها read queries معلنة.

### 4.2 مسار أي طلب كتابة

```mermaid
sequenceDiagram
    participant C as Client
    participant A as api
    participant DB as PostgreSQL
    participant W as worker
    participant R as realtime
    C->>A: PATCH /api/v1/tasks/:id
    A->>A: auth ثم tenant ثم validation ثم permission ثم limits
    A->>DB: transaction: update + activity + outbox
    A-->>C: 200
    W->>DB: يقرا outbox
    W->>W: search, notifications, automations, webhooks
    W->>R: event عن طريق Redis
    R-->>C: task.updated
```

### 4.3 قواعد إلزامية

- `[ARCH-009]` **Tenancy:** الـ `workspace_id` من الـ request context بعد التأكد من العضوية. كل transaction بتعمل `SET LOCAL app.workspace_id` عشان RLS. يوزر التطبيق مش owner للجداول، ويوزر الـ migrations منفصل.
- `[ARCH-010]` **الصلاحيات:** `common/permissions` policy خالصة، و`access` بيحمّل الـ grants. الفحص في الـ `application` layer، عشان يتطبق على HTTP والـ jobs والـ AI.
- `[ARCH-011]` **Outbox:** أي event يتكتب في نفس transaction التغيير. ممنوع enqueue مباشر بعد الحفظ.
- `[ARCH-012]` **Idempotency:** كل consumer يستحمل نفس الرسالة مرتين، وليه retries وfailed queue.
- `[ARCH-013]` **Automations/AI:** بتنفذ عن طريق نفس الـ use cases، وممنوع تكتب في الداتابيز مباشرة.
- `[ARCH-014]` **التكاملات الخارجية:** ورا interface في `common/` أو الـ module، وليها timeout وretry.
- `[ARCH-015]` **Errors:** شكل واحد `{ code, message, details, requestId }`. الـ domain يرمي errors ليها `code`، والترجمة في الفرونت.

### 4.4 عقد الـ API

- `[ARCH-035]` JSON بـ camelCase، والتواريخ ISO 8601 UTC. التاريخ من غير وقت يتبعت مع `hasTime: false`.
- `[ARCH-036]` القوائم: `?cursor=&limit=` (الافتراضي 50 والأقصى 100)، والرد `{ data, nextCursor }`.
- `[ARCH-037]` `PATCH` جزئي (الحقول المتغيرة بس)، وآخر كتابة تكسب لكل حقل.
- `[ARCH-038]` أي `POST` بينشئ بيانات يقبل `Idempotency-Key`.
- `[ARCH-039]` الـ workspace في المسار: `/api/v1/workspaces/:workspaceId/...` ماعدا auth والـ profile والـ public links.
- `[ARCH-040]` أكواد: 400 validation، 401، 403 (ليه view ومحتاج أعلى)، 404 (ملوش وصول)، 409 تعارض، 429 حدود.
- `[ARCH-041]` كل env var متعرف في schema واحدة في `common/config`، والتطبيق ميقومش لو ناقص، ومتوثق في `.env.example`.

## 5. Realtime

- `[ARCH-016]` تعديل البيانات عن طريق REST. الـ sockets للبث والـ presence. الاستثناء الوحيد المحتوى التعاوني (Yjs) في `/collab`.
- `[ARCH-017]` فحص الصلاحية عند الاشتراك في room، ولما الصلاحية تتسحب يتشال المستخدم فورًا.
- `[ARCH-018]` كل event: `{ type, entityId, version, actorId, data }`. العميل يتجاهل الـ version الأقدم، وبعد reconnect يعمل refetch.
- `[ARCH-019]` التعديل التعاوني عن طريق `/collab` جوه `realtime`، بنفس فحص الصلاحية (view = قراءة بس). يتحفظ snapshot في PostgreSQL، ويتحدث `*_text` وينشر event للبحث.

## 6. Frontend

### 6.1 تركيب الـ Feature `[ARCH-020]`

```
features/tasks/
├── index.ts          # الـ public API الوحيد
├── components/       # UI بس
├── hooks/            # الـ logic كله
├── services/         # API calls + query keys
├── stores/           # Zustand: UI state بس
├── schemas/          # Zod
└── lib/              # pure functions
```

- `[ARCH-021]` الـ component بيعرض بس. أي logic أو fetching في custom hook.
- `[ARCH-022]` بيانات السيرفر في TanStack Query بس، وممنوع تتنسخ في Zustand.
- `[ARCH-023]` فتح وقفل المودالز في Zustand store، والزرار والمودال components منفصلة.
- `[ARCH-024]` الفلاتر والـ sort والتاسك المفتوح في الـ URL.
- `[ARCH-025]` تركيب features من نفس المستوى أو أعلى بيحصل في `routes/` عن طريق slots. مثال: صفحة التاسك تاخد `comments` كـ slot، و`tasks` ميستوردوش.
- `[ARCH-026]` الـ optimistic update ليه rollback، وأحداث الـ realtime تحدّث نفس الـ query cache من مكان واحد في `app/`.
- `[ARCH-027]` إظهار وإخفاء العناصر حسب الصلاحيات اللي راجعة من الـ API. ده للعرض بس، مش حماية.
- `[ARCH-028]` مفيش نصوص hardcoded، وممنوع `left/right` في الـ CSS (استخدم `start/end`).
- `[ARCH-029]` كل route يتعمله lazy load وليه error boundary.

## 7. التسمية `[ARCH-030]`

| العنصر | القاعدة | مثال |
|---|---|---|
| فولدرات وملفات | kebab-case | `task-card.tsx` |
| Components / Classes | PascalCase | `TaskCard` |
| Hooks | `use-*.ts` | `use-create-task.ts` |
| Stores | `*.store.ts` | `task-modal.store.ts` |
| Use cases | فعل-اسم | `move-task.ts` |
| Events | `entity.past-verb` | `task.moved` |
| جداول وأعمدة | snake_case | `task_lists` |
| Endpoints | جمع kebab-case | `/api/v1/custom-fields` |
| Permissions | `resource:action` | `task:delete` |
| Env vars | UPPER_SNAKE | `DATABASE_URL` |

## 8. أحط الحاجة فين؟

| الحاجة | المكان |
|---|---|
| قاعدة business | `backend/src/modules/x/domain` |
| عملية بين modules | `backend/src/workflows` |
| Endpoint | `modules/x/http` |
| Job مجدولة | `modules/x/jobs` |
| مكون UI عام | `frontend/src/shared/components` |
| مكون خاص بفيتشر | `features/x/components` |
| صفحة | `frontend/src/routes` |

`[ARCH-031]` الكود ميتنقلش لـ `shared` أو `common` إلا لما يستخدمه اتنين على الأقل، ومن غير business rules.

## 9. الاختبارات `[ARCH-032]`

| النوع | المكان | يغطي |
|---|---|---|
| Unit | جنب الـ module أو الـ feature | domain وhooks وlib |
| Integration | `backend/test` | use cases بداتابيز حقيقية |
| Permissions | `backend/test/permissions` | كل endpoint × كل دور + عزل الـ tenants |
| E2E | `frontend/e2e` | المسارات الأساسية بالعربي والإنجليزي |

## 10. فرض القواعد `[ARCH-033]`

- `dependency-cruiser` في المشروعين لمستويات الاستيراد والـ `index.ts` والدوائر.
- TypeScript strict وESLint.
- CI يمنع الـ merge لو فيه مخالفة أو عقد API قديم أو اختبار فاشل.

## 11. Decision Log

| القواعد | الموضوع | مرتبطة بـ (TECHNICAL #) | الحالة |
|---|---|---|---|
| 001–002 | هيكل المشروع والعقد | 2, 8 | Approved |
| 003–005 | طبقات الـ modules | 3 | Approved |
| 006–008 | تركيب الـ backend module | 4, 6 | Approved |
| 009–015 | قواعد السيرفر | 26, 35, 48 | Approved |
| 016–019 | Realtime | 39, 40 | Approved |
| 034 | حدود الباقة | 50 | Approved |
| 035–041 | عقد الـ API والإعدادات | 8, 37 | Approved |
| 020–029 | Frontend | 12–16, 25 | Approved |
| 030–033 | التسمية والاختبارات والفرض | 61–64, 74 | Approved |

**قرارات معلقة:** مزود الدفع (تأكيد التوفر قبل R2)، وأداة الـ prerender، ومكون الـ Gantt (بعد الـ spike).
