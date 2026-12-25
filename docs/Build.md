<img src="/tool-logos/build.png" width="219" alt="">

# Omi Build

`omi build` packages an Omi script as a standalone executable.

## Build an executable

Install the build extra on the target platform. Omi uses PyInstaller to produce a single executable on Linux or Windows. The resulting program bundles Python, the Omi runtime, the entry source, and its local imports.

```bash
python -m pip install 'omilang[build]==2.0.0'
omi build app.omi -o dist/app
./dist/app --help
```

The last command passes `--help` to the bundled program. It shows a help screen if the program uses `system.parse_args()`. On Windows, run `dist\app.exe` and use the Windows shell's quoting rules for installation.

## Options

| Option | Meaning |
| --- | --- |
| `-o PATH`, `--output PATH` | Required output file. Windows appends `.exe` when needed |
| `--project-root DIR` | Root for bundled files. Defaults to the entry file's directory |
| `--add-data PATH` | Bundle a file or directory under the project root. Repeat for multiple paths |
| `--python-module NAME` | Include a Python module or package imported dynamically via `omi:python`. Repeat as needed |
| `--icon PATH` | Use an existing `.ico` or `.png` file. Omi uses its build icon by default. Windows embeds the executable icon, and Linux includes the icon as bundle data |

The builder follows literal local `@import` directives recursively. Local imports must use relative paths and resolve inside the project root. Python dependencies named by `--python-module` must be available in the build environment.

## Bundle resource files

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
