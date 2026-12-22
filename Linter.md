# Omi 2.0 linter

[Documentation home](README.md) · [Command-line tools](CLI.md)

`omi lint` performs static analysis without evaluating the program. It accepts a file or recursively scans a directory for Omi source and native test files.

```bash
omi lint src --level=error
omi lint app.omi --json
omi lint src --config=./project.omilint
omi lint app.omi --rules=unused-import,prefer-const --fix
```

| Flag | Behavior |
| --- | --- |
| `--level=error` | Select errors only. The default `warning` and accepted values `style` and `security` keep all selected severity categories in 2.0.0 |
| `--rules=rule1,rule2` | Select diagnostic rules. Lexing and parsing errors are reported independently |
| `--config=PATH`, `--config PATH` | Use a particular configuration file or directory |
| `--json` | Write the report as JSON |
| `--fix` | Write available fixes to source files |
| `--no-colors` | Disable ANSI color output |

## Lint before execution

`omi run` lints its entry file and prints a compact report when it finds issues. By default execution proceeds after reporting. Use `omi run app.omi --fail-fast` to stop before evaluation if the report contains an error. When `--fix` produces edits, the run uses the updated source. Standalone `omi lint` uses its own exit status and processes the full target even with `--fail-fast`.

Skip the automatic pass with `omi run app.omi --no-lint` or put `@off lint` on its own line in the entry source. An explicit `omi lint` invocation still checks that file.

The source directives below are read for a direct file invocation. When linting a directory, pass options on the command line or use lint configuration files.

| Directive | Corresponding option |
| --- | --- |
| `@use json` | `--json` |
| `@use fix` | `--fix` |
| `@use failfast` | `--fail-fast` |
| `@use level as error` | `--level=error` |
| `@use rules as "undefined-var,unused-var"` | `--rules=undefined-var,unused-var` |
| `@use config as "./project.omilint"` | `--config=./project.omilint` |

Explicit CLI values for level, rules, and config take precedence over the corresponding directives.

## Configuration

Save an INI-style file as `.omilint` or with a name ending in `.omilint`. Without an explicit path, the linter checks the source file's directory for `.omilint` first and then for other matching files in that directory. Passing a directory to `--config` loads its `.omilint`. Explicit relative config paths resolve from the working directory.

```ini
[general]
level = warning
max_line_length = 100

[rules]
no-shadow = false

[auto-fix]
enabled = true
rules = unused-import, prefer-const, trailing-whitespace
```

`max_line_length` defaults to 120. A rule set to `false` is disabled. Listing any enabled rules makes the enabled names an allowlist. Severity strings in `[rules]` enable a rule at its built-in severity in 2.0.0. A nonempty CLI `--rules` takes precedence over that selection. The `[auto-fix]` section can disable fixes or limit which rules may apply them when `--fix` is requested. Run `omi fmt` for general formatting.

## Diagnostics

| Severity | Rules |
| --- | --- |
| Error | `syntax-error`, `undefined-var`, `type-mismatch`, `const-reassign`, `missing-return`, `invalid-import`, `duplicate-param`, `unreachable-code` |
| Warning | `unused-var`, `unused-import`, `prefer-const`, `no-shadow`, `prefer-nullable` |
| Style | `max-line-length`, `trailing-whitespace`, `spacing-operators`, `empty-lines` |
| Security | `eval-usage`, `unsafe-import`, `hardcoded-secret`, `division-by-zero-risk` |

The text report shows file locations, rule identifiers, messages, and hints when available. The JSON report contains `files`, `issues`, and `summary`. An issue includes its level, source location, and whether a fix is available. The report describes the issues found during analysis, including those for which the command writes a fix.

| Standalone exit status | Meaning |
| --- | --- |
| `0` | No reported issues |
| `1` | At least one error or a failed invocation |
| `2` | Warnings, style, or security diagnostics only |
