import { readdirSync, renameSync, rmSync } from "node:fs";
import { join } from "node:path";

const outDir = process.argv[2] ?? "out";

// Segment payloads are named from path.relative output, which uses backslashes
// on Windows. The client requests slash-separated filenames, so fold any nested
// "__next.*" directories back into the filenames it expects.

function flatten(parent, dir, prefix) {
  for (const entry of readdirSync(dir, { withFileTypes: true })) {
    const full = join(dir, entry.name);
    if (entry.isDirectory()) {
      flatten(parent, full, `${prefix}.${entry.name}`);
    } else {
      renameSync(full, join(parent, `${prefix}.${entry.name}`));
    }
  }
  rmSync(dir, { recursive: true, force: true });
}

function normalize(dir) {
  for (const entry of readdirSync(dir, { withFileTypes: true })) {
    if (!entry.isDirectory()) continue;
    const full = join(dir, entry.name);
    if (entry.name.startsWith("__next.")) {
      flatten(dir, full, entry.name);
    } else {
      normalize(full);
    }
  }
}

normalize(outDir);
