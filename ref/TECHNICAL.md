# TECHNICAL.md — القرارات التقنية لـ TaskHub

## 0. تعليمات للأيجنت

- كل قرار هنا **Stated** ومعتمد. كل صف = TDR مستقل. متسألش عنه تاني.
- لكل TDR اكتب البدائل والعيوب بأمانة.
- استخدم أحدث إصدار stable وقت البداية وثبّته في الـ lockfile. تأكد من الـ docs الحالية والترخيص قبل إضافة أي مكتبة.
- لو قرار طلع مش مناسب، اعرضه على المستخدم واعمل TDR جديد.
- قواعد المنتج في `BUSINESS.md`.

## 1. الأساس

| # | القرار | الاختيار | السبب |
|---|---|---|---|
| 1 | اللغة | TypeScript strict، وNode.js أحدث LTS، و`npm` في المشروعين | lockfile لكل فولدر |
| 2 | هيكل المشروع | فولدرين مستقلين: `frontend/` و`backend/`، من غير monorepo أو Turborepo | بساطة، وكل جزء ليه dependencies وbuild وdeploy لوحده |
| 3 | المعمارية | Modular Monolith في `backend/`، بـ entry points منفصلة للـ api والـ realtime والـ worker | codebase واحدة وتشغيل مستقل |
| 4 | Backend | NestJS | module لكل Epic |
| 5 | Database | PostgreSQL | علاقات وtransactions وrecursive queries وJSONB |
| 6 | ORM | Prisma، مع SQL خام للاستعلامات المعقدة | |
| 7 | Cache/Queue | Redis + BullMQ، بـ `noeviction` وAOF persistence | الـ jobs متضيعش |
| 8 | API | REST `/api/v1` + OpenAPI. الباك يصدّر `openapi.json` والفرونت يولّد منه الـ types | العقد بين الفولدرين |
| 9 | Validation | DTOs بـ Zod في الباك، وschemas للفورمز في الفرونت | من غير كود مشترك |

شجرة المشروع وقواعد العقد بين الفولدرين في `ARCHITECTURE.md` (المصدر الوحيد ليها). الـ `compose.yaml` و`compose.prod.yaml` و`deploy/` في الـ root.

```mermaid
flowchart LR
    W["React Web"] --> API["NestJS API"]
    W <--> RT["Realtime<br/>Socket.IO + Hocuspocus"]
    API --> PG[("PostgreSQL")]
    API --> R[("Redis")]
    API --> S3[("Object Storage")]
    PG --> OB["Outbox"]
    OB --> WK["Workers"]
    WK --> N["Notifications / Email"]
    WK --> A["Automations / Webhooks"]
    WK --> M[("Meilisearch")]
    WK --> RT
    RT <--> R
```

## 2. Frontend

| # | القرار | الاختيار |
|---|---|---|
| 10 | التطبيق | React + Vite (SPA) |
| 11 | الصفحات العامة | جوه `frontend/` نفسه، بـ prerender لصفحات التسويق وقت الـ build (اعمل spike للأداة) |
| 12 | Routing | TanStack Router |
| 13 | Server state | TanStack Query مع optimistic updates |
| 14 | Client state | Zustand (ومنه حالة المودالز) |
| 15 | UI | shadcn/ui + Tailwind، بـ logical properties للـ RTL |
| 16 | Forms | React Hook Form + Zod |
| 17 | Tables/Lists | TanStack Table + TanStack Virtual |
| 18 | Drag and drop | dnd-kit |
| 19 | المحرر | Tiptap |
| 20 | Whiteboard | Excalidraw |
| 21 | Mind map | React Flow |
| 22 | Gantt/Timeline | مكون داخلي SVG مع virtualization (اعمل spike الأول) |
| 23 | Charts | Recharts |
| 24 | i18n | i18next (ar/en) |
| 25 | هيكل الكود | Feature-based، والـ logic في hooks منفصلة عن الـ UI |

## 3. البيانات

| # | القرار | التفاصيل |
|---|---|---|
| 26 | Multi-tenancy | قاعدة واحدة، `workspace_id` + PostgreSQL RLS. كل query على بيانات tenant (قراءة أو كتابة) جوه transaction بـ helper واحد `withTenant()` |
| 27 | IDs | UUIDv7، ومعرّف قابل للقراءة لكل Workspace |
| 28 | الهيكل | جدول `locations` (space/folder/list) بـ parent وpath |
| 29 | Subtasks | `parent_id` + `root_id` + `depth` |
| 30 | Multi-list | `home_list_id` + جدول `task_lists` |
| 31 | Custom fields | `field_definitions` + `field_values` بأعمدة typed (text, number, date, json) وindexes |
| 32 | الترتيب | Fractional indexing |
| 33 | الحذف | `deleted_at` / `archived_at` + job تنضيف بعد 30 يوم |
| 34 | التاريخ | `activity_events` append-only، مقسّم بالشهر |
| 35 | الأحداث | Transactional Outbox، والـ consumers idempotent |
| 36 | التواريخ | UTC، مع flag للتاريخ اللي من غير وقت، وtimezone للمستخدم |
| 37 | Pagination | Cursor-based |
| 38 | Migrations | Prisma Migrate بأسلوب expand/contract من غير downtime |

## 4. Realtime والبحث والملفات

| # | القرار | التفاصيل |
|---|---|---|
| 39 | Realtime events | Socket.IO + Redis adapter، rooms لكل location، مع فحص صلاحية وإعادة sync بعد الانقطاع |
| 40 | التعديل التعاوني | Yjs + Hocuspocus للـ Docs والوصف والـ Whiteboards |
| 41 | البحث | Meilisearch. كل document فيه workspaceId ومسار الـ location وعلامة الخصوصية، والسيرفر يفلتر ثم يتأكد من الصلاحية على النتائج قبل ما يرجعها |
| 42 | الملفات | S3-compatible API، presigned URLs. local: emulator في الـ compose. production: Cloudflare R2 (مش على ديسك السيرفر). فحص ClamAV |
| 43 | الإيميل | SMTP interface + React Email. local: Mailpit. production: مزود transactional خارجي. الوارد عبر webhook |
| 44 | Calls/Recording | LiveKit + MediaRecorder. في R4: LiveKit Cloud أو سيرفر منفصل |
| 45 | PDF export | Playwright في الـ worker |

## 5. الأمان

| # | القرار | التفاصيل |
|---|---|---|
| 46 | <a id="auth-46"></a>Auth (Superseded by [TDR-001](../docs/tdrs/TDR-001-passport.md)) | Better Auth، sessions على السيرفر، cookies بـ httpOnly وSecure وSameSite |
| 76 | Authentication | [NestJS with Passport](../docs/tdrs/TDR-001-passport.md). See the [R1 authentication decisions](../docs/tdrs/README.md) for session and verification requirements. |
| 47 | Enterprise SSO | SAML/OIDC وSCIM (R5) |
| 48 | Authorization | موديول `permissions` في الباك هو المصدر الوحيد، ويتطبق في API وrealtime وsearch وworkers وAI. الفرونت ياخد الصلاحيات الفعلية من الـ API للعرض بس |
| 49 | API العام | Hashed tokens وOAuth 2.1 بـ scopes |
| 50 | Rate limiting | Redis، حسب IP والمستخدم والـ Workspace |
| 51 | حماية | CSRF، CSP، sanitize للـ rich text، حماية SSRF في webhooks وembeds، OWASP ASVS L2 |
| 52 | Secrets | ملف env على السيرفر بصلاحيات مقيدة + GitHub Actions secrets، وممنوع في الـ repo |
| 53 | التشفير | TLS، تشفير توكنات التكاملات على مستوى التطبيق، وتشفير الـ backups |
| 54 | Webhooks | توقيع HMAC وretries وidempotency key |

## 6. Automations وAI والدفع

| # | القرار | التفاصيل |
|---|---|---|
| 55 | Automation engine | قواعد JSON متحقق منها بـ Zod، تتنفذ في BullMQ، مع depth limit وrun log |
| 56 | المجدول | BullMQ job schedulers للـ recurring والتذكيرات |
| 57 | AI provider | interface يدعم أكتر من مزود، مع credit ledger |
| 58 | AI retrieval | pgvector، مع فلترة صلاحيات قبل الـ context |
| 59 | MCP | server فوق نفس الـ services والصلاحيات |
| 60 | Billing | interface لمزود الدفع، والمقترح Paddle (Merchant of Record). تأكد إنه متاح لبلدك وكيانك قبل R2 |

## 7. الجودة والتشغيل

| # | القرار | التفاصيل |
|---|---|---|
| 61 | Unit | Vitest |
| 62 | Integration | Testcontainers (Postgres/Redis حقيقيين) |
| 63 | E2E | Playwright بالعربي والإنجليزي |
| 64 | أمان الصلاحيات | test matrix لكل دور وكل endpoint، واختبار عزل الـ tenants |
| 65 | Load | k6 قبل كل إصدار |
| 66 | CI/CD | GitHub Actions: pipeline لكل فولدر: lint, typecheck, test, build, scan. عند الرفع: push للـ images على GHCR وdeploy بـ SSH |
| 67 | البيئات | دلوقتي: local بس. قبل الإطلاق: staging وproduction بنفس `compose.prod.yaml` |
| 68 | Hosting | Hostinger VPS (KVM) بـ Docker Compose. Caddy كـ reverse proxy وTLS ويقدّم ملفات الفرونت. Postgres وRedis وMeilisearch containers بـ volumes ومن غير ports مكشوفة. Cloudflare قدام السيرفر. ابدأ بـ KVM 4 (4 vCPU / 16GB) وأكده بالـ load test |
| 69 | إعداد السيرفر | سكريبتات قابلة للإعادة في `deploy/`: firewall، SSH keys بس، تحديثات أمنية، limits للـ containers |
| 70 | Observability | pino + OpenTelemetry + Sentry + health checks + مراقبة uptime من برا السيرفر + تنبيه للديسك والرام + log rotation |
| 71 | Feature flags | جدول داخلي لكل Workspace |
| 72 | Analytics | PostHog من غير محتوى المستخدمين |
| 73 | Backups | pgBackRest: WAL مستمر + full يومي على تخزين خارجي، ومعاه backup للملفات. backups هوستنجر إضافة بس مش البديل. RPO 5 دقايق، RTO 4 ساعات، اختبار restore شهري |
| 74 | Code quality | ESLint + Prettier، حدود الموديولات متفروضة، Conventional Commits |
| 75 | Accessibility | WCAG 2.1 AA |

## 8. أرقام الأداء المستهدفة

| المقياس | الهدف |
|---|---|
| API p95 قراءة / كتابة | < 300ms / < 500ms |
| وصول التحديث اللحظي p95 | < 1s |
| فتح List فيها 1,000 تاسك | < 2s |
| البحث p95 | < 500ms |
| Uptime شهري | 99.5% (سيرفر واحد) |
| سعة البداية | تتحدد بالـ load test على الـ VPS. هدف التصميم للتوسع: 10,000 Workspace و5,000 متصل و10 مليون تاسك |

## 9. أساس إلزامي قبل أول Feature

1. فولدرين `frontend/` و`backend/`، وCI لكل واحد، و`compose.yaml` في الـ root، وDockerfile جوه كل فولدر.
2. `compose.prod.yaml` و`deploy/` شغالين ومتختبرين محليًا.
3. Auth وtenant isolation وpackage الصلاحيات واختباراته.
4. Outbox وqueue وrealtime gateway.
5. i18n وRTL وdesign tokens.
6. Logging وerror tracking وbackups.

## 10. Production Ready من أول يوم (إلزامي)

القسم ده ينطبق على كل إصدار، بما فيه R1 والـ Beta. ممنوع MVP مؤقت أو "هنظبطه بعدين".

**قبل أول Feature:** كل بنود القسم 9 شغالة على نسخة production-like محلية، ومعاها security headers وrate limiting وalerts واختبار restore وrollback.

**أي Task متتقفلش إلا لو:**
- [ ] الـ acceptance criteria متحققة، ومفيش mock data أو TODO أو كود مؤقت.
- [ ] الـ validation والصلاحيات متطبقين في السيرفر، وعزل الـ tenants متختبر.
- [ ] الأخطاء متعالجة، وفيه logging ومفيش بيانات حساسة في الـ logs.
- [ ] الاختبارات (unit وintegration، وe2e للمسارات الأساسية) ناجحة في الـ CI.
- [ ] الاستعلامات ليها indexes وpagination، ومفيش N+1.
- [ ] الـ migrations آمنة ومتوافقة مع النسخة السابقة.
- [ ] الواجهة فيها loading وempty وerror، وعربي وإنجليزي، وresponsive، وaccessible.
- [ ] الإعدادات من environment variables ومتوثقة في `.env.example`.
- [ ] اشتغلت بـ `compose.prod.yaml` محليًا واتأكدت هناك (وعلى staging بعد ما يتعمل).

**أي إصدار ميطلعش إلا لو:** load test محقق أرقام القسم 8، وsecurity scan من غير ثغرات high أو critical، وrunbook وخطة rollback جاهزين.

## 11. قواعد الجاهزية لـ Hostinger

- كل الإعدادات من environment variables: الدومين، روابط الداتابيز، التخزين، الإيميل.
- ممنوع أي خدمة خاصة بـ cloud معين في الكود؛ كله خلف interfaces.
- كل service ليها health check وrestart policy وحدود رام وCPU.
- الـ migrations خطوة منفصلة قبل تشغيل النسخة الجديدة، وكل deploy ليه rollback لـ image tag سابق.
- الـ containers stateless، والبيانات في volumes أو تخزين خارجي.
- **محدوديات مقبولة:** سيرفر واحد يعني مفيش high availability ولا autoscaling، وإدارة السيرفر مسؤوليتنا.
- **التوسع:** VPS أكبر، وبعدين فصل الداتابيز على سيرفر لوحدها، وبعدين أكتر من سيرفر للـ api والـ worker.
