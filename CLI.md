# Command-line tools

[Documentation home](README.md)

| Command | Purpose |
| --- | --- |
| `omi` | Start the interactive shell |
| `omi run app.omi [flags] [--] [args...]` | Execute a script with optional arguments |
| `omi lint <file.omi\|directory> [flags]` | Run [static analysis](Linter.md) |
| `omi test <file.test.omi\|directory> [flags]` | Run [native tests](Tests.md) |
| `omi fmt <file.omi\|directory> [--check]` | Format source or check formatting |
| `omi build app.omi -o <output> [options]` | Package a standalone executable |

Use `omi --version` (`-v`) or `omi --help` (`-h`) for version and usage. `--debug` (`-d`) prints the evaluated result after a successful run. `--no-colors` disables Omi's ANSI color output. The CLI still accepts `--nocolors`, `--nolint`, and `--failfast` for their corresponding flags.

## Run a script

```bash
omi run app.omi
omi run app.omi --no-lint
omi run app.omi --level=error --fail-fast -- alice --verbose
```

After the script path, put Omi flags first. `--` passes every following token to the script, including names such as `--help`. The [system module](Modules.md#omisystem) exposes these arguments through `args()`, `argv()`, and `parse_args()`.

`run` lints the entry file by default. Lint errors are reported and execution proceeds unless `--fail-fast` is active. `--no-lint` skips this check for one invocation. A standalone `@off lint` directive in the entry file skips it for that source. A successful run returns `0`, an uncaught error returns `1`, and `system.exit(code)` can set an explicit status.

In the interactive shell, enter expressions or use `run` and `test` without the `omi` prefix. Press Ctrl+C to exit the shell.

## Format source

```bash
omi fmt app.omi
omi fmt src
omi fmt src --check
```

A directory is scanned recursively for `.omi` and `.test.omi` files. Formatting normalizes indentation and spacing and retains the source encoding. By default it rewrites files that need formatting. `--check` prints their paths without writing them, so it can be used as a CI check.

| Exit status | Meaning |
| --- | --- |
| `0` | Formatting succeeded or all files passed the check |
| `1` | Invalid target, unreadable source, syntax error, or failed write |
| `2` | At least one file needs formatting in check mode |

## Build an executable

Install the build extra on the target platform. Omi uses PyInstaller to produce a single executable on Linux or Windows. The resulting program bundles Python, the Omi runtime, the entry source, and its local imports.

```bash
python -m pip install 'omilang[build]==2.0.0'
omi build app.omi -o dist/app
./dist/app --help
```

The last command passes `--help` to the bundled program. It shows a help screen if the program uses `system.parse_args()`. On Windows, run `dist\app.exe` and use the Windows shell's quoting rules for installation.

| Option | Meaning |
| --- | --- |
| `-o PATH`, `--output PATH` | Required output file. Windows appends `.exe` when needed |
| `--project-root DIR` | Root for bundled files. Defaults to the entry file's directory |
| `--add-data PATH` | Bundle a file or directory under the project root. Repeat for multiple paths |
| `--python-module NAME` | Include a Python module or package imported dynamically via `omi:python`. Repeat as needed |
| `--icon PATH` | Use an existing `.ico` or `.png` file. Omi uses its build icon by default. Windows embeds the executable icon, and Linux includes the icon as bundle data |

The builder follows literal local `@import` directives recursively. Local imports must use relative paths and resolve inside the project root. Python dependencies named by `--python-module` must be available in the build environment.

For a file beside your source, resolve its path using `paths.resource()`. The same call resolves a bundled copy in the executable. Ordinary relative filesystem paths resolve from the process working directory.

```omi
@import "omi:paths" as paths
@import "omi:txt" as txt

println(txt.read(paths.resource("assets/message.txt")))
```

With this script at the project root and the text file at `assets/message.txt`, build with the following command.

```bash
omi build app.omi -o dist/app --add-data assets
```

The bundled launcher passes command-line arguments directly to the script and runs it without the CLI's pre-run lint pass. Run `omi lint app.omi --level=error` to check the entry file before packaging.
