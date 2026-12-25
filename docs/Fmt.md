<img src="/tool-logos/fmt.png" width="194" alt="">

# Omi Fmt

`omi fmt` normalizes indentation and spacing while preserving the source encoding.

## Format source

```bash
omi fmt app.omi
omi fmt src
```

Pass a source file or a directory. The formatter scans directories recursively for `.omi` and `.test.omi` files and rewrites files that need formatting.

## Check formatting

```bash
omi fmt src --check
```

`--check` prints the paths of files that need formatting and leaves them untouched. Use it to check formatting in CI.

| Exit status | Meaning |
| --- | --- |
| `0` | Formatting succeeded or all files passed the check |
| `1` | Invalid target, unreadable source, syntax error, or failed write |
| `2` | At least one file needs formatting in check mode |
