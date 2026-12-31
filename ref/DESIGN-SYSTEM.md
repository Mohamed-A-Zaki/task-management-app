# DESIGN-SYSTEM.md — Nasaq (نَسَق)

**الأساس:** shadcn/ui + Tailwind CSS، عربي (RTL) وإنجليزي، Light وDark. تسليم الملف للأيجنت معناه اعتماد القرارات اللي فيه.

## 1. الهوية والمبادئ

**"هادي، واضح، كثيف من غير زحمة"**: لون أساسي بترولي (Teal)، ولمسة عنبري، ورمادي دافي. من غير gradients، ومختلفة تمامًا عن هوية ClickUp.

1. **المحتوى أولًا:** الواجهة محايدة، واللون للأفعال والحالات بس.
2. **Borders قبل الظلال:** الظل للعناصر الطايرة بس.
3. **Compact:** التطبيق بيتستخدم ساعات وفيه بيانات كتير.
4. **اللون مش الإشارة الوحيدة:** معاه أيقونة أو نص.
5. **كل قيمة Token:** ممنوع hex أو px عشوائي في الكومبوننتس.

## 2. الألوان

### 2.1 Primitives

| الدرجة | Teal (أساسي) | Stone (محايد) | Amber (مميز) |
|---|---|---|---|
| 50 | `#F0FDFA` | `#FAFAF9` | `#FFFBEB` |
| 100 | `#CCFBF1` | `#F5F5F4` | `#FEF3C7` |
| 200 | `#99F6E4` | `#E7E5E4` | `#FDE68A` |
| 300 | `#5EEAD4` | `#D6D3D1` | `#FCD34D` |
| 400 | `#2DD4BF` | `#A8A29E` | `#FBBF24` |
| 500 | `#14B8A6` | `#78716C` | `#F59E0B` |
| 600 | `#0D9488` | `#57534E` | `#D97706` |
| 700 | `#0F766E` | `#44403C` | `#B45309` |
| 800 | `#115E59` | `#292524` | `#92400E` |
| 900 | `#134E4A` | `#1C1917` | `#78350F` |

### 2.2 Semantic tokens

| Token | Light | Dark | الاستخدام |
|---|---|---|---|
| `background` | `#FAFAF9` | `#121110` | خلفية التطبيق |
| `card` / `popover` | `#FFFFFF` | `#1C1A19` | الأسطح |
| `muted` | `#F5F5F4` | `#292524` | sidebar وheaders وhover |
| `foreground` | `#1C1917` | `#F5F5F4` | النص |
| `muted-foreground` | `#57534E` | `#A8A29E` | نص ثانوي |
| `primary` | `#0F766E` | `#2DD4BF` | الفعل الأساسي واللينكات |
| `primary-hover` | `#115E59` | `#5EEAD4` | |
| `primary-foreground` | `#FFFFFF` | `#042F2E` | |
| `selected` | `#CCFBF1` | `#134E4A` | صف أو عنصر مختار |
| `highlight` | `#F59E0B` | `#FBBF24` | mentions وbadges وFavorite |
| `highlight-foreground` | `#1C1917` | `#1C1917` | |
| `border` | `#E7E5E4` | `#34302E` | فواصل زخرفية |
| `input` | `#8A837E` | `#78716C` | حدود الحقول |
| `ring` | `#0F766E` | `#2DD4BF` | focus |
| `success` | `#15803D` | `#4ADE80` | |
| `warning` | `#B45309` | `#FBBF24` | |
| `destructive` | `#B91C1C` | `#F87171` | |
| `info` | `#1D4ED8` | `#60A5FA` | |

نص زرار الحالة: أبيض في الـ light، و`#121110` في الـ dark.

### 2.3 ألوان الدومين

| العنصر | اللون | الأيقونة (Lucide) |
|---|---|---|
| Priority Urgent | destructive | `flag` + الاسم |
| Priority High | warning | `flag` + الاسم |
| Priority Normal | info | `flag` + الاسم |
| Priority Low | muted-foreground | `flag` + الاسم |
| Status Not started | muted-foreground | `circle-dashed` |
| Status Active | info | `circle-dot` |
| Status Done | success | `circle-check` |
| Status Closed | primary | `circle-check-big` |

**ألوان المستخدم** (Spaces وTags وStatuses وخيارات الحقول): الاسم بس هو اللي يتخزن، وممنوع hex حر.

| الاسم | Light: خلفية / نص | Dark: خلفية / نص |
|---|---|---|
| teal | `#CCFBF1` / `#115E59` | `#134E4A` / `#99F6E4` |
| blue | `#DBEAFE` / `#1E40AF` | `#1E3A8A` / `#BFDBFE` |
| indigo | `#E0E7FF` / `#3730A3` | `#312E81` / `#C7D2FE` |
| violet | `#EDE9FE` / `#5B21B6` | `#4C1D95` / `#DDD6FE` |
| pink | `#FCE7F3` / `#9D174D` | `#831843` / `#FBCFE8` |
| red | `#FEE2E2` / `#991B1B` | `#7F1D1D` / `#FECACA` |
| orange | `#FFEDD5` / `#9A3412` | `#7C2D12` / `#FED7AA` |
| amber | `#FEF3C7` / `#92400E` | `#78350F` / `#FDE68A` |
| green | `#DCFCE7` / `#166534` | `#14532D` / `#BBF7D0` |
| stone | `#E7E5E4` / `#292524` | `#44403C` / `#E7E5E4` |

كل الأزواج دي تباينها أعلى من 6. الافتراضي `stone`.

**ألوان الرسوم البيانية** `chart-1..8` بالترتيب: Light: `#0F766E` `#D97706` `#2563EB` `#7C3AED` `#DB2777` `#16A34A` `#DC2626` `#78716C`. Dark: `#2DD4BF` `#FBBF24` `#60A5FA` `#A78BFA` `#F472B6` `#4ADE80` `#F87171` `#A8A29E`. معاها legend وtooltip دايمًا.

### 2.4 Contrast (محسوب)

| الزوج | Light | Dark |
|---|---|---|
| foreground / background | 16.74 | 17.29 |
| muted-foreground / الأسطح | 7.30 | 6.88 |
| primary-foreground / primary | 5.47 | 7.77 |
| primary / card | 5.47 | 9.31 |
| input / card (الحد الأدنى 3) | 3.73 | 3.61 |
| success / card | 5.02 | 9.95 |
| warning / card | 5.02 | 10.39 |
| destructive / card | 6.47 | 6.27 |
| info / card | 6.70 | 6.82 |

كلها معدية WCAG AA. **قاعدة:** على خلفية `selected` النص كله `foreground` (8.69 في dark)، وممنوع `muted-foreground` (3.76). `highlight` يتستخدم كخلفية بس، مش لون نص على فاتح.

## 3. الخطوط

- **العربي:** Tajawal.
- **الإنجليزي:** DM Sans.
- **الأكواد والـ IDs:** IBM Plex Mono.
- self-hosted بصيغة WOFF2 و`font-display: swap`، والأوزان 400, 500, 700 بس.

```
--font-sans: "DM Sans", "Tajawal", system-ui, sans-serif;
--font-mono: "IBM Plex Mono", ui-monospace, monospace;
```

| Token | الحجم / line-height | الوزن | الاستخدام |
|---|---|---|---|
| `text-xs` | 12 / 16 | 400 | metadata |
| `text-sm` | 13 / 20 | 400 | الجداول والقوائم |
| `text-base` | 14 / 22 | 400 | النص الأساسي |
| `text-md` | 16 / 24 | 500 | عنوان كارت |
| `text-lg` | 20 / 28 | 600 | عنوان صفحة |
| `text-xl` | 24 / 32 | 600 | عنوان تاسك |
| `text-2xl` | 30 / 38 | 600 | صفحات عامة |

في العربي: line-height أكبر بـ 2px، وممنوع `letter-spacing`. الأرقام في الجداول `tabular-nums`. الأحجام تتكتب بـ rem. الحقول على الموبايل 16px عشان ميحصلش zoom.

## 4. المسافات والـ Layout

- **الوحدة:** 4px. السلم: `4, 8, 12, 16, 20, 24, 32, 40, 48, 64`.
- **ارتفاع العناصر:** sm=28، md=32، lg=40. صف التاسك 36 (compact) أو 44 (comfortable، اختيار المستخدم).
- **أجهزة اللمس:** هدف الضغط 44px على الأقل.
- **Breakpoints:** 640، 768، 1024، 1280، 1536.
- **App shell:** شريط علوي 48، sidebar 256 (يتقفل لـ 56)، لوحة التاسك 720 من ناحية الـ end.
- تحت 768: الـ sidebar يبقى drawer، والتاسك full screen، والـ Board سحب أفقي.

## 5. الشكل والارتفاع

| Token | القيمة | الاستخدام |
|---|---|---|
| `radius-sm` | 4px | tags وcheckbox |
| `radius-md` | 6px | أزرار وحقول |
| `radius-lg` | 10px | كروت ومودالز |
| `radius-full` | 9999px | avatars |
| `shadow-sm` | `0 1px 2px rgb(0 0 0 / .06)` | كارت وهو بيتسحب بعيد |
| `shadow-md` | `0 4px 12px rgb(0 0 0 / .10)` | dropdown وpopover |
| `shadow-lg` | `0 16px 40px rgb(0 0 0 / .18)` | modal |

**z-index:** sticky 10، drawer 30، modal 40، popover 50، toast 60.

## 6. الحركة

`fast` 120ms (hover)، `base` 180ms (dropdown)، `slow` 260ms (drawer وmodal). الـ easing `cubic-bezier(.2, 0, 0, 1)`. مع `prefers-reduced-motion` تتلغي حركة المكان والحجم.

## 7. الأيقونات

Lucide، stroke 1.75، أحجام 14 و16 و20. بتاخد `currentColor`. زرار الأيقونة لازم `aria-label` وtooltip.

## 8. الكومبوننتس

**الحالات لكل عنصر تفاعلي:** default، hover، active، focus-visible، disabled، loading، error (لو ينطبق).

| Component | Variants وقواعد |
|---|---|
| Button | primary, secondary, outline, ghost, destructive، وأحجام sm/md/lg. primary واحد في كل منطقة |
| Input / Select / Combobox | label ظاهر، ورسالة خطأ تحت الحقل |
| Date picker | يدعم وقت اختياري وأسبوع يبدأ حسب اللغة |
| Dialog / Sheet | focus trap وEsc. الحذف بتأكيد |
| Toast | مع Undo للحذف والنقل |
| Table | header ثابت، virtualization، تعديل داخلي |
| Task row / card | status، عنوان، assignees، تاريخ، priority |
| Status badge / Priority flag | أيقونة + نص + لون |
| Avatar group | 3 وبعدين +N |
| Sidebar tree | expand/collapse بالكيبورد |
| Command palette | Ctrl/Cmd + K |
| Empty state | جملة وفعل واحد |
| Skeleton | بنفس شكل المحتوى، بدل spinner للصفحات |
| Board, Gantt, Calendar | السحب ليه بديل بالكيبورد وقائمة "انقل إلى" |

| Checkbox / Switch / Radio | label قابل للضغط |
| Tabs / Dropdown / Popover / Tooltip | من shadcn، وTooltip مش المكان الوحيد للمعلومة |
| Rich text editor | toolbar وslash menu، و`dir="auto"` لكل block |
| Comment / Message | كاتب، وقت، محتوى، reactions، أفعال تظهر بالـ hover والـ focus |
| File upload | drag and drop وزرار، وprogress وحالة الفحص وretry |
| Inbox item | غير المقروء بنقطة وخط 600 |

disabled: `opacity .5` و`cursor: not-allowed`. أي كومبوننت جديد يستخدم الـ tokens دي، ولو محتاج token جديد يتضاف هنا الأول.

## 9. Accessibility

- WCAG 2.1 AA.
- focus: `2px solid ring` مع offset 2px، وممنوع يتشال.
- كل حاجة شغالة بالكيبورد، والمودال بيرجّع الـ focus لمكانه.
- التحديثات اللحظية المهمة تتقال بـ `aria-live="polite"`.

## 10. RTL وi18n

- logical classes بس: `ms-`, `me-`, `ps-`, `pe-`, `start-`, `end-`, `text-start`.
- **يتقلب:** الـ sidebar، الأسهم، breadcrumbs، اتجاه الـ drawer، محور Gantt وTimeline.
- **ميتقلبش:** اللوجو، أيقونات التشغيل، الساعة، الأكواد، الإيميلات والروابط.
- محتوى المستخدم `dir="auto"`.
- التواريخ والأرقام بـ `Intl`.

## 11. التطبيق على Tailwind وshadcn

المثال لـ Tailwind v4، وأكده من الـ docs وقت الـ setup. الملف في `frontend/src/app/styles/`، والكومبوننتس في `frontend/src/shared/components/ui/`. `accent` هنا لون hover بتاع shadcn، والعنبري اسمه `highlight`.

```css
:root {
  --background: #FAFAF9;
  --foreground: #1C1917;
  --card: #FFFFFF;
  --card-foreground: #1C1917;
  --popover: #FFFFFF;
  --popover-foreground: #1C1917;
  --primary: #0F766E;
  --primary-hover: #115E59;
  --primary-foreground: #FFFFFF;
  --secondary: #F5F5F4;
  --secondary-foreground: #1C1917;
  --muted: #F5F5F4;
  --muted-foreground: #57534E;
  --accent: #F5F5F4;
  --accent-foreground: #1C1917;
  --selected: #CCFBF1;
  --highlight: #F59E0B;
  --highlight-foreground: #1C1917;
  --success: #15803D;
  --success-foreground: #FFFFFF;
  --warning: #B45309;
  --warning-foreground: #FFFFFF;
  --destructive: #B91C1C;
  --destructive-foreground: #FFFFFF;
  --info: #1D4ED8;
  --info-foreground: #FFFFFF;
  --border: #E7E5E4;
  --input: #8A837E;
  --ring: #0F766E;
  --sidebar: #F5F5F4;
  --sidebar-foreground: #1C1917;
  --sidebar-primary: #0F766E;
  --sidebar-primary-foreground: #FFFFFF;
  --sidebar-accent: #E7E5E4;
  --sidebar-accent-foreground: #1C1917;
  --sidebar-border: #E7E5E4;
  --sidebar-ring: #0F766E;
  --chart-1: #0F766E;
  --chart-2: #D97706;
  --chart-3: #2563EB;
  --chart-4: #7C3AED;
  --chart-5: #DB2777;
  --chart-6: #16A34A;
  --chart-7: #DC2626;
  --chart-8: #78716C;
}
.dark {
  --background: #121110;
  --foreground: #F5F5F4;
  --card: #1C1A19;
  --card-foreground: #F5F5F4;
  --popover: #1C1A19;
  --popover-foreground: #F5F5F4;
  --primary: #2DD4BF;
  --primary-hover: #5EEAD4;
  --primary-foreground: #042F2E;
  --secondary: #292524;
  --secondary-foreground: #F5F5F4;
  --muted: #292524;
  --muted-foreground: #A8A29E;
  --accent: #292524;
  --accent-foreground: #F5F5F4;
  --selected: #134E4A;
  --highlight: #FBBF24;
  --highlight-foreground: #1C1917;
  --success: #4ADE80;
  --success-foreground: #121110;
  --warning: #FBBF24;
  --warning-foreground: #121110;
  --destructive: #F87171;
  --destructive-foreground: #121110;
  --info: #60A5FA;
  --info-foreground: #121110;
  --border: #34302E;
  --input: #78716C;
  --ring: #2DD4BF;
  --sidebar: #1C1A19;
  --sidebar-foreground: #F5F5F4;
  --sidebar-primary: #2DD4BF;
  --sidebar-primary-foreground: #042F2E;
  --sidebar-accent: #292524;
  --sidebar-accent-foreground: #F5F5F4;
  --sidebar-border: #34302E;
  --sidebar-ring: #2DD4BF;
  --chart-1: #2DD4BF;
  --chart-2: #FBBF24;
  --chart-3: #60A5FA;
  --chart-4: #A78BFA;
  --chart-5: #F472B6;
  --chart-6: #4ADE80;
  --chart-7: #F87171;
  --chart-8: #A8A29E;
}
@custom-variant dark (&:is(.dark *));
@theme inline {
  --color-background: var(--background);
  --color-foreground: var(--foreground);
  --color-card: var(--card);
  --color-card-foreground: var(--card-foreground);
  --color-popover: var(--popover);
  --color-popover-foreground: var(--popover-foreground);
  --color-primary: var(--primary);
  --color-primary-hover: var(--primary-hover);
  --color-primary-foreground: var(--primary-foreground);
  --color-secondary: var(--secondary);
  --color-secondary-foreground: var(--secondary-foreground);
  --color-muted: var(--muted);
  --color-muted-foreground: var(--muted-foreground);
  --color-accent: var(--accent);
  --color-accent-foreground: var(--accent-foreground);
  --color-selected: var(--selected);
  --color-highlight: var(--highlight);
  --color-highlight-foreground: var(--highlight-foreground);
  --color-success: var(--success);
  --color-success-foreground: var(--success-foreground);
  --color-warning: var(--warning);
  --color-warning-foreground: var(--warning-foreground);
  --color-destructive: var(--destructive);
  --color-destructive-foreground: var(--destructive-foreground);
  --color-info: var(--info);
  --color-info-foreground: var(--info-foreground);
  --color-border: var(--border);
  --color-input: var(--input);
  --color-ring: var(--ring);
  --color-sidebar: var(--sidebar);
  --color-sidebar-foreground: var(--sidebar-foreground);
  --color-sidebar-primary: var(--sidebar-primary);
  --color-sidebar-primary-foreground: var(--sidebar-primary-foreground);
  --color-sidebar-accent: var(--sidebar-accent);
  --color-sidebar-accent-foreground: var(--sidebar-accent-foreground);
  --color-sidebar-border: var(--sidebar-border);
  --color-sidebar-ring: var(--sidebar-ring);
  --color-chart-1: var(--chart-1);
  --color-chart-2: var(--chart-2);
  --color-chart-3: var(--chart-3);
  --color-chart-4: var(--chart-4);
  --color-chart-5: var(--chart-5);
  --color-chart-6: var(--chart-6);
  --color-chart-7: var(--chart-7);
  --color-chart-8: var(--chart-8);
  --radius-sm: 4px;
  --radius-md: 6px;
  --radius-lg: 10px;
  --font-sans: "DM Sans", "Tajawal", system-ui, sans-serif;
  --font-mono: "IBM Plex Mono", ui-monospace, monospace;
  --text-xs: 0.75rem;
  --text-xs--line-height: 1rem;
  --text-sm: 0.8125rem;
  --text-sm--line-height: 1.25rem;
  --text-base: 0.875rem;
  --text-base--line-height: 1.375rem;
  --text-md: 1rem;
  --text-md--line-height: 1.5rem;
  --text-lg: 1.25rem;
  --text-lg--line-height: 1.75rem;
  --text-xl: 1.5rem;
  --text-xl--line-height: 2rem;
  --text-2xl: 1.875rem;
  --text-2xl--line-height: 2.375rem;
}
```

## 12. Decision Log

| ID | القرار | الحالة |
|---|---|---|
| DS-001 | Teal أساسي، Amber للتمييز، Stone للمحايد | Approved |
| DS-002 | IBM Plex (Latin + Arabic + Mono) | Superseded by [DS-008](../docs/design-system/README.md#ds-008) |
| DS-003 | Compact افتراضي مع اختيار comfortable | Approved |
| DS-004 | Light وDark من أول يوم | Approved |
| DS-005 | Borders قبل الظلال، وradius متوسط | Approved |
| DS-006 | shadcn/ui + Lucide | Approved |
| DS-007 | RTL وLTR من أول يوم | Approved |
| [DS-008](../docs/design-system/README.md#ds-008) | Tajawal for Arabic, DM Sans for Latin, IBM Plex Mono for code | Approved |
| [DS-009](../docs/design-system/README.md#ds-009) | Nasaq (نَسَق). Use the [light mark](nasaq-mark-light.svg) and [dark mark](nasaq-mark-dark.svg) without mirroring. | Approved |

## 13. R1 identity application

Apply the existing palette, density and type scale to [registration and sign-in](../docs/features/FEAT-001-registration-and-sign-in.md). Borrow interaction patterns from ClickUp while retaining the approved Nasaq (نَسَق) branding. See the [decision index](../docs/design-system/README.md).

- Keep a visible label and associated error for each field. Use a generic authentication failure and a neutral recovery receipt. Never reveal account existence through copy, color or iconography.
- Distinguish a pending email from a pending authenticator challenge. Neither grants workspace navigation. Offer address correction, resend and sign-out only in the email verification flow. Preserve the challenge gate for linked Google accounts.
- Use the existing primary action, secondary controls and focus ring. Announce progress, validation, retry and access loss independently. Clear protected content when access is lost.
- Apply the [inclusive-use matrix](../docs/prds/PRD-236-inclusive-use.md) in both languages and themes. Check email addresses and codes in RTL, keyboard order, error announcements and narrow-screen reflow. Record manual evidence separately from token calculations.

### Identity prototype review

Keep visible labels and localized hints. Empty fields follow page direction, names follow their content, email text remains LTR and passwords follow the interface. The revised prototype uses 38px controls on desktop and 40px with 16px input text on phones. Pair the form with an original day or night landscape. Final screen approval is pending.
