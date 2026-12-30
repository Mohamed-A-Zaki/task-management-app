# docs/QUALITY.md format

Created after the testing TDRs are Approved. Every command comes from those TDRs and the project's own scripts; the kit assumes no language, framework, or test tool. A check the project does not have is written `None`.

```markdown
# Quality matrix

## Levels
| Level | Checks |
|---|---|
| Low | lint, typecheck |
| Medium | lint, typecheck, related |
| High | lint, typecheck, related, e2e, security |

## Commands
| Check | Command |
|---|---|
| lint | `<command>` |
| typecheck | `<command or None>` |
| related | `<run only the tests related to {files}>` |
| feature | `<run the tests of one feature; {feature} is its ID>` |
| e2e | `<command or None>` |
| full | `<run the whole suite>` |
| security | `<dependency or static security scan, or None>` |
```

Rules: `{files}` is replaced by the task's Touches paths. Prefer the quietest reporter the tool has, so only failures are printed. A pipe inside a command is written `\|`. If the tool cannot select related tests, record the narrowest command it does offer and say so.
