# Migrate from Omi 1.6 to 2.0

[Documentation home](README.md)

Update annotations at declarations and function signatures, then update iterable loops and directives. Angle brackets still enclose generic arguments and generic parameter lists.

| Omi 1.6 | Omi 2.0 |
| --- | --- |
| `var<int> count = 0` | `var count: int = 0` |
| `const<string> title = "Omi"` | `const title: string = "Omi"` |
| `var[int](5) ids = []` | `var ids: [int](5) = []` |
| `var<array>(5) items = []` | `var items: array(5) = []` |
| `func<int> add(a<int>, b<int>) -> a + b` | `func add(a: int, b: int): int -> a + b` |
| `type User = {name<string>, age<int?>}` | `type User = {name: string, age: int?}` |
| `trait Named = {func<string> name(value<every>, prefix<string>)}` | `trait Named = {func name(value: every, prefix: string): string}` |
| `for item to items:` | `for item in items` for a multiline body |
| `@use notypes` | `@off types` |
| `@use noasync` | `@off async` |
| `@use nolint` | `@off lint` |
| `@use noecho` | `@off echo` |
| `@use module` | Remove the directive. Local modules need only a source file and an import alias |

A trailing colon remains valid on multiline control and test headers that accept an optional colon. Keep the colon when the body starts on the same line, as in `if count == 0: println("empty")`. The colon introducing a type annotation is required when you declare a type.

Prefer `--no-colors`, `--no-lint`, and `--fail-fast` in shell commands and CI. The older CLI spellings `--nocolors`, `--nolint`, and `--failfast` are still accepted. In source, `@use failfast` retains its existing spelling.

```bash
omi fmt src
omi lint src --level=error
omi test tests --fail-fast
```

See the [language guide](Documentation.md) for 2.0 syntax, [Fmt](Fmt.md) for formatting, and [Build](Build.md) for packaging executables.
