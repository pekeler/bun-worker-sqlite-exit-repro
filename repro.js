#!/usr/bin/env bun

import { mkdtemp, rm, writeFile } from "node:fs/promises";
import { tmpdir } from "node:os";
import { join } from "node:path";

const dir = await mkdtemp(join(tmpdir(), "bun-worker-sqlite-exit-"));
const workerPath = join(dir, "worker.js");

await writeFile(
  workerPath,
  [
    'import { Database } from "bun:sqlite";',
    "globalThis.onmessage = () => {",
    '  new Database(":memory:");',
    '  postMessage("done");',
    "};",
    "",
  ].join("\n"),
);

function once() {
  return new Promise((resolve, reject) => {
    const worker = new Worker(workerPath, { type: "module" });
    worker.onmessage = () => {
      worker.terminate();
      resolve();
    };
    worker.onerror = (event) => {
      reject(event instanceof ErrorEvent ? (event.error ?? new Error(event.message)) : new Error("worker error"));
    };
    worker.postMessage("go");
  });
}

try {
  await Promise.all([once(), once()]);
} finally {
  await rm(dir, { recursive: true, force: true });
}
