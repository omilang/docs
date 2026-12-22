# Omi 2.0 language specification

[Documentation home](README.md) · [Examples and language guide](Documentation.md)

## Source files

The interpreter reads `.omi` source. Native test syntax is available in `.test.omi` files. Files are decoded as UTF-8 with an optional BOM, with CP1251 as a fallback. Preprocessing applies `@set` substitutions, the lexer tokenizes the result, the parser constructs an AST, and the interpreter evaluates it. The CLI can run a separate lint pass before evaluation.

Statements are separated by line breaks. Parenthesized expressions, argument lists, and collection literals can continue across lines. Line comments begin with `//`. Block comments begin with `/{` and end with `}/`. Strings are double-quoted and support `~name` and `~(expr)` interpolation.

## Declarations and types

The declaration forms are `var name: T`, `var name: T = expr`, and `const name: T = expr`. A constant requires an initializer and cannot be reassigned. Indexed assignments and built-in array mutators check whether their target is mutable.

Types are checked at runtime. Primitive annotations include `int`, `float`, `bool`, `string`, `array`, `dict`, `call`, `null`, `void`, and `every`. `future<T>` describes an asynchronous result. Some modules export qualified annotations such as `fs.handle`, `http.req`, and `py.lib`.

- `A | B` accepts either type, and `T?` includes `null`.
- `[T]` describes an array of elements of type `T`. `[T](n)` adds a positive maximum size to a variable annotation.
- `type Name = ...` declares a reusable type alias. Generic arguments use `Name<T, U>`.
- `type Name = {field: T}` describes a dictionary with typed fields. Nullable fields can be omitted. Other fields must be present.
- `enum Name = {Variant, WithValue(T)}` declares tags and, for payload variants, constructors.
- `trait Name = {func method(self: T, arg: U): R}` describes matching function signatures.

## Functions and scope

A block function has the form `func name(arg: T): R`, followed by its body and `end`. The arrow form is `func name(arg: T): R -> expr`. Anonymous forms omit the name. Generic parameters follow `func`, as in `func<T> identity(value: T): T -> value`.

Parameters may have defaults, and calls accept positional arguments followed by named arguments. `void` functions can fall through or use bare `return`. An explicit `null` return requires an annotation that admits `null`.

Functions, imported files, test suites and cases, exception clauses, and match cases have their own symbol tables. They can look up declarations in enclosing symbol tables. A new local name can shadow an enclosing name. The loop variable is bound in the current scope. Exception bindings and match captures are available in their respective clauses.

## Operators and control flow

Operators are listed below from tighter to looser binding. Use parentheses for explicit grouping.

| Group | Operators |
| --- | --- |
| Access and call | Member access, indexing, slicing, calls, and postfix `++` and `--` |
| Arithmetic | Exponentiation `^`, unary signs, then `*` `/` `%`, then `+` `-` |
| Comparison | `==`, `!=`, `<`, `>`, `<=`, `>=`, `in`, with prefix truth tests `is` and `isnt` |
| Boolean | `and`, `or` |
| Selection | `??` and `true_value ~ condition ~ false_value` |

Prefix `++` and `--` yield the new value and postfix forms yield the original value. `+=`, `-=`, `*=`, `/=`, and `%=` combine the corresponding operation with assignment.

`if`, `elif`, and `else` select a branch. `for n = start to stop step step_value` excludes `stop`, and omitting `step` uses one. `for item in array` iterates through an array. A `while` loop continues while its condition is truthy. Inline loops collect body results, while multiline loops evaluate to `null`.

Most multiline block headers accept an optional final colon. Same-line bodies use a colon separator. Multiline blocks close with `end`. An async group header with a parameter list or inside an async scope requires its final colon.

`match expr` checks `case` clauses in source order. The first matching clause runs. A payload pattern such as `case Ok(value)` binds the payload, and `case _` matches any value.

## Errors and cleanup

Lexing and parsing errors stop the current source before evaluation. Runtime failures propagate through the current call chain. `try` introduces a protected block, `catch name` receives the error dictionary, and optional `final` runs after the other clauses. A failure from `final` takes precedence over an earlier failure. `throw expr` creates an error using the expression's text.

`defer expr` queues work on the current defer scope. Registered expressions execute in reverse registration order on exit, including when a return, jump, or failure leaves the scope.

## Imports and directives

`@import "omi:name" as alias` resolves a built-in module. `@import "relative/path" as alias` looks for a local file with `.omi` appended, relative to the importing source. The interpreter evaluates the file at import time and exposes its declarations under the alias. Imported type names use the same qualification syntax.

`@set` performs source substitutions on later lines and can introduce a local name for a qualified type. `@use eval` enables Omi source evaluation with `eval()`. `@use debug` exposes the evaluated result in run mode. Other `@use` directives configure the CLI's [lint](Linter.md) and [test](Tests.md) actions.

`@off types`, `@off async`, and `@off echo` disable features when evaluated and apply for the remainder of the run. `@off lint` is read by `omi run` before the automatic lint pass.

## Async execution

An async user function is called as `async f(args)`. The call produces a future. An async-capable standard-library function also accepts that form and can be called synchronously without it.

`async future_expression` waits for a future in an async function, async group, or async test. A group named with `async name` registers future values scheduled within it and can be supplied to `cancel()`. The `timeout` group option takes seconds. At the end of a successful run the interpreter drains pending tasks.

With `@off async`, a scheduled call runs synchronously and returns the ordinary result. Awaiting a value is disabled.
