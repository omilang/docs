# Quick start

[Documentation home](README.md)

## Install Omi 2.0

Use Python 3.11 or newer. Once the 2.0.0 package is available on PyPI, install it and check the launcher.

```bash
python -m pip install omilang==2.0.0
omi --version
```

The version line should read `Omi 2.0.0`. From a checkout of the Omi 2.0 source, use `python -m pip install -e .` to install the checkout or run `python shell.py` from the repository root in place of `omi`.

The GitHub release workflow publishes a Linux amd64 container tagged with the release version. With Docker installed, mount the directory containing your program at `/app`.

```bash
docker run --rm -v "$PWD:/app" ghcr.io/omilang/omi:2.0.0 run hello.omi
```

To start the interactive shell, run `omi` locally or `docker run --rm -it ghcr.io/omilang/omi:2.0.0`.

## Run a program

Save the following as `hello.omi`.

```omi
func greet(name: string): string
    return "Hello, ~name!"
end

println(greet("world"))
```

```bash
omi run hello.omi
omi lint hello.omi --level=error
omi fmt hello.omi
```

The first command prints `Hello, world!`. The linter checks the source, and the formatter writes the formatted source back to the file. See the [language guide](Documentation.md) for more examples and the [CLI reference](CLI.md) for check mode and executable builds.

## Check a release

The Omi source repository includes [tools/release-check.omi](https://github.com/OmiLang/Omi/blob/2.0.0/tools/release-check.omi). Run it from the Omi checkout with the expected version, the VS Code extension manifest, and the directory containing the release artifacts. Adjust the paths to your checkout.

```bash
omi run tools/release-check.omi -- 2.0.0 ../VSCode-Extension/package.json dist
```

The checker compares the CLI version and the manifest version with `2.0.0`. It also checks that `omilang-2.0.0-py3-none-any.whl`, `omilang-2.0.0.tar.gz`, and `omilang-2.0.0.vsix` are present and nonempty. The JSON report goes to stdout. Exit status `0` means the checks passed, `1` means a check failed, and `2` means the version or arguments were invalid. Pass `--cli /path/to/omi` after the script arguments to select a different launcher.

Omi can package the checker as a single executable on Linux or Windows. The checker still launches an external Omi CLI to verify its version.

```bash
python -m pip install 'omilang[build]==2.0.0'
omi build tools/release-check.omi -o dist/release-check
./dist/release-check 2.0.0 ../VSCode-Extension/package.json dist
```

On Windows the output has an `.exe` suffix. See [building executables](CLI.md#build-an-executable) for project roots, resource files, and Python imports.
