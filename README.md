# kiwif-uuid-v5-tool

Lint-style uuid v5 checks for UUIDs and IDs, implemented in TypeScript with zero dependencies.

Uuid v5 checks for UUIDs and IDs (typescript, single file, no dependencies)


## Documentation

- [Usage guide](./USAGE.md): commands, flags and exit codes
- [Design notes](./DESIGN.md): scope and the decisions behind the output format
- [FAQ](./FAQ.md): common questions about uuid v5
- [Changelog](./CHANGELOG.md): what changed in each release
- [Examples](./EXAMPLES.md): sample inputs and the reports they produce
- [Releases](https://github.com/tahuq/kiwif-uuid-v5-tool/releases) and [wiki](https://github.com/tahuq/kiwif-uuid-v5-tool/wiki)

## The problem

What goes wrong in practice: byte order of UUIDs differs in some Microsoft formats; and separately, the nil UUID (all zeros) often slips through validation.

## Setup

```sh
npm install github:tahuq/kiwif-uuid-v5-tool
```

Zero dependencies; requires Node 20 or newer.

## Quick start

```sh
npx kiwif-uuid-v5-tool sample.uuid
```

From code:

```ts
import { run } from "./index";

process.exitCode = run(["--stop", "sample.uuid"]);
```

Returns 0 if nothing was found, 1 if any check failed, 2 if the input could not be read.

## Command-line options

| Option | Effect |
|---|---|
| `--json` | emit a JSON array of findings |
| `--apply` | write fixes to a new file |
| `--first N` | check only the first N identifiers |

## Checks

- UUID version 7 is time-ordered, version 4 is random.
- Uppercase and lowercase hex forms denote the same UUID.
- ULIDs use Crockford base32 and sort lexically by time.
- Some systems store UUIDs with braces or without hyphens.

## Common questions

**CI friendly?**
Yes; exit status plus optional JSON.

**Why not a full framework?**
This is meant to be dropped into a script without adding a dependency tree.

**Same input, same output?**
Yes, byte for byte.

**Large inputs?**
It reads identifiers incrementally, so memory use stays low.


## Not supported

Pathological inputs may be slow; correctness wins.

## Reporting issues

Open an issue with the smallest identifier that shows the problem.

## Reference

Byte order of UUIDs differs in some Microsoft formats. The nil UUID (all zeros) often slips through validation. UUID version 7 is time-ordered, version 4 is random. Uppercase and lowercase hex forms denote the same UUID. ULIDs use Crockford base32 and sort lexically by time. Some systems store UUIDs with braces or without hyphens.

## Example run

```
[FIXABLE] kiwif-uuid-v5-tool identifier=1 byte order of UUIDs differs in some Microsoft formats
[OK] kiwif-uuid-v5-tool identifier=2 the nil UUID (all zeros) often slips through validation
[WARN] kiwif-uuid-v5-tool identifier=3 UUID version 7 is time-ordered, version 4 is random
[OK] kiwif-uuid-v5-tool identifier=4 uppercase and lowercase hex forms denote the same UUID
[WARN] kiwif-uuid-v5-tool identifier=5 ULIDs use Crockford base32 and sort lexically by time
[WARN] kiwif-uuid-v5-tool identifier=6 some systems store UUIDs with braces or without hyphens
[WARN] kiwif-uuid-v5-tool identifier=7 byte order of UUIDs differs in some Microsoft formats
```

## How it is tested

Tests run every check against small inputs and compare the result with a golden file. Regressions get a new golden file.

## Principles

Stable ordering of results. Results on stdout, errors on stderr. Fails closed; options open it up.

## Releases

- 0.1.0 published as a GitHub release.
