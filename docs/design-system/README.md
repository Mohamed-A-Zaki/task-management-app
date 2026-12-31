# Nasaq (نَسَق) design system for R1

Use this guide for [Project Foundation](../features/FEAT-063-project-foundation.md) and [registration](../features/FEAT-001-registration-and-sign-in.md). Keep dense content readable, neutral and free of gradients. Use color for actions and states, pair it with another cue and prefer borders before shadows. Define values once in the token catalog.

## Guide

- [Nasaq tokens](tokens.md)
- [Color roles](colors.md)
- [Typography](typography.md)
- [Spacing and layout](spacing-and-layout.md)
- [Shape and elevation](shape-and-elevation.md)
- [Motion](motion.md)
- [Iconography](iconography.md)
- [Component inventory](components.md)
- [Accessibility](accessibility.md)
- [Direction and localization](rtl-and-i18n.md)
- [Framework mapping](framework-mapping.md)

## Decision log

| ID | Decision | Source | Status | Evidence |
|---|---|---|---|---|
| <a id="ds-001"></a>DS-001 | Teal, amber and stone palette | Stated | Approved | [Guide](colors.md) |
| <a id="ds-002"></a>DS-002 | IBM Plex Latin, Arabic and Mono | Stated | Superseded by [DS-008](#ds-008) | [Guide](typography.md) |
| <a id="ds-003"></a>DS-003 | Compact by default with a comfortable option | Stated | Approved | [Guide](spacing-and-layout.md) |
| <a id="ds-004"></a>DS-004 | Light and dark themes | Stated | Approved | [Guide](tokens.md) |
| <a id="ds-005"></a>DS-005 | Borders before shadows and medium radii | Stated | Approved | [Guide](shape-and-elevation.md) |
| <a id="ds-006"></a>DS-006 | shadcn/ui and Lucide | Stated | Approved | [Guide](components.md) |
| <a id="ds-007"></a>DS-007 | RTL and LTR from first release | Stated | Approved | [Guide](rtl-and-i18n.md) |
| <a id="ds-008"></a>DS-008 | Tajawal for Arabic, DM Sans for English, IBM Plex Mono for code | User request and delegated English font choice | Approved | [Typography](typography.md) |
| <a id="ds-009"></a>DS-009 | Nasaq (نَسَق) | Stated | Approved | [Light](../design/prototype/assets/nasaq-mark-light.svg) and [dark](../design/prototype/assets/nasaq-mark-dark.svg) |
| <a id="ds-010"></a>DS-010 | Load the specified heading and unread weight for both interface families | Owner choice A | Approved | [Weight rules](tokens.md#typography) |

On 2026-12-31 the owner approved the split into linked guides. For [DS-010](#ds-010), A (recommended and chosen) adds the missing weight to preserve the scale. B would use the existing bold weight. C would defer. The [font families](#ds-008) remain unchanged. Use the supplied theme-specific marks without mirroring.

## Pending work

No open foundation design decisions. All conditional guides apply. [Contrast calculations](colors.md#contrast-evidence) cover tokens only. Verify rendered components during implementation.
