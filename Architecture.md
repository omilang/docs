# Omi 2.0 architecture

[Documentation home](README.md) · [Language specification](LanguageSpec.md) · [Omi source](https://github.com/OmiLang/Omi/tree/2.0.0)

Omi runs on Python 3.11 or newer. The runtime has no third-party dependencies. The optional executable builder uses PyInstaller.

## Execution

```mermaid
flowchart LR
    File[Source file] --> Loader[Source loader]
    Loader --> Preprocessor[Preprocessor]
    Preprocessor --> Lexer[Lexer]
    Lexer --> Parser[Parser]
    Parser --> AST[AST]
    AST --> Interpreter[Interpreter]
    AST --> Linter[Linter]
    Interpreter --> Result[Runtime result]
```

1. `shell.py` dispatches the CLI and implements the interactive shell. For `run` it loads the entry file, reads pre-run lint options, and calls `src/run/run.py`.
2. `src/run/source.py` handles file decoding and local import path resolution. `src/preprocessor.py` applies `@set` substitutions before lexing.
3. `src/main/lexer.py` produces source-positioned tokens. `src/main/parser/` builds the AST from those tokens and records layout information used by the formatter.
4. `src/main/interpret.py` dispatches to node visitors. Visitors operate on Omi values and a `Context` with a `SymbolTable`. They propagate values, errors, returns, breaks, continues, and exceptions through `RTResult`.
5. Async handling drains pending tasks before a successful run returns. The runner tears down the event loop and returns the result or diagnostic to the caller.

## Source layout

| Path in the Omi repository | Role |
| --- | --- |
| `shell.py`, `src/var/constant.py` | Launcher, CLI dispatch, help text, and runtime version |
| `src/preprocessor.py`, `src/main/lexer.py`, `src/main/parser/` | Source substitutions, tokenization, syntax, and block layout |
| `src/nodes/` | AST node definitions |
| `src/main/interpret.py`, `src/main/interpreter/` | Evaluation dispatch and visitors for expressions, functions, control flow, imports, and tests |
| `src/run/context.py`, `src/main/symboltable.py`, `src/run/runtime.py` | Execution contexts, bindings, and control flow results |
| `src/run/typecheck.py`, `src/var/type_system.py` | Runtime type checking and concrete type names |
| `src/values/` | Runtime values, functions, futures, and conversion helpers |
| `src/stdlib/`, `src/var/builtin.py` | Module implementations and the built-in module registry |
| `src/error/`, `src/position.py`, `src/arrow.py` | Diagnostics, source positions, and annotated excerpts |
| `src/linter/` | Static analysis, config, reporting, and fixes |
| `src/formatter.py`, `src/run/format_runner.py` | Formatting and file-level check/write behavior |
| `src/run/test_runner.py` | Test discovery, suite execution, and report serialization |
| `src/run/build.py`, `src/run/built_app.py` | Dependency collection, executable assembly, and bundled launcher |
| `tests/`, `tools/release-check.omi` | Native syntax suites and release checker |

## Types and modules

The parser turns annotations into dedicated AST nodes. Runtime checks resolve named aliases, type parameters, enum variants, and traits through the symbol table. Array and dictionary values carry annotation information for applicable mutation checks. `@off types` changes the runtime checks from the point at which the interpreter evaluates it.

A built-in import uses the factory registered for its `omi:` namespace. A local import locates the file relative to the importing source, preprocesses and parses it, then evaluates it with a new symbol table parented to the caller's table. The returned module value exposes its own declarations through the alias. Named types and traits are registered with qualified names for annotation lookup.

## Asynchronous execution

`src/main/interpreter/functions_async.py` distinguishes calls and await expressions. Async user functions schedule deferred Omi evaluation through a future. Async-capable host functions can use the event loop's worker threads for blocking Python work. Groups track futures and apply a timeout when configured. `src/run/async_runtime.py` manages the event loop and pending work.

## Tooling

- The linter reads configuration and shares the preprocessor, lexer, and parser with the runtime. It analyzes the AST and source text and can apply eligible edits to the source before execution.
- The formatter uses token and block layout information to preserve language structure while normalizing whitespace. Its CLI writes updates through temporary files and in check mode outputs the paths that would change.
- The test runner parses test sources using the native DSL, creates per-file and per-test execution contexts, and collects events and errors for text and JSON reports.
- The builder parses the entry file and recursively collects local imports. It stages the sources and requested data under the project root and asks PyInstaller to package the bundled launcher. The launcher loads the staged entry and passes through its arguments.

From the Omi repository, use the commands below to check interpreter behavior. The native runner and the Python release checker exercise separate entry points.

```bash
python shell.py run example.omi --no-lint
python shell.py test tests
python shell.py lint tests --level=error
python tests/run_release_check.py
```

The Python release checker requires an installed `omi` on PATH. The documentation itself lives in the separate docs repository.
