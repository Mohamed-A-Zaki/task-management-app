# TDR-011: Manage dependencies with npm

- **Status:** Approved
- **Date:** 2026-12-31
- **Related:** [PRD-005](../prds/PRD-005-registration-fields.md)

## Context
The two projects have separate build environments. This supports [R1 registration and sign-in](../features/FEAT-001-registration-and-sign-in.md). The baseline is [technical decision 1](../../ref/TECHNICAL.md).

## Options offered and your choice
Provided by the user; no options were offered.

## Decision
Use npm in each project with its own package-lock.json. Run `npm install <package>` or `npm install -D <package>` in the owning directory and `npm ci` for clean installs.

## Options considered
### A. Manage dependencies with npm (chosen)
- Pros: Each build can reproduce its own dependency tree.
- Cons: Shared updates must be coordinated twice.

### B. Alternative
- Why not: pnpm can save disk space but introduces another package manager outside the approved toolchain.

## Consequences
Apply the [version and installation policy](README.md#version-policy) to this decision. Review manifest and lockfile changes together in the owning project.

## Verification
Run npm ci in each directory independently and verify unchanged lockfiles.

## Revisit when
Clean installs cease to reproduce builds.
