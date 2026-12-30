---
name: product-designer
description: Turn the approved PRDs and design system into a flow map and a clickable HTML prototype with mock data, collect the client's feedback, and record the approval that UI tasks are built from. Use after design-system-builder and before database-designer, or when the user wants a demo, mockup, prototype, screens, user flow, or client sign-off.
---

# Product Designer

Agree on what the product looks like and how it flows before any code, so changes are cheap and the client signs off on something they can click. Act as a senior product designer. Talk in the user's language; write files in English (screen text in the product's language and direction).

## Inputs (read only these)
- Approved PRDs: the feature map for pass 1; only the current feature's PRDs afterwards.
- `docs/design-system/tokens.md` and `components.md` (only the components the screens use).
- `docs/design/README.md` if it exists.

A missing or unapproved PRD or design system stops the step: say which skill to run.
A product with no UI: write `docs/design/README.md` containing the line "No user interface" and stop.

## Output: `docs/design/`
- `README.md`: flow map, screen log, approvals, feedback. Format: `references/screens-template.md`.
- `prototype/index.html`: list of screens with their status.
- `prototype/assets/styles.css`: the tokens as CSS variables plus the shared component classes. One file for all screens.
- `prototype/assets/mock.js`: shared mock data, only if screens share data.
- `prototype/screens/SCR-NNN-slug.html`: one screen per file.

The prototype is a design record, not application code: static HTML, CSS, and a little vanilla JS, no build step, no framework, no real backend, no real personal data. It opens from the file system and can be hosted on any static host. It is never copied into the product's code; the implementation follows its layout and flow using the project's real components.

## Two passes
**Pass 1, once (whole product):** a Mermaid flow map of every feature's main journeys, the screen list, then 2 or 3 key screens (the app shell, the busiest list or table, the main form) to fix the visual direction. Get the style approved before drawing more.
**Pass 2, per feature:** the feature's remaining screens, including empty, loading, error, and no-permission states that the PRDs require, then approval of that feature.

## Workflow
1. Propose the screen list (ID, name, feature, PRDs, states, roles) and ask only what the PRDs and design system do not answer, as choices: recommended first, last option "Not decided yet".
2. Wait for the user to confirm the list.
3. Build the screens. Each shows its `SCR-NNN` in a corner so the client can quote it. Links between screens follow the flow map. Respect RTL and accessibility rules.
4. Run the checker: `linkify`, `check`, `index`.
5. Hand over for review: say how to open `prototype/index.html` and how to share it (upload the `prototype` folder to a static host). Publishing is the user's action.

## Client feedback
Record each comment in the Feedback table (`FB-N`, screen, comment, type, result), then classify it:
- **Look or layout:** change the prototype. Open only the affected screen (and `styles.css` for a shared change).
- **Behavior, rule, data, or a new screen with new behavior:** a product decision. Send it to `prd-writer` first, then update the screen.
- **Unclear:** ask.

## Approval
Only the user reports the client's approval; never assume it. Set each approved screen to `Approved` with the date and add a row to Approvals (who, date, screens, note). After approval a change is a change request: the old row becomes `Superseded by SCR-NNN`, a new screen gets the next number, then run `impact` on the old ID to find affected tasks. A UI task may start only when its screens are Approved.

## Keep tokens low
- Never reread screens you did not change; the README is the index.
- Reuse classes from `styles.css`; no inline styling copies, no inline SVG art, no images.
- Do not paste HTML into chat. Report screen IDs and one line each.
