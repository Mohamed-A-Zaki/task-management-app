# Clickable references

Every mention of another record must be a clickable relative Markdown link, so a reader can jump straight to it.

## How to do it

Write the bare ID while drafting (`PRD-004`, `TDR-002`, `DB-006`, `DS-012`, `ARCH-003`, `FEAT-001`, `EPIC-001`, `TASK-005`). When the checker script is available (`spec-driven-development/scripts/sdd_check.py`, installed next to this skill), run `python3 <skills-dir>/spec-driven-development/scripts/sdd_check.py linkify` from the project root after writing files. It converts every bare ID into the right relative link, repoints existing ID links that moved (for example tasks moved into feature folders), turns mentions of `docs/DATABASE.md`-style files in inline code into links, and adds the anchors that single-file specs need. It is safe to run repeatedly. Then run `... links` and fix every error. If the script is not available, create the links yourself with the formats below.

## Link targets

| ID | File | Link form |
|---|---|---|
| `EPIC-NNN` | `docs/epics/EPIC-NNN-slug.md` | file |
| `FEAT-NNN` | `docs/features/FEAT-NNN-slug.md` | file |
| `PRD-NNN` | `docs/prds/PRD-NNN-slug.md` | file |
| `TDR-NNN` | `docs/tdrs/TDR-NNN-slug.md` | file |
| `TASK-NNN` | `docs/tasks/<feature-folder>/TASK-NNN-slug.md` (`<feature-folder>` is the feature's file name without `.md`, or `general`) | file |
| `DB-NNN` | `docs/DATABASE.md` | `#db-nnn` anchor |
| `DS-NNN` | `docs/design-system/README.md` | `#ds-nnn` anchor |
| `ARCH-NNN` | `docs/ARCHITECTURE.md` | `#arch-nnn` anchor |
| `SCR-NNN` | `docs/design/README.md` | `#scr-nnn` anchor |

Single-file specs get an anchor in the ID cell of each decision-log row: `<a id="db-001"></a>DB-001` (lowercase ID).

## Relative paths (computed from the folder of the file that contains the link)

| From | To a PRD | To a TDR | To DB / DS / ARCH | To a TASK |
|---|---|---|---|---|
| `docs/prds/*.md` | `PRD-004-slug.md` | `../tdrs/TDR-002-slug.md` | `../DATABASE.md#db-006`, `../design-system/README.md#ds-012`, `../ARCHITECTURE.md#arch-003` | `../tasks/FEAT-001-x/TASK-005-slug.md` |
| `docs/tdrs/*.md` | `../prds/PRD-004-slug.md` | `TDR-002-slug.md` | same as above | `../tasks/FEAT-001-x/TASK-005-slug.md` |
| `docs/tasks/<feature-folder>/*.md` | `../../prds/PRD-004-slug.md` | `../../tdrs/TDR-002-slug.md` | `../../DATABASE.md#db-006`, `../../design-system/README.md#ds-012`, `../../ARCHITECTURE.md#arch-003` | same folder: `TASK-005-slug.md`; other feature: `../FEAT-002-y/TASK-009-slug.md` |
| `docs/tasks/README.md` | `../prds/...` | `../tdrs/...` | `../DATABASE.md#db-006` | `FEAT-001-x/TASK-005-slug.md` |
| `docs/DATABASE.md`, `docs/ARCHITECTURE.md` | `prds/PRD-004-slug.md` | `tdrs/TDR-002-slug.md` | `#db-006` in the same file, others `design-system/README.md#ds-012` | `tasks/FEAT-001-x/TASK-005-slug.md` |
| `docs/design-system/*.md` | `../prds/...` | `../tdrs/...` | `README.md#ds-012`, `../DATABASE.md#db-006` | `../tasks/FEAT-001-x/TASK-005-slug.md` |

Features and epics link as files (`../features/FEAT-001-slug.md` from `prds/`, `tdrs/`, and `tasks/README.md`; `../../features/FEAT-001-slug.md` from a task file).

## Rules

- Link text is the ID itself: `[PRD-004](../prds/PRD-004-late-fee.md)`.
- Do not link inside code blocks, inline code (except a file name such as `docs/DATABASE.md`), or headings. Do not link a record to itself.
- Never create a link to a file that does not exist. Leave the bare ID, and treat the missing record as a pending item or a Blocker.
- Link files, not folders (link a folder's `README.md`).
- Every link must resolve: `... links` must report 0 errors before you present your work.
