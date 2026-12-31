# Typography

Use [font-sans](tokens.md#typography) for DM Sans Latin and Tajawal Arabic and font-mono for code and identifiers. Self-host WOFF2 with font-display swap. Load the heading and unread weight in both interface families per [DS-010](README.md#ds-010).

| Role | Use |
|---|---|
| text-xs | Metadata |
| text-sm | Tables and lists |
| text-base | Body |
| text-md | Card heading |
| text-lg | Page heading |
| text-xl | Task title |
| text-2xl | Public page heading |

Use rem units. Add arabic-leading-extra to Arabic line heights and omit letter spacing. Use tabular numerals for tables. Apply mobile-input-size to phone fields to avoid zoom. Check actual font loading, mixed scripts and clipping in both directions.
