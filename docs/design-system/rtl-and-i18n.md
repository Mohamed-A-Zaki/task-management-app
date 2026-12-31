# Direction and localization

Apply [shared direction requirements](../prds/PRD-389-interface-direction.md) to every control. On language change update document lang and dir, labels, hints, validation and active errors together. Arabic uses RTL and English uses LTR. Preserve each user's [language preference](../prds/PRD-023-interface-language.md).

Use [logical utilities](../tdrs/TDR-031-logical-layout.md) such as ms-, me-, ps-, pe-, start-, end- and text-start. Mirror the sidebar, directional arrows, breadcrumbs, drawer entry and Gantt and Timeline axes. Preserve logos, playback symbols, clocks, codes, email addresses and URLs.

Use dir="auto" for user content, names and individual editor blocks. Empty inputs and password fields follow the interface. Keep entered email addresses LTR. Check codes within RTL forms. Format dates and numbers with Intl and respect the locale's first weekday.

Verify a language switch while an error is visible. Check the message, direction, reading order and corresponding control in both themes.
