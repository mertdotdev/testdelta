import assert from "node:assert/strict";
import test from "node:test";
import { exitCodeFor, formatReport } from "../src/core/report.js";
import type { VerificationReport } from "../src/types.js";

const commandResult = {
  command: "node --test test.js",
  durationMs: 20,
  stdout: "",
  stderr: "",
  timedOut: false,
};

test("formatReport explains a proven change", () => {
  const report: VerificationReport = {
    schemaVersion: 1,
    verdict: "PROVEN",
    base: "main",
    head: "HEAD",
    mergeBase: "1234567890abcdef",
    testFiles: ["test.js"],
    command: "node --test test.js",
    before: { ...commandResult, exitCode: 1 },
    after: { ...commandResult, exitCode: 0 },
    generatedAt: "2026-01-01T00:00:00.000Z",
  };
  const output = formatReport(report);
  assert.match(output, /testdelta PROVEN/);
  assert.match(output, /fail before the patch and pass after/);
  assert.equal(exitCodeFor("PROVEN"), 0);
  assert.equal(exitCodeFor("WEAK"), 2);
});
