# AGENTS.md for Omi projects

`AGENTS.md` gives coding agents project instructions. Copy the contents of the block below into `AGENTS.md` at your repository root. Add your project's entry points, test paths, and conventions, or merge the template into your existing file.

For more examples and API details, see the [language guide](Documentation.md), [language specification](LanguageSpec.md), and [standard library](Modules.md).

````markdown
# Working with Omi

These instructions use Omi 2.0 syntax. Check the project's version with `omi --version`. Follow the project's existing layout and commands. Use the [Omi documentation](https://github.com/OmiLang/docs) for syntax details and standard-library signatures.

## Source and types

- Use `.omi` for source and `.test.omi` for native tests. Separate statements with newlines and close multiline blocks with `end`. Use a colon before a same-line control-flow body, as in `if ready: println("ready")`. Line comments start with `//`.
- Declare mutable bindings with `var name: T = value` and constants with `const name: T = value`. An uninitialized `var` still needs its type. Annotations are checked at runtime on declarations, assignments, arguments, and returns. Use a mutable binding for indexed assignment or in-place array operations such as `append`.
- Use `T?` for nullable values, `A | B` for unions, `[T]` for typed arrays, and `type User = {name: string}` for dictionary shapes. Nullable fields can be omitted. Dictionary keys are strings. Check optional keys with `in` or use `omi:dict`'s `get` with a fallback. Arrays start at index zero and slices exclude the end index.
- Write `func name(arg: T): R` with a body ending in `end`, or use `func name(arg: T): R -> expr` for a single expression. Use `arg: T = value` for default parameters and pass positional arguments before named arguments. Declare generics as `func<T>` and annotate callbacks with `call`. `void` permits a bare `return` or fallthrough. Use `null` or a nullable return type to return `null` explicitly.
- Use double-quoted strings. Interpolate a name with `~name` and an expression with `~(expr)`. Use `and`, `or`, `is`, and `isnt` for boolean operations and truth tests. `??` falls back on `null`. The conditional expression is `yes ~ condition ~ no`, and `^` is exponentiation.
- Use `for item in items` for arrays and `for i = start to stop` for a numeric range that excludes `stop`. The loop variable is bound in the current scope. An inline loop collects results into an array, and a multiline loop evaluates to `null`.
- Use `enum Result = {Ok(int), Failed(string)}` for tagged values. Construct a payload variant with `Ok(7)` and use `match` with `case Ok(value)` to extract the payload. The first matching case runs, and `case _` is the fallback.

```omi
func greet(name: string?): string
    const recipient: string = name ?? "world"
    return "Hello, ~recipient!"
end

println(greet(null))
```

## Imports, errors, and async

- Import standard modules with `@import "omi:json" as json` and local modules with `@import "relative/path" as alias`. Omit `.omi` from local paths. Imports resolve relative to the importing file and execute it. Access imported members and types as `alias.name` and `alias.Type`. Ordinary relative file paths resolve from the working directory. Use `omi:paths` and `paths.resource(path)` for files relative to the source.
- Raise a runtime error with `throw expr` and handle it with `try`, `catch err`, and optional `final`. Read the message from `err.msg`. Register cleanup with `defer` after acquiring a resource. Deferred expressions run in reverse order when the scope exits.
- Declare asynchronous functions with `async func`. Schedule a call with `async work()` to get a `future<T>`. Await it with `async pending` inside an async function, group, or test. Parenthesize it in comparisons, as in `(async pending) == expected`. Write a group header with a colon when it takes options or is nested inside an async scope, as in `async workers(timeout: 1):`.
- Keep type checks and async behavior enabled by default. When working with existing directives, remember that `@off types` disables runtime type checks, `@off async` makes scheduled calls return results directly, and `@off lint` skips the entry file's automatic lint pass. `@set` substitutes text on subsequent source lines before parsing.

## Verify changes

Run the relevant checks from the project root and substitute the project's paths.

```bash
omi fmt app.omi --check
omi lint app.omi --level=error
omi run app.omi --fail-fast
omi test tests
```

- Run `omi fmt` without `--check` to format changed files. `omi run` lints the entry file by default. `--fail-fast` stops execution on lint errors. Use `--no-lint` to diagnose runtime behavior separately. Pass script arguments after `--`.
- Write native tests with `suite`, `test`, and `expect`, closing suite and test blocks with `end`. `omi test` accepts a test file or discovers `.test.omi` files recursively. Check that the intended suites ran, since an empty directory can return success. The runner writes a JSON report, and `--save PATH` selects its location.
````
