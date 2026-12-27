---
name: omi
description: >-
  Write, review, debug, test, or migrate Omi language code and use its CLI.
  Use for .omi or .test.omi files, .omilint configuration, omi: standard-library
  modules, and Omi syntax, runtime behavior, formatting, linting, or builds.
---

# Work with Omi

These references describe Omi 2.0.0. Read the project's `AGENTS.md`, entry points, and neighboring source and tests. Check `omi --version` before using version-specific syntax or commands. For an older project, use its version and existing conventions unless the task is a migration.

## Find the right reference

| Task | Reference |
| --- | --- |
| Install the runtime, run a script, or pass script arguments | [Quick start](references/QuickStart.md) |
| Write a function, define types, import modules, or use async | [Language guide](references/Documentation.md) |
| Check grammar, type checking, scoping, or evaluation semantics | [Language specification](references/LanguageSpec.md) |
| Look up built-ins and exact `omi:` module signatures | [Standard library](references/Modules.md) |
| Write native suites, use hooks, or interpret reports | [Tests](references/Tests.md) |
| Diagnose lint rules, configure linting, or apply fixes | [Linter](references/Linter.md) |
| Format sources or verify formatting in CI | [Formatter](references/Fmt.md) |
| Package executables with resources and Python dependencies | [Build](references/Build.md) |
| Migrate syntax, modules, and tooling from 1.6 | [Migration](references/Migration.md) |
| Find interpreter and tooling entry points in the Omi source repo | [Architecture](references/Architecture.md) |
| Set up repository-specific instructions | [AGENTS.md template](references/AGENTS.md) |

Use the bundled references for the installed version they describe. For a different version or undocumented behavior, consult that version's local runtime source or test a minimal program. Verify module names, signatures, return values, and flags before relying on them.

## Omi 2.0 details to check

- Multiline blocks end with `end`. Same-line control-flow bodies follow a colon. An expression-bodied function uses `func name(arg: T): R -> expr`.
- Use `var name: T` for mutable bindings and `const name: T = value` for constants. Annotations are enforced at runtime. Use `T?` for nullable values and `[T]` for typed arrays. Dictionary keys are strings. Check for absent keys before accessing them.
- Import standard modules with syntax such as `@import "omi:json" as json`. Local imports omit `.omi` and resolve relative to the importing file. Ordinary relative resource paths resolve from the working directory. Use `omi:paths` and `paths.resource(path)` for resources relative to the source file.
- `async work()` schedules an async call and yields a future. `async pending` waits for it in an async scope. Parenthesize it in comparisons, as in `(async pending) == expected`. Use the guide for group headers, timeouts, and cancellation.
- Native tests use `.test.omi`. Use `expect condition ~ "message"` for assertions. A successful directory run can discover zero tests, so check the reported file count.

## Verify changes

Use the project's existing commands and choose the narrowest applicable targets. For a typical 2.0 project, substitute the actual file and test paths below.

```bash
omi lint app.omi --level=error
omi fmt app.omi --check
omi test tests
omi run app.omi --fail-fast
```

Run the entry point when its effects fit the task. Place Omi flags before `--` and script arguments after it. Use check mode while reviewing formatting. A native test run writes a report when it finds tests. Choose a temporary path with `--save` when you need to keep an existing report or avoid touching the worktree.

If the launcher is unavailable and you have the Omi interpreter checkout, run `python shell.py` from that checkout with paths appropriate to its working directory. State which checks actually ran and report any version mismatch or runtime blocker.
