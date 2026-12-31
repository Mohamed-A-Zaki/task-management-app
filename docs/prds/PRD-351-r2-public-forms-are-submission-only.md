# PRD-351: Public Forms are submission-only

- **Status:** Approved
- **Date:** 2026-12-31
- **Release:** R2
- **Feature:** [FEAT-038](../features/FEAT-038-forms.md)
- **Related:** [PRD-330](PRD-330-r1-public-publishing.md), [PRD-158](PRD-158-form-submission.md), supersedes [PRD-214](PRD-214-public-publishing.md) for R2

## Context
An internal link is not a public grant. Publishing requires both role and resource authority.

## Options offered and your choice
The user chose option A to separate release records and adopt the reviewed scope recommendations. The [release plan](../../ref/BUSINESS.md) governs timing. This split retains the source decisions and their evidence within the stated scope. It does not resolve outstanding review questions by default.

## Decision
Apply the public publishing authority and confirmation rules to Forms. Public access only permits submission. Verify the publication remains active on each visit.

## Consequences
A public response does not reveal the receiving List.

## Acceptance criteria
- **Given** a confirmed live Form, **When** a visitor opens it, **Then** the permitted questions appear.
- **Given** a link is revoked, **When** the visitor retries, **Then** it is unavailable.
- **Given** a respondent requests the receiving List, **When** the Form link is used, **Then** no List data appears.
