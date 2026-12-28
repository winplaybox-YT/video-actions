import assert from "node:assert/strict";
import test from "node:test";
import { filterSsimDiagnostics } from "../scripts/filter-ssim-diagnostics.mjs";

test("filters secrets, paths, stack traces, and malformed lines from private output", () => {
  const output = [
    "token=not-for-logs",
    "/home/runner/work/private-repo/src/file.ts",
    "Error: private rendering failure",
    "    at render (/home/runner/work/private-repo/src/file.ts:1:2)",
    "✓ AiToolShort frame 60 SSIM 0.999522",
    "✗ UnpaperShort frame 540 SSIM missing",
    "✓ composition with spaces frame 60 SSIM 0.99",
    "✓ AiToolShort frame 60 SSIM 0.999522 extra",
  ].join("\n");

  assert.deepEqual(filterSsimDiagnostics(output), [
    "✓ AiToolShort frame 60 SSIM 0.999522",
    "✗ UnpaperShort frame 540 SSIM missing",
  ]);
});

test("caps SSIM diagnostics at 40 lines", () => {
  const output = Array.from({ length: 45 }, (_, frame) => `✓ AiToolShort frame ${frame} SSIM 1.000`).join("\n");

  assert.equal(filterSsimDiagnostics(output).length, 40);
});
