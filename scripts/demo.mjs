import { execFileSync } from "node:child_process";
import { mkdtempSync, rmSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { join, resolve } from "node:path";

const project = mkdtempSync(join(tmpdir(), "testdelta-demo-"));
const cli = resolve("dist/src/cli.js");
const run = (command, args = []) => execFileSync(command, args, { cwd: project, stdio: "inherit" });

try {
  run("git", ["init", "-b", "main"]);
  run("git", ["config", "user.email", "demo@testdelta.dev"]);
  run("git", ["config", "user.name", "TestDelta Demo"]);
  writeFileSync(join(project, "math.js"), "export const add = (a, b) => a - b;\n");
  writeFileSync(join(project, "package.json"), '{"type":"module"}\n');
  run("git", ["add", "."]);
  run("git", ["commit", "-m", "buggy baseline"]);
  run("git", ["switch", "-c", "fix/add"]);
  writeFileSync(join(project, "math.js"), "export const add = (a, b) => a + b;\n");
  writeFileSync(
    join(project, "math.test.js"),
    "import test from 'node:test'; import assert from 'node:assert/strict'; import { add } from './math.js'; test('2 + 3 = 5', () => assert.equal(add(2, 3), 5));\n",
  );
  run("git", ["add", "."]);
  run("git", ["commit", "-m", "fix addition and add regression test"]);
  run(process.execPath, [cli, "verify", "--base", "main", "--command", "node --test {tests}"]);
} finally {
  rmSync(project, { recursive: true, force: true });
}
