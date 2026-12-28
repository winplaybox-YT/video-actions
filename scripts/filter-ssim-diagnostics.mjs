import { readFileSync } from "node:fs";
import { pathToFileURL } from "node:url";

const allowedLine = /^[✓✗] [A-Za-z0-9_-]+ frame [0-9]+ SSIM ([0-9.]+|missing)$/;

export function filterSsimDiagnostics(output) {
  return output.split(/\r?\n/).filter((line) => allowedLine.test(line)).slice(0, 40);
}

if (process.argv[1] && import.meta.url === pathToFileURL(process.argv[1]).href) {
  const lines = filterSsimDiagnostics(readFileSync(0, "utf8"));
  if (lines.length) process.stdout.write(`${lines.join("\n")}\n`);
}
