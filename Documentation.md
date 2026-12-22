# Omi 2.0 language guide

[Documentation home](README.md) · [Language specification](LanguageSpec.md) · [Standard library](Modules.md)

## Declarations

Use `var` for a binding you intend to change and `const` for a binding you initialize once. In Omi 2.0 the type follows the name. An uninitialized `var` still needs its annotation when type checking is enabled.

```omi
var count: int
count = 0

const name: string = "Omi"
count += 1
println("~name count: ~count")
```

Source statements are separated by newlines. Write line comments with `//` and block comments between `/{` and `}/`. A multiline body begins on the next line, can omit the header's final colon, and closes with `end`. Indentation makes nesting readable. Inside calls, parenthesized expressions, arrays, and dictionaries, expressions can span multiple lines.

| Annotation | Values it describes |
| --- | --- |
| `int`, `float` | Integers and floating-point values |
| `bool` | `true` or `false` |
| `string` | Text |
| `array`, `[T]` | Arrays, optionally with an element type |
| `dict` | Dictionaries |
| `call` | Callable values, including functions |
| `future<T>` | An asynchronous result |
| `null` | The explicit absence value `null` |
| `void` | A function return with no value |
| `every` | An unrestricted value |

Use `int | float` where either number type is valid. `T?` includes `null` in the accepted types. The runtime validates annotations on declarations, assignments, arguments, and returns. `@off types` disables the checks from the point the directive runs.

## Expressions and operators

| Operators | Behavior |
| --- | --- |
| `+`, `-`, `*`, `/`, `%`, `^` | Arithmetic, including remainder and exponentiation |
| `==`, `!=`, `<`, `>`, `<=`, `>=` | Equality and ordering |
| `and`, `or`, `is`, `isnt` | Boolean conjunction and disjunction. Prefix `is` and `isnt` test truthiness and falsiness |
| `in` | Membership in an array, substring search in a string, or key lookup in a dictionary |
| `+=`, `-=`, `*=`, `/=`, `%=` | Compute and assign to a variable or indexed element |
| `++`, `--` | Increment or decrement a numeric variable or indexed element |
| `a ~ condition ~ b` | Evaluate the selected branch |
| `value ?? fallback` | Evaluate the fallback when the left value is `null` |

Prefix increment or decrement yields the updated value. Postfix yields the previous value. Use parentheses to make the order of combined operations explicit.

```omi
var score: int = 2
println(score++)               // 2
println(++score)               // 4
println("pass" ~ score >= 3 ~ "retry")
const note: string? = null
println(note ?? "No note")
```

## Control flow

### Conditions

Use `if`, optional `elif` branches, and an optional `else` branch. A same-line branch needs a colon. An entirely inline conditional can be used as an expression.

```omi
const stock: int = 2
if stock == 0
    println("sold out")
elif stock < 3
    println("low stock")
else
    println("available")
end

const label: string = if stock > 0: "in stock" else: "sold out"
println(label)
```

### Loops

Numeric loops use an exclusive upper bound and default to a step of `1`. Use a negative step for a descending range. Iterable loops visit array elements in order.

```omi
for index = 1 to 5 step 2
    println(index)             // 1, then 3
end

const lengths: [int] = for word in ["one", "four"]: len(word)
println(lengths)              // 3, 4

var remaining: int = 2
while remaining > 0
    remaining -= 1
end
```

An inline loop collects the values of its body into an array. `continue` skips the rest of the current iteration, and `break` exits the loop.

### Errors and cleanup

`throw` turns its argument into a runtime error message. A `catch` block receives an error dictionary with `type`, `msg`, `trace`, `file`, `line`, and `column`. An optional `final` block runs after the other clauses, including when a runtime error propagates. The entry source must parse before it can execute any `try` block.

```omi
try
    throw "invalid input"
catch err
    println(err.msg)
final
    println("finished")
end
```

Use `defer` to queue a call for cleanup. Deferred work runs in reverse order when its enclosing scope exits. A loop body's defers run when that iteration exits.

```omi
@import "omi:files" as fs

func read_text(path: string): string
    const handle: fs.handle = fs.open(path)
    defer fs.close(handle)
    return fs.read(handle)
end
```

### Pattern matching

`match` checks cases in order. Patterns can compare literal values or unpack enum variants. Use `_` as a fallback. The 2.0 linter can flag a valid enum constructor as undefined, so the example skips the automatic lint pass.

```omi
@off lint

enum Result = {
    Ok(int),
    Failed(string)
}

const result: Result = Ok(7)
match result
    case Ok(value): println(value)
    case Failed(message): println(message)
    case _: println("unknown")
end
```

## Functions

Declare parameters as `name: Type` and put the return annotation after the closing parenthesis. A block body ends with `end`. The arrow form evaluates an expression and returns it.

```omi
func add(a: int, b: int = 1): int
    return a + b
end

func<T> identity(value: T): T -> value
const double: call = func(value: int): int -> value * 2

func apply(f: call, value: int): int -> f(value)

println(add(4))
println(add(b = 2, a = 4))
println(identity(apply(double, 4)))
```

Supply positional arguments before named arguments. A function annotated `void` can fall through or use bare `return`. To return explicit absence, annotate the result as `null` or a nullable type and use `return null`.

## Async functions and groups

Prefix the declaration with `async` to define an asynchronous function. Use `async function_call(...)` to schedule work and `async future_expression` to await the resulting value. Awaiting is available in async functions, async groups, and async tests.

```omi
async func compute(value: int): int
    return value * 2
end

async workers(timeout: 1):
    const pending: future<int> = async compute(21)
    const answer: int = async pending
    println(answer)
end
```

A named group collects work scheduled in its body. The optional timeout is measured in seconds. Use a colon after a group header with parameters or when declaring a group inside an async scope. Use `cancel(future)` or `cancel(workers)` to request cancellation. An ordinary call to a standard-library function gives you its result directly. Many blocking I/O functions also support scheduling with `async`. See [module calls](Modules.md#calling-modules) for import and call syntax.

The runtime drains pending tasks on successful completion. With `@off async`, scheduled work runs synchronously. A scheduled call then yields the direct result, so annotate the result with its ordinary type and use it directly in that mode.

## Arrays and dictionaries

Arrays use square brackets. Indexing starts at zero, negative indexes count from the end, and a slice excludes its ending index. Use `[T]` to constrain element types. A bound such as `[int](5)` allows at most five elements.

```omi
var ids: [int](5) = [10, 20, 30]
ids[1] += 5
append(ids, 40)
println(ids[-1])
println(ids[1:3])
```

`arr + value` appends an element, `arr - index` drops an element, `arr * other` concatenates, and `arr / index` retrieves an element. Built-in mutators such as `append` and `sort` operate in place on mutable arrays.

Dictionaries use string keys. Dot notation accesses identifier-like keys and brackets accept a string expression. For keys that may be absent, use `in` or [`omi:dict.get`](Modules.md#omidict) with a fallback.

```omi
@import "omi:dict" as maps

var person: dict = {"name": "Ada", "age": 31}
person["age"] += 1
println(person.name)
println(maps.get(person, "city", "unknown"))
```

## Strings

Use double quotes. Escape a newline with `\n`, a tab with `\t`, a quote with `\"`, and a backslash with `\\`. Write `~name` to interpolate a simple name and `~(expression)` for a member access, call, or calculation. Use `\~` for a literal tilde.

```omi
const word: string = "Omi"
println("~word has ~(len(word)) characters")
println(word[0])
println(word[1:])
```

## Type aliases and traits

A `type` alias can name a union, a generic type, or a structured dictionary. Use a string literal as a type when a field or value must equal that text. A structured dictionary checks its field types and required keys, with nullable fields allowed to be absent.

```omi
type Status = "ready" | "waiting"
type Job = {
    name: string,
    status: Status,
    details: {priority: int},
    note: string?
}

trait Described = {
    func describe(value: Job, suffix: string): string
}

func describe(value: Job, suffix: string): string -> value.name + suffix

const job: Job = {
    "name": "compile",
    "status": "ready",
    "details": {"priority": 1}
}
const described: Described = job
println(describe(described, "!"))
```

A trait describes function signatures. The runtime checks structural conformance when a value is used with the trait annotation. Use `enum` for tagged variants and `case Variant(value)` to capture a variant's payload.

## Imports and directives

`@import "omi:module" as alias` loads a standard-library module. For a local file, give a path without its `.omi` suffix, relative to the importing file. Use the alias for declarations and exported types, as in `models.User`. The imported file runs when the directive executes.

Save these two snippets as separate files in the same directory.

**`models.omi`**

```omi
type User = {name: string}
const guest: User = {"name": "Guest"}
```

**`app.omi`**

```omi
@import "models" as models
const user: models.User = models.guest
println(user.name)
```

| Directive | Effect |
| --- | --- |
| `@off types` | Disable runtime type checks |
| `@off async` | Run asynchronous calls synchronously |
| `@off echo` | Suppress built-in program echo |
| `@off lint` | Skip the entry file's automatic lint pass under `omi run` |
| `@use debug` | Print the evaluated result |
| `@use eval` | Enable `eval(code)` |
| `@use json`, `@use fix`, `@use failfast` | Set options for applicable [lint](Linter.md) and [test](Tests.md) commands |
| `@use level as error`, `@use rules as "rule-a,rule-b"`, `@use config as "./.omilint"` | Select lint options |
| `@use save as "report.json"` | Set the report path when invoking one native test file |
| `@set NAME as 2` | Substitute a literal for later occurrences of `NAME` in code |
| `@set module.Name as LocalName` | Use a short name for a qualified member or type |

`@set` substitutions happen before parsing and affect subsequent source lines. Use a constant or type alias for ordinary reusable values and types.

## Built-in functions

| Group | Functions |
| --- | --- |
| Output | `print(value)` writes without a newline. `println(value, [end])` appends a newline by default. `output(...values)` uses spaces between values. `reprint(value)` returns a string |
| Input and terminal | `input([prompt])` reads a line. Its default prompt is `">>> "`. `clear()` and `cls()` clear the terminal |
| Type and conversion | `typeof`, `is_num`, `is_int`, `is_float`, `is_bool`, `is_str`, `is_array`, `is_list`, `is_dict`, `is_func`, `is_null`, `to_string`, `to_int`, `to_float`, `to_bool` |
| Array mutation | `append(array, value)`, `extend(array, other)`, `insert(array, index, value)`, `pop(array, index)`, `remove(array, value)`, `reverse(array)`, `sort(array)` |
| Queries and constructors | `len(value)`, `contains(array, value)`, `index_of(array, value)`, `slice(array, start, end)`, `range(stop)`, `range(start, stop, [step])` |
| Runtime | `cancel(target)` requests cancellation. `eval(code)` evaluates Omi source when enabled with `@use eval` |

For file I/O, JSON, HTTP, logging, and Python interop, use the [standard library](Modules.md).
