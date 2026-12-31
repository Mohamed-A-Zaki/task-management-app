# TDR-021: Record exact generator versions at project creation

- **Status:** Approved
- **Date:** 2026-12-31
- **Related:** [PRD-005](../prds/PRD-005-registration-fields.md), [PRD-014](../prds/PRD-014-sign-in-completion.md)

## Context
One-off project generators run before project lockfiles exist. This supports [R1 registration and sign-in](../features/FEAT-001-registration-and-sign-in.md). The baseline is [technical decision 1](../../ref/TECHNICAL.md).

## Options offered and your choice
**Question:** How should project generator versions be pinned?

| # | Option | Recommended | Your choice |
|---|---|---|---|
| A | Record the actual version in each creation command at execution after compatibility review | Yes | Yes |
| B | Use @latest and rely only on project dependency lockfiles | | |
| C | Not decided yet | | |

**Outcome:** Approved, option A.

## Decision
At creation review stable releases, licenses and runtime compatibility. Substitute exact numeric versions in the commands below and record the executed commands in the task evidence. From the repository root use the [Nest CLI](https://docs.nestjs.com/cli/usages) and [Vite generator](https://vite.dev/guide/). Replace both placeholders before running these templates.

```sh
npx --yes @nestjs/cli@<nest-version> new backend --package-manager npm --skip-git --strict
npm create --yes vite@<create-vite-version> frontend -- --template react-ts --no-interactive
```

Use project-local generators from their owning directory after npm installation. Do not hand-author generator output.

## Options considered
### A. Record exact generator versions at project creation (chosen)
- Pros: The original scaffolding can be reproduced.
- Cons: Each fresh bootstrap requires a compatibility check.

### B. Alternative
- Why not: Floating latest tags simplify invocation but cannot identify the generator used from project lockfiles alone.

## Consequences
Apply the [version and installation policy](README.md#version-policy) to this decision. Keep the executed bootstrap commands alongside the implementation evidence.

## Verification
Repeat the recorded commands in an empty temporary directory and compare generated manifests, strict settings and project boundaries.

## Revisit when
A generator changes its flags or template.
