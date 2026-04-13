# bun-worker-sqlite-exit-repro

Minimal Bun crash reproduction for an intermittent segfault involving `Worker` and `bun:sqlite`.

## Reproduction

Run the repro once:

```bash
bun repro.js
```

Run it in a loop:

```bash
bun run-loop.js 100
```

Or:

```bash
bun run repro:loop 100
```

## Expected behavior

The script should exit cleanly every time.

## Actual behavior

On macOS and windows with Bun `1.3.12`, Bun intermittently crashes with:

```text
panic: Segmentation fault at address 0x0
```

## Notes

- No SQLite queries are required.
- `new Database(":memory:")` alone is enough.
- The crash has reproduced on macOS locally, on GitHub Actions `macos-latest` and `windows-2022`.
- The same repro passed on GitHub Actions `ubuntu-latest`.
