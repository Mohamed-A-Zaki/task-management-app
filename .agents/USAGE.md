# دليل الاستخدام: SDD Kit 4.0

## 1) الفكرة

- المشروع بيتقسم **Epics ← Features ← Tasks**، وكل feature بتمشي لوحدها.
- الترتيب ثابت:
  `PRDs → TDRs → Design System → Product Design → Database → Architecture → Tasks → Implementation`
- المواصفات كلها في `docs/`، والكود في روت المشروع.
- الـ **skill** طريقة شغل بتتنفذ في محادثتك وتقدر تسألك. الـ **agent** نسخة تانية بذاكرة فاضية، بتشتغل وترجّع تقرير ومابتسألكش.

## 2) التركيب

```bash
bash ~/tools/sdd-kit/install.sh /path/to/project                 # Claude Code
bash ~/tools/sdd-kit/install.sh /path/to/project --agent codex   # Codex
bash ~/tools/sdd-kit/install.sh /path/to/project --agent both    # الاتنين
```

| المكان | Skills | Agents | أوامر `/sdd:` |
|---|---|---|---|
| Claude Code | ✅ | ✅ `.claude/agents/` | ✅ |
| Codex | ✅ | ✅ `.codex/agents/` | ❌ |
| claude.ai (ارفع `dist/*.skill`) | ✅ | ❌ | ❌ |

محتاج Python 3، و`gh auth login` لأوامر GitHub. اعمل restart للـ agent بعد التركيب.
مع `--skills-dir` الـ agents مابتتركبش.

## 3) Skill ولا Agent؟

| الشغل | بالـ skill | بالـ agent | الأنسب |
|---|---|---|---|
| PRD / TDR / Design / Database / Architecture / Tasks | ✅ | ❌ محتاج يسألك | Skill |
| تنفيذ task | ✅ `task-implementer` | ❌ مفيش في الكت | Skill |
| مراجعة كود | ✅ `sdd-code-review` | ✅ `sdd-reviewer` | Agent للـ High ونهاية الـ feature |
| اختبار (QA) | ✅ جزء من `task-implementer` | ✅ `sdd-qa` | Agent للـ High ونهاية الـ feature |

الـ agent بيدي رأي مستقل، بس بيقرا من الأول فبيصرف توكنز زيادة.

**تقول إيه:**

| المطلوب | بالـ skill | بالـ agent |
|---|---|---|
| مراجعة | `review TASK-004` | `use the sdd-reviewer agent on TASK-004` |
| اختبار | `verify TASK-004 against its acceptance criteria` | `use the sdd-qa agent on TASK-004` |
| feature كاملة | `review FEAT-001` | `run sdd-qa and sdd-reviewer on FEAT-001` |

اكتب اسم الـ agent صراحةً، خصوصًا في Codex.

## 4) رحلة المشروع خطوة بخطوة (مثال: المكتبة)

| # | تقول | بيحصل إيه | إنت بتعمل إيه |
|---|---|---|---|
| 0 | `start spec-driven development` وتشرح البزنس | خريطة الـ epics والـ features | تعتمد وتختار أول feature |
| 1 | `continue` | PRDs للـ feature | تجاوب أسئلة الاختيارات |
| 2 | `continue` | TDRs، ومنها أدوات التستنج، وبعدها `docs/QUALITY.md` | تختار التكنولوجي |
| 3 | `continue` | Design System | تدي الألوان والستايل |
| 4 | `continue` | flow map وشاشات HTML | تعرضها على العميل (قسم 5) |
| 5 | `continue` | `DATABASE.md` | تعتمد |
| 6 | `continue` | `ARCHITECTURE.md` | تعتمد |
| 7 | `continue` | tasks الـ feature، وكل واحدة بـ `Risk` | تعتمد القايمة |
| 8 | `implement TASK-001` | كود + tests + سجل تنفيذ | **session جديدة لكل task** |

بعد كل خطوة بيقف ويسألك. `status` يعرض إنت فين، و`stop and save` يحفظ.

## 5) موافقة العميل على الديزاين

1. قول `design the screens for FEAT-001` (أول مرة بيعمل flow map للمنتج كله وشاشتين أو تلاتة).
2. افتح `docs/design/prototype/index.html`. للمشاركة ارفع فولدر `prototype` على أي static host (زي Netlify).
3. انقل الملاحظات برقم الشاشة: `SCR-002: الزرار يبقى فوق`.
4. تعديل شكل بيتعمل في الـ prototype. تغيير قاعدة شغل بيرجع للـ PRD الأول.
5. لما العميل يوافق: `the client approved SCR-001 to SCR-004`.
6. أي تعديل بعدها: `change: ...`، فيتعمل رقم شاشة جديد ويتحدد الـ tasks المتأثرة.

من غير موافقة، الـ feature مابتدخلش الـ planning.

## 6) التنفيذ والتستنج

| Risk | أمثلة | بيتشغل إيه |
|---|---|---|
| Low | نصوص، style | lint + typecheck |
| Medium | component، form، CRUD | + tests المتأثرة |
| High | auth، فلوس، صلاحيات، migration، كود مشترك | + e2e + security + `sdd-qa` + `sdd-reviewer` |

- الأوامر الفعلية في `docs/QUALITY.md` ومن مشروعك إنت. اللي مش موجود يتكتب `None`.
- نهاية الـ feature: tests الـ feature + e2e + الـ agents.
- قبل الـ release: `run the release checks`.

مثال task عالية الخطورة:
```
implement TASK-006
```
ينفذ، يشغّل الـ checks، وبعدها ينادي الـ agents ويصلّح الملاحظات اللي جوه نطاق الـ task.

## 7) Bugs وتعديلات

- `bug: الاستعارة بتسمح بـ 4 كتب` ← Fix task فيها regression test.
- `change: الغرامة 10 بدل 5` ← قرار جديد وتحديث المتأثر.
- `add: تقارير شهرية` ← feature أو PRDs جديدة.
- `refactor: ...` ← Refactor task.
- `audit` ← فحص التعارضات.

## 8) أوامر GitHub (Claude Code)

| الأمر | وقته |
|---|---|
| `/sdd:tracker setup` | مرة واحدة |
| `/sdd:tracker sync` | بعد الـ planning وبعد كل task |
| `/sdd:tracker status` | تعرف الفرق من غير تغيير |
| `/sdd:tracker intake` | تستقبل issues اتفتحت من برّه |
| `/sdd:parallel [FEAT-001]` | تقرير باللي ينفع يتعمل مع بعض، ومابيبدأش حاجة |
| `/sdd:pr plan` ثم `/sdd:pr` | branch وcommit وPR وmerge ومسح الـ branch |

## 9) الـ checker

```bash
C=.claude/skills/spec-driven-development/scripts/sdd_check.py   # Codex: .agents/skills/...
python3 $C status
python3 $C check              # المطلوب 0 errors
python3 $C context TASK-004   # المطلوب للـ task بس
python3 $C tests TASK-004     # الأوامر حسب الـ Risk
python3 $C tests release
```

## 10) توفير التوكنز

- session جديدة لكل task.
- `implement TASK-004` مباشرة، من غير `status` طويل قبلها.
- ماتناديش agents لـ task عادية.
- الملاحظات على الديزاين برقم الشاشة.

## 11) الترقية من 3.x

1. `install.sh <project> --force`
2. انقل تعديلاتك وحدّث `AGENTS.md` من `templates/AGENTS.md` (استبدل `{{SKILLS_DIR}}` بمسار الـ skills).
3. الـ tasks القديمة من غير `Risk` بتتحسب Medium.
4. مشروع من غير UI: اكتب `No user interface` في `docs/design/README.md`.
