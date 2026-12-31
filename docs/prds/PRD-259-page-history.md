# PRD-259: Page restoration creates a new current revision

- **Status:** Approved
- **Date:** 2026-12-31
- **Feature:** [FEAT-036](../features/FEAT-036-collaborative-docs.md)
- **Related:** [PRD-054](PRD-054-permission-levels.md), [PRD-154](PRD-154-doc-editing.md), [PRD-155](PRD-155-doc-history.md), [PRD-329](PRD-329-r1-access-recheck.md)

## Context
Nested documents can move or disappear. An old version may contain inaccessible content.

## Options offered and your choice
[Business baseline](../../ref/BUSINESS.md) and [review](../PRODUCT-REVIEW.md) with [reference evidence](https://help.clickup.com/hc/en-us/articles/6328174371351-Intro-to-Docs). Approved under delegated review resolution. Details beyond the sources are local defaults selected under that delegation, without a separate vote.

## Decision
Require full source and destination rights for moves or deletion, reject cycles and preview audience changes. Retain deleted page trees within the document history window without reviving separately deleted children. Restore the parent first. An authorized editor restoring a readable version creates a new revision. Orphaned text threads remain in history without attaching to unrelated text. Recheck access on every history read.

## Consequences
A rollback never overwrites intervening history.

## Acceptance criteria
- **Given** an editor restores yesterday's text, **When** history opens, **Then** both the later draft and restored revision appear.
- **Given** a commented range is removed, **When** the thread is inspected, **Then** it stays on the earlier text.
- **Given** a reader loses access or the retention period expires, **When** restoration is attempted, **Then** no old text is disclosed.
