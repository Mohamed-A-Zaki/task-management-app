# Nasaq (نَسَق) design system for R1

The [existing design system](../../ref/DESIGN-SYSTEM.md) remains authoritative. Sections 1 to 7 define principles and tokens, 8 to 10 cover components, accessibility and direction, 11 maps the framework, 12 records approval and 13 applies these decisions to [registration](../features/FEAT-001-registration-and-sign-in.md). Values are maintained there only.

## Decision log

| ID | Decision | Source | Status | Evidence |
|---|---|---|---|---|
| <a id="ds-001"></a>DS-001 | Teal, amber and stone palette | Stated | Approved | [Existing decision log, section 12](../../ref/DESIGN-SYSTEM.md) |
| <a id="ds-002"></a>DS-002 | IBM Plex Latin, Arabic and Mono | Stated | Superseded by [DS-008](#ds-008) | [Existing decision log, section 12](../../ref/DESIGN-SYSTEM.md) |
| <a id="ds-003"></a>DS-003 | Compact by default with a comfortable option | Stated | Approved | [Existing decision log, section 12](../../ref/DESIGN-SYSTEM.md) |
| <a id="ds-004"></a>DS-004 | Light and dark themes | Stated | Approved | [Existing decision log, section 12](../../ref/DESIGN-SYSTEM.md) |
| <a id="ds-005"></a>DS-005 | Borders before shadows and medium radii | Stated | Approved | [Existing decision log, section 12](../../ref/DESIGN-SYSTEM.md) |
| <a id="ds-006"></a>DS-006 | shadcn/ui and Lucide | Stated | Approved | [Existing decision log, section 12](../../ref/DESIGN-SYSTEM.md) |
| <a id="ds-007"></a>DS-007 | RTL and LTR from first release | Stated | Approved | [Existing decision log, section 12](../../ref/DESIGN-SYSTEM.md) |
| <a id="ds-008"></a>DS-008 | Tajawal for Arabic, DM Sans for English, IBM Plex Mono for code | User request and delegated English font choice | Approved | [Typography](../../ref/DESIGN-SYSTEM.md) |
| <a id="ds-009"></a>DS-009 | Nasaq (نَسَق) | Stated | Approved | [Light](../../ref/nasaq-mark-light.svg) and [dark](../../ref/nasaq-mark-dark.svg) |

## Identity contrast review

Ratios computed from section 2.2 using WCAG relative luminance. These are token checks only.

| Pair | Light | Dark | Minimum |
|---|---:|---:|---:|
| foreground / card | 17.49 | 15.89 | 4.5 |
| muted-foreground / card | 7.63 | 6.88 | 4.5 |
| primary-foreground / primary | 5.47 | 7.77 | 4.5 |
| primary / card | 5.47 | 9.31 | 4.5 |
| destructive / card | 6.47 | 6.27 | 4.5 |
| input / card | 3.73 | 3.61 | 3 |
| ring / card | 5.47 | 9.31 | 3 |

## Application and pending work

Use [Radix components](../tdrs/TDR-026-radix-components.md), [logical layout](../tdrs/TDR-031-logical-layout.md) and [accessible form feedback](../tdrs/TDR-033-wcag-aa.md). No pending foundation decisions for this flow. Screen approval and implementation testing remain separate.
