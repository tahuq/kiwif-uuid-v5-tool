# Using kiwif-uuid-v5-tool

This usage guide shows how to run kiwif-uuid-v5-tool on UUIDs and IDs, from a one-off uuid v5 check to a step in a CI job.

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
