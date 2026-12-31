# BUSINESS.md — مواصفات المنتج

الاسم المؤقت: **TaskHub** (غيّره براحتك). منصة SaaS لإدارة الشغل بفيتشرز مكافئة لـ ClickUp، بهوية وتصميم ونصوص خاصة بيها.

## 0. تعليمات للأيجنت

1. كل قاعدة هنا **Stated** ومعتمدة. متسألش عنها تاني.
2. لو لقيت نقص أو تعارض، اسأل باختيارات. ممنوع تفترض.
3. السلوك هنا. التقنية في `TECHNICAL.md`، والهيكل في `ARCHITECTURE.md`، والبيانات في `DATABASE.md`، والشكل في `DESIGN-SYSTEM.md`. ترتيب القراءة وحل التعارض في `README.md`.
4. اشتغل **إصدار إصدار** (القسم 16): طلّع PRDs وTasks للإصدار الحالي، نفّذه واختبره، وبعدين اللي بعده.
5. الترتيب: PRDs ثم TDRs، وبعدهم **مراجعة** الأركتكتشر والداتابيز والديزاين سيستم الموجودين (متعملهمش من الأول)، ثم Tasks ثم التنفيذ.
6. قسّم الشغل: Epic (موديول) ← Feature ← Task. معرّفات الـ Epics والـ Features في القسم 16.

## 1. الرؤية والعملاء

- **المشكلة:** الشغل متفرق بين أدوات تاسكات ومستندات وشات وتقارير.
- **الحل:** Workspace واحد كل حاجة فيه مترابطة.
- **العملاء:** فرق برمجة وتسويق ووكالات وموارد بشرية وأفراد.
- **اللغات:** عربي (RTL) وإنجليزي (LTR)، واللغة اختيار لكل مستخدم.
- **خارج النطاق:** White labeling، HIPAA، Data residency متعدد المناطق، توليد الفيديو، تطبيقات Desktop وMobile native (الويب responsive + PWA).

## 2. المستخدمين والأدوار

الحساب (User) واحد بالإيميل، وممكن يبقى في أكتر من Workspace بدور مختلف.

| الدور | الوصف |
|---|---|
| Owner | واحد بالظبط لكل Workspace. يملك الفوترة والحذف ونقل الملكية |
| Admin | كل الإعدادات ما عدا حذف الـ Workspace ونقل الملكية |
| Member | يشوف العناصر العامة، وينشئ Spaces وتاسكات |
| Limited Member | يشوف اللي اتشارك معاه بس، وميقدرش ينشئ Spaces |
| Guest | من برا الشركة، يشوف Folder أو List أو Task أو Doc اتشارك معاه، وميشوفش دليل الأعضاء |

**مستويات الصلاحية على العنصر:** `view` < `comment` < `edit` < `full`.
- `view`: قراءة.
- `comment`: قراءة وتعليق.
- `edit`: إنشاء وتعديل التاسكات.
- `full`: إعدادات العنصر ومشاركته وحذفه.

**قواعد الوراثة:**
- العنصر العام بيورث صلاحية الأب. الـ Member الافتراضي عليه `full`.
- العنصر الخاص (Private) محدش يشوفه غير اللي اتشارك معاه. مشاركة مباشرة على الابن بتديه وصول للابن بس.
- الصلاحية الأقرب للعنصر بتكسب الموروثة.
- Admin وOwner ميشوفوش العنصر الخاص إلا لو اتشارك معاهم. في Enterprise فيه إعداد يسمح لهم بالإدارة، ويتسجل في الـ Audit Log.
- أي عنصر المستخدم ملوش وصول ليه يرجع كأنه مش موجود.

**Teams:** مجموعات مستخدمين تتعمل لها Mention وAssign.
**Custom Roles:** في Enterprise، تتبني من قائمة permissions فوق دور Member أو Limited.

### 2.1 صلاحيات مستوى الـ Workspace

| الفعل | Owner | Admin | Member | Limited | Guest |
|---|---|---|---|---|---|
| حذف الـ Workspace ونقل الملكية | ✅ | ❌ | ❌ | ❌ | ❌ |
| الفوترة والأمان وClickApps | ✅ | ✅ | ❌ | ❌ | ❌ |
| دعوة وإزالة الأعضاء، وTeams | ✅ | ✅ | ❌ | ❌ | ❌ |
| دعوة Guest على عنصر عنده عليه `full` | ✅ | ✅ | ✅ | ❌ | ❌ |
| إنشاء Space | ✅ | ✅ | ✅ | ❌ | ❌ |
| رابط عام على عنصر عنده عليه `full` | ✅ | ✅ | ✅ | ❌ | ❌ |
| إنشاء Dashboard وGoal وقناة | ✅ | ✅ | ✅ | ❌ | ❌ |
| تصدير الـ Workspace، Audit Log | ✅ | ✅ | ❌ | ❌ | ❌ |

غير كده، أي فعل على عنصر بيتحدد بمستوى الصلاحية عليه. الـ Limited Member والـ Guest بياخدوا المستوى المحدد وقت المشاركة.

## 3. الحساب والـ Workspace

- تسجيل بإيميل وباسورد (10 حروف على الأقل) أو Google. التفعيل بالإيميل إجباري.
- 2FA بتطبيق Authenticator مع 10 recovery codes.
- Onboarding: اسم الـ Workspace، دعوة أعضاء (اختياري)، أول Space من قالب.
- الدعوة بالإيميل أو رابط، وصلاحيتها 7 أيام، وتتلغي أو تتبعت تاني.
- إزالة عضو: يتشال الـ assignment بتاعه، ومحتواه يفضل باسمه.
- الـ Owner ميقدرش يسيب الـ Workspace قبل ما ينقل الملكية.
- حذف الـ Workspace: كتابة الاسم للتأكيد، استرجاع خلال 30 يوم، وبعدها حذف نهائي.
- حذف الحساب: اسم المستخدم يتحول لـ "مستخدم محذوف".

## 4. الهيكل

`Workspace → Space → Folder (اختياري) → Subfolder (اختياري) → List → Task → Subtask`

- التاسك لازم يبقى في List.
- الـ List تتعمل جوه Space أو Folder أو Subfolder.
- مفيش Subfolder جوه Subfolder.
- Subtasks لحد 7 مستويات، و1,000 subtask كحد أقصى للتاسك الأساسي.
- كل Space وFolder وList: اسم، لون، أيقونة، وصف، عام أو خاص، Statuses، Views افتراضية.
- العمليات: إنشاء، إعادة تسمية، ترتيب بالسحب، نقل، نسخ، أرشفة، حذف، Favorite.
- **ClickApps:** تفعيل/تعطيل لكل Space: Sprints، Time Tracking، Time Estimates، Priorities، Tags، Dependencies، Multiple Lists، Sprint Points، Strict Dependencies.

## 5. التاسكات

**الحقول:** عنوان (إجباري، لحد 500 حرف)، وصف rich text، Status، Priority (Urgent/High/Normal/Low/بدون)، Assignees (أكتر من واحد)، Watchers، Start وDue date (بوقت اختياري)، Tags (لكل Space)، Type (Task/Milestone/أنواع مخصصة)، Time estimate، Sprint points، مرفقات، Checklists، Subtasks، تعليقات، Activity log، معرّف قابل للقراءة (`ABC-123`).

**Statuses:**
- أربع مجموعات: Not started، Active، Done، Closed. لازم Not started واحدة وClosed واحدة على الأقل.
- الـ List بتورث من الأب أو تخصص.
- عند النقل لـ List بحالات مختلفة، المستخدم يعمل mapping.
- حذف Status فيه تاسكات يتطلب اختيار بديل.

**قواعد:**
- Due date لازم يكون بعد أو يساوي Start date.
- التاسك **متأخر** لما الـ due يعدّي وحالته مش Done أو Closed. بدون وقت، المهلة لنهاية اليوم بتوقيت المستخدم.
- **Dependencies:** `waiting on` و`blocking`. الدوائر ممنوعة. قفل تاسك مستني غيره يطلع تحذير، ويتمنع بس لو ClickApp الـ strict مفعّل.
- **Relationships:** ربط حر بين تاسكات وDocs.
- **Recurring:** يومي/أسبوعي/شهري/سنوي/مخصص. يتفعّل عند الإقفال أو حسب الجدول (اختيار المستخدم). بينشئ تاسك جديد وينسخ الـ assignees والـ checklists (غير معلّمة) والـ subtasks. مفيش تكرار مرتين لنفس الموعد.
- **Multiple Lists:** للتاسك List أساسية واحدة تحدد الصلاحيات والـ Statuses، ويظهر في Lists إضافية.
- **الحذف:** يروح Trash لمدة 30 يوم مع الـ subtasks، والاسترجاع يرجعه لمكانه. **الأرشفة:** يختفي من الـ Views ويفضل في البحث.
- **التعديل المتزامن:** كل حقل لوحده، وآخر كتابة تكسب، والتغيير يظهر للباقيين لحظيًا. الوصف تعديل تعاوني.
- **Bulk actions** لحد 500 تاسك، مع ملخص للنجاح والفشل.

**قواعد الوصول والعلاقات:**
- الـ subtask في نفس List الأب وبياخد صلاحياته، ونقل الأب ينقل الشجرة كلها.
- في الـ Multiple Lists الصلاحية من الـ List الأساسية بس، واللي ملوش وصول ليها ميشوفش التاسك في أي List تانية.
- Assign أو Mention لشخص ملوش وصول: يظهر طلب مشاركة، ومفيش assign قبل المشاركة.
- Dependency أو Relationship لتاسك مخفي تظهر "عنصر غير متاح" من غير أي تفاصيل.

## 6. Custom Fields

- الأنواع: Text، Long text، Number، Money، Checkbox، Date، Dropdown، Labels، People، Email، Phone، URL، Rating، Progress (يدوي/تلقائي)، Files، Relationship، Rollup، Formula، Location.
- تتعرف على Workspace أو Space أو Folder أو List، وتتورث لتحت.
- Required (من Business). ميتقفلش تاسك وفيه حقل required فاضي.
- تغيير النوع مسموح بين الأنواع المتوافقة بس. حذف الحقل بتأكيد ويتحفظ 30 يوم.
- Formula: عمليات حسابية، دوال تاريخ ونص، شرط IF. ممنوع المرجع الدائري.

## 7. Views

List، Board، Calendar، Table، Gantt، Timeline، Workload، Team، Activity، Mind Map، Map، Form، Doc، Whiteboard، Embed.

- كل View على Space أو Folder أو List، وفيه "Everything" على مستوى الـ Workspace.
- Filter (AND/OR ومجموعتين متداخلتين)، Sort متعدد، Group by، إظهار/إخفاء أعمدة، Search، Me mode.
- View ممكن يبقى: شخصي (Private)، مشترك، محمي (Protected)، افتراضي.
- Board: السحب بين الأعمدة بيغير قيمة الـ group، وفيه WIP limit.
- Gantt: سحب وتغيير المدة ورسم dependencies وCritical Path وSlack. تحريك تاسك يعرض تحريك التابعين.
- Calendar: يوم/أسبوع/شهر وسحب، ومزامنة Google Calendar.
- Workload: السعة لكل شخص بالساعات أو النقاط أو عدد التاسكات.
- Table: تعديل داخلي وحسابات أعمدة وتصدير CSV.
- لازم يشتغل بسلاسة مع 10,000 تاسك.

## 8. التعاون

- **Comments:** rich text، mentions، reactions، مرفقات، ردود، تحويل لمهمة مسندة (Resolve)، جدولة الإرسال. التعديل والحذف لصاحبها، والحذف للـ full.
- **Proofing:** تعليقات على نقطة في صورة أو PDF.
- **Chat:** قنوات (عامة/خاصة/مربوطة بـ Space أو List)، DMs وGroup DMs، threads، mentions، reactions، unread، تثبيت، بحث، تحويل رسالة لتاسك، **Posts**.
- **SyncUps:** مكالمة صوت وفيديو ومشاركة شاشة، لحد 50 مشارك. **Screen recording** يتحفظ كمرفق.
- **Docs/Wikis:** صفحات متداخلة، محرر blocks، slash commands، تعديل تعاوني بمؤشرات، تعليقات على النص، تاريخ نسخ 90 يوم، قوالب، tags، حماية، مشاركة برابط عام، تصدير PDF وMarkdown، Wiki معتمد.
- **Whiteboards:** رسم وأشكال وsticky notes وconnectors، تعاون لحظي، تحويل عنصر لتاسك.
- **Forms:** حقول مربوطة بالتاسك والـ Custom Fields، منطق شرطي، branding، رابط عام أو embed، مع CAPTCHA وrate limit. كل إرسال = تاسك.
- **Clips/مرفقات:** حد الملف 100MB (Free) و1GB (مدفوع). فحص فيروسات قبل التحميل.

## 9. الإشعارات والإنتاجية

- أحداث: assignment، mention، تعليق، تغيير status أو due، dependency اتحلت، تذكير، دعوة.
- قنوات: Inbox، إيميل، Browser push. تفضيلات لكل حدث وقناة.
- محدش يتبعت له إشعار عن فعله.
- **Inbox:** مهم/أخرى، Snooze، Clear، mark unread.
- **Home/My Work:** تاسكاتي (متأخر، النهارده، جاي)، تعليقات مسندة، Favorites، Recents.
- **Reminders** لنفسي أو لغيري، **Notepad** شخصي.
- **بحث شامل** وCommand palette (Ctrl+K) في التاسكات والـ Docs والشات والتعليقات، مع احترام الصلاحيات ودعم العربي.
- اختصارات كيبورد، Dark mode، Undo للحذف والنقل.

## 10. التخطيط والتقارير

- **Sprints:** Sprint Folder، مدة 1–4 أسابيع، Sprint واحد active لكل Folder، ترحيل غير المكتمل تلقائيًا أو يدويًا، Burndown وBurnup وVelocity وCumulative Flow.
- **Time Tracking:** Timer واحد شغال لكل مستخدم، إدخال يدوي، billable، tags، ملاحظة. تعديل وقت الغير للـ Admin بس.
- **Timesheets:** أسبوعي، إرسال، موافقة/رفض. المعتمد يتقفل.
- **Goals:** Targets (رقم، عملة، صح/غلط، تاسكات)، Folders، تقدم = متوسط الـ targets.
- **Dashboards:** Cards (رقم، bar، pie، line، جدول، قائمة تاسكات، وقت، sprint، goal، نص)، فلاتر، auto refresh، مشاركة. الكارت بيعرض بيانات اللي المشاهد ليه صلاحية عليها بس.
- **Reports:** Time in Status، Workload، إنجاز الأعضاء، Pulse.

## 11. Templates والاستيراد

- قوالب لـ Task وList وFolder وSpace وDoc وView وChecklist، مع مكتبة جاهزة.
- استيراد CSV (mapping للأعمدة ومعاينة وتقرير أخطاء) وTrello وAsana وJira وClickUp. تصدير كامل للـ Workspace.

## 12. Automations

- `Trigger + Conditions + Actions` على Space أو Folder أو List.
- Triggers: إنشاء، تغيير status/priority/assignee/field، وصول due date، تعليق، إرسال Form، جدول زمني، webhook وارد.
- Actions: تغيير حقول، assign، تعليق، إنشاء task أو subtask، نقل، تطبيق template، إشعار، إيميل، webhook.
- حماية من الـ loops: أقصى عمق 5 متتالي.
- سجل تشغيل 30 يوم، وretry للأخطاء المؤقتة 3 مرات.
- كل action ناجح = استهلاك واحد. عند نفاد الحد تتوقف ويتبعت إشعار للـ Admin.
- بتشتغل بصلاحية "Automation" داخل الـ location بتاعها بس.

## 13. الذكاء الاصطناعي

مساعد يسأل عن الشغل، تلخيص، كتابة، اقتراح subtasks، AI Fields، اقتراح assignee وpriority، Meeting notes، Talk-to-text، توليد صور، وAgents بخطوات متعددة، وMCP server.

- الـ AI يشوف بس اللي المستخدم يشوفه.
- أي تعديل من Agent محتاج موافقة، إلا لو الـ Admin فعّل autopilot لـ Agent معين.
- كل استخدام يخصم credits، والرصيد شهري مشترك ولا يترحّل.

## 14. التكاملات والـ API

Slack، Microsoft Teams، Google Drive/Calendar، Gmail/Outlook (Email in task)، Dropbox، OneDrive، GitHub، GitLab، Figma، Zoom، Zapier، Make. وكمان REST API عام بتوكنات وOAuth apps، وWebhooks موقّعة.

## 15. الباقات والإدارة

| | Free | Core | Business | Enterprise |
|---|---|---|---|---|
| سعر المستخدم شهريًا (سنوي) | 0$ | 9$ | 17$ | تعاقد |
| سعر الدفع الشهري | 0$ | 12$ | 25$ | تعاقد |
| التخزين | 100MB | بلا حدود* | بلا حدود* | بلا حدود* |
| Spaces | 5 | بلا حدود | بلا حدود | بلا حدود |
| Automation actions/شهر | 100 | 1,000 | 10,000 | 250,000 |
| AI credits/مستخدم/شهر | 0 | 500 | 1,500 | 3,000 |
| API/دقيقة | 100 | 100 | 1,000 | 10,000 |
| Guests | 3 | 5 + 2 لكل عضو | 10 + 5 لكل عضو | مخصص |

\* بسياسة استخدام عادل.

**توزيع المميزات (الأعلى يشمل الأقل):**
- Free: تاسكات وأعضاء بلا حدود، List/Board/Calendar/Table، Docs، Chat.
- Core: Custom Fields، Gantt، Goals، Time Tracking، Forms، Guest permissions.
- Business: Dashboards، Timeline، Workload، Timesheets، Sprints reports، Webhooks، Private Docs/Views.
- Enterprise: SAML، SCIM، Audit Logs، Custom Roles، دعم أولوية.

**قاعدة الإتاحة:** أي ميزة مش مذكورة في Core أو Business أو Enterprise متاحة لكل الباقات، وبتتحدد بحدود الاستخدام بس.

**فترة الـ Beta (R1):** كل الـ Workspaces على باقة `beta` من غير حدود الباقات، بحدود حماية بس: 10GB تخزين و100MB للملف و100 طلب API في الدقيقة.

**الفوترة:** الاشتراك للـ Workspace كله، تجربة Business 14 يوم، Guests مش مدفوعين، إضافة عضو بتتحسب prorated. فشل الدفع: مهلة 7 أيام ثم read-only. الـ downgrade مبيمسحش بيانات؛ الزيادة عن الحد بتبقى read-only.

**Admin Console:** الأعضاء، Teams، الأدوار، الأمان، ClickApps، الفوترة، الاستهلاك، Audit Log، Trash. وكمان **Super Admin** داخلي للمنصة (دعم، إيقاف Workspace، metrics) ومن غير وصول للمحتوى إلا بإذن مسجل.

## 16. خطة الإصدارات

**ملاحظات R1:** قوالب الـ onboarding ثابتة (seed) لحد ما E14 يتعمل. تعديل الوصف التعاوني والبحث والمرفقات وفحص الملفات والتذكيرات داخلين في R1. **الاحتفاظ بالـ Audit Log:** سنة.

| Epic | Features | الإصدار |
|---|---|---|
| E01 Identity | تسجيل، دخول، 2FA، بروفايل | R1 |
| E02 Workspace & Members | onboarding، دعوات، أدوار، Teams | R1 |
| E03 Permissions | وراثة، خاص، مشاركة، Guests | R1 |
| E04 Hierarchy | Spaces، Folders، Lists، trash، archive | R1 |
| E05 Tasks | حقول، statuses، subtasks، checklists، bulk | R1 |
| E06 Collaboration Basics | تعليقات، مرفقات، activity، realtime | R1 |
| E07 Core Views | List، Board، Calendar، Table، filters | R1 |
| E08 Notifications & Home | Inbox، إيميل، My Work، بحث | R1 |
| E09 Platform Ops | Super Admin، تصدير، audit أساسي | R1 |
| E10 Billing & Limits | باقات، دفع، حدود | R2 |
| E11 Custom Fields & Types | كل الأنواع، Formula، Rollup | R2 |
| E12 Advanced Tasks | dependencies، recurring، multi-list | R2 |
| E13 Docs | Docs، Wikis | R2 |
| E14 Forms & Templates & Import | | R2 |
| E15 Planning Views | Gantt، Timeline، Workload، Team | R3 |
| E16 Time | tracking، timesheets | R3 |
| E17 Sprints & Goals & Dashboards | | R3 |
| E18 Automations | | R3 |
| E19 Chat & Posts | | R4 |
| E20 Whiteboards & Mind Maps & Map | | R4 |
| E21 SyncUps & Recording & Proofing | | R4 |
| E22 API & Integrations | | R4 |
| E23 AI | | R5 |
| E24 Enterprise | SSO، SCIM، Custom Roles، Audit كامل | R5 |

**الإطلاق:** R1 Beta مجانية. R2 إطلاق مدفوع. R3–R5 تكملة التكافؤ.

**Definition of Done لكل Feature:** acceptance criteria متحققة، صلاحيات متختبرة، عربي وإنجليزي، responsive، حالات loading/empty/error، WCAG 2.1 AA، اختبارات، وlogging.
