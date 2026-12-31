# Framework mapping

Keep [Tailwind](../tdrs/TDR-027-tailwind.md) styles in `frontend/src/app/styles/` and shared [Radix and shadcn/ui controls](../tdrs/TDR-026-radix-components.md) in `frontend/src/shared/components/ui/`. Generate library components through the approved CLI. Follow the [architecture](../ARCHITECTURE.md).

Resolve each [semantic color](tokens.md#semantic-colors) to a custom property named --ROLE on :root and override it on .dark. The Tailwind v4 mapping uses @theme inline with --color-ROLE referencing var(--ROLE), including sidebar, feedback and chart roles. Scope dark variants to .dark descendants. Map radius, font and text names directly, with --text-ROLE--line-height for leading. Verify syntax against the installed version during setup.

Use accent for the shadcn hover surface and highlight for amber emphasis. Keep [localization](../tdrs/TDR-030-react-i18next.md) in `frontend/src/shared/i18n/`. Use translation keys and useTranslation for shared copy.
