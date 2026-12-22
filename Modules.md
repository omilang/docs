# Omi 2.0 standard library

[Documentation home](README.md) · [Language guide](Documentation.md)

## Calling modules

Import a module with `@import "omi:name" as alias` and call its functions through the alias. The tables use square brackets around optional arguments. An ordinary call returns its result directly. Functions marked async-capable by the runtime, including blocking file and HTTP operations, can also run in the background.

```omi
@import "omi:time" as time

const stamp: float = time.now()
println(time.format(stamp))
```

## omi:system

Use `@import "omi:system" as system`. The module exposes the strings `system.platform` and `system.username`.

| Function | Behavior |
| --- | --- |
| `exec(command: string)` | Run through the system shell. Return stdout on success or stderr on failure, with trailing newlines stripped |
| `exec(command: [string])` | Run a nonempty argument vector directly. Return a dictionary with `stdout`, `stderr`, and integer `code` |
| `parse_args([positionals: dict], [options: dict], [flags: dict], [description: string])` | Parse script arguments and build a help screen |
| `stdout(value: every, [suffix: string])`, `stderr(value: every, [suffix: string])` | Write and flush the specified stream. Default suffix is a newline |
| `env(name: string)` | Get a process environment variable or an empty string when absent |
| `set_env(name: string, value: string)` | Set a process environment variable |
| `cwd()` | Get the process working directory |
| `args()` | Return the script arguments as an array of strings |
| `argv()` | Return the script or executable name followed by its arguments |
| `exit([code: int])` | Exit the process with the given status, defaulting to `0` |

For `parse_args()`, each declaration dictionary maps a name to its help text. Positionals are required and appear in declaration order. Options accept string values and default to `null`. Flags are booleans and default to `false`. Use the full flag or option spelling as its dictionary key. The parser accepts `-h` and `--help` and exits with status `2` on invalid arguments.

```omi
@import "omi:system" as system

const args: dict = system.parse_args(
    positionals={"name": "Name to greet"},
    options={"--prefix": "Greeting prefix"},
    flags={"--quiet": "Suppress the greeting"},
    description="Print a greeting."
)
if isnt args["--quiet"]
    const prefix: string = args["--prefix"] ?? "Hello"
    system.stdout("~prefix, ~(args.name)!")
end
```

If saved as `greet.omi`, run `omi run greet.omi --level=error -- Ada --prefix Hi` or `omi run greet.omi --level=error -- --help`. Use an argument array with `exec()` to pass values directly to a subprocess.

## omi:files

Use `@import "omi:files" as fs`. Annotate open handles as `fs.handle`.

| Function | Behavior |
| --- | --- |
| `cwd()` | Get the working directory |
| `mkdir(path: string, [parents: bool])` | Create a directory. `parents` defaults to `true` |
| `rm(path: string)`, `rmdir(path: string)` | Remove a file or recursively remove a directory |
| `list([path: string])` | List directory entries. The default is `"."` |
| `cp(src: string, dst: string)`, `mv(src: string, dst: string)` | Copy or move a file or directory |
| `size(path: string)` | Return the size of a regular file in bytes as an integer. Missing paths and other file types raise runtime errors |
| `open(path: string, [mode: string])` | Open a file. The default is `"r"` |
| `close(handle: fs.handle)` | Close a handle. Repeated close is allowed |
| `read(handle: fs.handle, [count: int])` | Read from an open handle. The default `-1` reads the remaining content |
| `write(handle: fs.handle, data: string)` | Write text and return the count reported by the stream |

Use `defer fs.close(handle)` after a successful open to close the handle when its scope exits.

## omi:paths

Use `@import "omi:paths" as paths`.

| Function | Behavior |
| --- | --- |
| `join(parts: [string])` | Join path components using the platform separator |
| `abs(path: string)` | Resolve an absolute path from the working directory |
| `resource(path: string)` | Resolve a relative path from the calling source file. In a built executable this locates bundled data when it was included with `--add-data`. In the interactive shell it uses the working directory |
| `exists(path: string)` | Test whether a path exists |
| `ext(path: string)`, `name(path: string)` | Return the extension with its leading dot, or the final path component, respectively |

## omi:time

Use `@import "omi:time" as time`. Timestamps are Unix seconds. Formatting and parsing use local time and default to `"%Y-%m-%d %H:%M:%S"`.

| Function | Behavior |
| --- | --- |
| `now()` | Return the current timestamp |
| `format(timestamp, [fmt: string])` | Render a timestamp as text |
| `parse(string: string, [fmt: string])` | Parse a date and time into a Unix timestamp |
| `sleep(seconds)` | Wait for the specified number of seconds |
| `timezone()` | Return the local timezone offset in hours |

## omi:math

Use `@import "omi:math" as math`. Constants are `pi`, `e`, and `inf`. Numeric arguments accept integers or floats, subject to the valid domain of each operation.

| Function | Behavior |
| --- | --- |
| `abs(n)`, `round(n)`, `floor(n)`, `ceil(n)` | Absolute value and rounding |
| `sqrt(n)`, `log(n, [base])`, `exp(n)` | Square root, logarithm, and exponential. The default logarithm is natural |
| `min(lst)`, `max(lst)` | Smallest or largest value in a nonempty numeric array |
| `random()`, `randint(a, b)`, `randfloat(a, b, [digits: int])` | Uniform float in `[0, 1)`, integer with inclusive endpoints, or float between the supplied bounds with optional rounding |
| `choice(lst: array)` | Random element of a nonempty array |

## omi:json

Use `@import "omi:json" as json`.

| Function | Behavior |
| --- | --- |
| `parse(text: string)` | Parse JSON text into an Omi value |
| `stringify(value: every, [indent: int])` | Serialize a value to JSON, optionally with indentation |
| `read(path: string)`, `write(path: string, value: every, [indent: int])` | Read or write a JSON file |
| `append(path: string, value: every)` | Append a value to a JSON array file |
| `exists(path: string)` | Check whether the file exists |

```omi
@import "omi:json" as json

const record: dict = json.parse("{\"ready\": true}")
println(json.stringify(record, 2))
```

## omi:http

Use `@import "omi:http" as http`. Request functions are async-capable, and responses have the annotation `http.req`.

| Function | Behavior |
| --- | --- |
| `get(url, [headers])`, `delete(url, [headers])` | Send a GET or DELETE request |
| `post(url, [body], [headers])`, `put(url, [body], [headers])`, `patch(url, [body], [headers])` | Send a request with an optional body |
| `request(method, url, [body], [headers])` | Send a custom HTTP request |
| `download(url, path)` | Write a response body to a file |
| `upload(url, path, [field_name])` | Upload a file as multipart form data. The default field name is `"file"` |

URLs, paths, methods, and field names are strings. Headers are dictionaries. The response exposes `status: int`, `text: string`, `headers: dict`, and `json()` to parse a JSON body. Read the status when the program needs to distinguish success from an HTTP error response.

## omi:txt

Use `@import "omi:txt" as txt`. Text operations default to UTF-8. Supply a different encoding by name when needed.

| Function | Behavior |
| --- | --- |
| `read(path, [encoding])` | Read the entire text file |
| `write(path, content, [encoding])`, `append(path, content, [encoding])` | Overwrite or append text |
| `lines(path, [encoding])` | Return an array of lines without their trailing newline |
| `write_lines(path, lines, [encoding])` | Write an array as lines |
| `size(path)`, `exists(path)` | Return the file size in bytes or check whether it exists |
| `backup(path)` | Create a timestamped backup and return its path |

## omi:string

Use `@import "omi:string" as str`. Text arguments are strings unless specified otherwise.

| Function | Behavior |
| --- | --- |
| `len(str)`, `slice(str, start, end)` | Count characters or extract a substring with an exclusive end |
| `split(str, delimiter)`, `join(list, delimiter)` | Split into an array of strings or join an array into text |
| `replace(str, old, new, [count])` | Replace matches. The default count `-1` replaces all |
| `trim(str)`, `trim_left(str)`, `trim_right(str)` | Strip surrounding, leading, or trailing whitespace |
| `upper(str)`, `lower(str)`, `reverse(str)` | Change case or reverse characters |
| `contains(str, substring)`, `starts_with(str, prefix)`, `ends_with(str, suffix)` | Test for a substring, prefix, or suffix |
| `index_of(str, substring)` | Return the first match index or `-1` |
| `format(template, values)` | Fill `{}` from an array or `{key}` from a dictionary |
| `repeat(str, count)` | Repeat text the specified number of times |
| `pad_left(str, length, [char])`, `pad_right(str, length, [char])` | Pad to a target length. The default padding character is a space |

## omi:dict

Use `@import "omi:dict" as maps`.

| Function | Behavior |
| --- | --- |
| `has(dict, key)` | Check whether a string key exists |
| `get(dict, key, [default])` | Return the value or the provided fallback, which defaults to `null` |
| `set(dict, key, value)` | Set a key and return the dictionary |
| `delete(dict, key)` | Delete a key and return whether it was present |
| `keys(dict)`, `values(dict)` | Return the keys or values as an array |

## omi:regex

Use `@import "omi:regex" as regex`. Patterns use Python's regular expression syntax.

| Function | Behavior |
| --- | --- |
| `test(str, pattern)` | Return whether there is a match anywhere in the input |
| `match(str, pattern)` | Return the first matching substring or `null` |
| `find_all(str, pattern)` | Return nonoverlapping matches |
| `replace(str, pattern, replacement)` | Replace matches |
| `split(str, pattern)` | Split the input at matches |

## omi:python

Use `@import "omi:python" as py`. `py.lib` describes a wrapped Python module or object. `py.number` describes `int | float`.

| Function | Behavior |
| --- | --- |
| `import(module_name: string)` | Import a Python module from the interpreter's environment |
| `call(lib: py.lib, member: string, ...args)` | Call a member and convert arguments and the result |
| `eval(code: string)` | Execute Python code and return the value of its final expression, or `null` |

Common scalars, arrays, and dictionaries convert between the two languages. Python tuples become Omi arrays and dictionary keys become strings. Other Python objects can be kept as wrappers. Python code runs with the interpreter process's permissions.

```omi
@import "omi:python" as py

const math: py.lib = py.import("math")
const result: py.number = py.call(math, "sqrt", 81)
println(result)
```

For executables, include dynamically imported libraries with [`--python-module`](CLI.md#build-an-executable).

## omi:color

Use `@import "omi:color" as color`. `supported` reports ANSI support. `enable()` and `disable()` toggle Omi's global color output.

| Group | Functions |
| --- | --- |
| Foreground | `red`, `green`, `yellow`, `blue`, `magenta`, `cyan`, `white`, `black` |
| Background | `bg_red`, `bg_green`, `bg_yellow`, `bg_blue`, `bg_magenta`, `bg_cyan`, `bg_white`, `bg_black` |
| Style | `bold`, `dim`, `italic`, `underline`, `blink`, `reverse`, `hidden`, `strikethrough` |
| Presets | `success`, `error`, `warning`, `info`, `question` |
| Other | `reset(text)`, `clear()`, `rgb(text, r, g, b)`, `bg_rgb(text, r, g, b)` |

Color, style, and preset functions take text and return formatted text. Uppercase constants expose the corresponding ANSI sequences. Use `--no-colors` to disable ANSI output from the CLI.

## omi:log

Use `@import "omi:log" as log`.

| Function | Behavior |
| --- | --- |
| `debug([message])`, `info([message])`, `warning([message])`, `error([message])`, `critical([message])` | Emit a log at the named level |
| `set_level(level)` | Set the minimum level. The default is `"INFO"` |
| `set_file(path, [mode])` | Write logs to a file in append or write mode |
| `rotate([max_size], [backup_count])` | Enable rotating logs. Defaults are `"10MB"` and `5` backups |
| `with_context(data: dict)` | Merge fields into the shared logging context |
| `json_mode()` | Write logs in JSON format |
| `trace()` | Log the source location and return trace information |
