# Omi 2.0 native tests

[Documentation home](README.md) · [Language guide](Documentation.md) · [Linter](Linter.md)

Save suites in `.test.omi` files. `omi test` accepts a single test file or recursively discovers test files in a directory. Helpers can live in ordinary `.omi` modules and be imported by the suite.

## Suites and expectations

Save the following as `arithmetic.test.omi`.

```omi
suite "Arithmetic"
    before_each
        const base: int = 2
    end

    test "adds two values"
        expect base + 3 == 5 ~ "the sum should be five"
    end

    async test "awaits a result"
        async func square(value: int): int -> value * value
        const pending: future<int> = async square(base)
        expect (async pending) == 4
    end

    skip test "future case"
        expect false
    end
end
```

```bash
omi test arithmetic.test.omi --no-colors
omi test tests --fail-fast --json --save=results.json
```

`expect` passes when its expression is truthy. A failed expectation ends the test with the optional message after `~`. Parenthesize an awaited expression when comparing its result. A skipped test's body is parsed and listed in the report. Its body and per-test hooks are skipped at runtime. Suites can nest.

## Hooks

| Hook | Runs |
| --- | --- |
| `before` | Once at the start of the suite |
| `after` | At the end of the suite after its test loop |
| `before_each` | Before each active test declared directly in the suite |
| `after_each` | After each active test whose setup succeeded, including a failed test body |

Declare shared fixtures in `before` and per-test fixtures in `before_each`. A failing `before` is reported as a suite error and ends that suite. A failing `before_each` marks its test as failed and skips its body. A failing `after_each` marks an otherwise passing test as failed. Each nested suite manages its own hooks.

## Flags and reports

| Flag | Behavior |
| --- | --- |
| `--fail-fast` | Stop after a reported test or suite failure |
| `--json` | Print the report as JSON instead of the text progress and summary |
| `--save PATH`, `--save=PATH` | Set the JSON report file path |
| `--save` | Use the default report file path |
| `--no-colors` | Disable ANSI color output |

When tests are discovered, the runner writes JSON even with the default text output. The default names are `<name>-test.json` for `<name>.test.omi` and `<directory>-test.json` for a directory, relative to the working directory. Supply a save path to override the default. Keep test output separate from machine-readable stdout by avoiding stdout writes in tests when using `--json`.

For a direct file invocation, `@use failfast`, `@use json`, and `@use save as "report.json"` select the corresponding options. For a directory run, pass them on the command line.

The JSON report has `path`, `failfast`, `stopped_early`, `summary`, and `files`. The summary counts passed, failed, and skipped tests and gives duration in seconds. Each file entry includes its tests, suite errors, and any fatal error. Each test includes its suite path, description, status, duration, and optional error text.

Exit status is `0` for a successful run and `1` for failures or runner errors. A directory with no native test files returns `0` and reports zero discovered files. When discovery is required in CI, check that the report's `files` array is populated.
