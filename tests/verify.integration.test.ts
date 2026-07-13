import assert from "node:assert/strict";
import { mkdtemp, rm, writeFile } from "node:fs/promises";
import { tmpdir } from "node:os";
import { join } from "node:path";
import test from "node:test";
import { runProcess } from "../src/core/process.js";
import { verify } from "../src/core/verify.js";

async function git(cwd: string, ...args: string[]): Promise<string> {
  const result = await runProcess("git", args, { cwd });
  return result.stdout.trim();
}

async function createFixture(testBody: string, fixedSource: string): Promise<string> {
  const cwd = await mkdtemp(join(tmpdir(), "testdelta-fixture-"));
  await git(cwd, "init", "-b", "main");
  await git(cwd, "config", "user.email", "testdelta@example.com");
  await git(cwd, "config", "user.name", "TestDelta");
  await writeFile(join(cwd, "math.js"), "export const add = (a, b) => a - b;\n");
  await writeFile(join(cwd, "package.json"), '{"type":"module"}\n');
  await git(cwd, "add", ".");
  await git(cwd, "commit", "-m", "base");
  await git(cwd, "switch", "-c", "feature");
  await writeFile(join(cwd, "math.js"), fixedSource);
  await writeFile(join(cwd, "math.test.js"), testBody);
  await git(cwd, "add", ".");
  await git(cwd, "commit", "-m", "fix with regression test");
  return cwd;
}

test("proves a fail-before pass-after regression test", async () => {
  const cwd = await createFixture(
    "import test from 'node:test'; import assert from 'node:assert/strict'; import { add } from './math.js'; test('adds', () => assert.equal(add(2, 3), 5));\n",
    "export const add = (a, b) => a + b;\n",
  );
  try {
    const report = await verify({
      cwd,
      base: "main",
      head: "HEAD",
      command: "node --test {tests}",
    });
    assert.equal(report.verdict, "PROVEN");
    assert.equal(report.before.exitCode, 1);
    assert.equal(report.after.exitCode, 0);
  } finally {
    await rm(cwd, { recursive: true, force: true });
  }
});

test("flags a test that already passes on the base code", async () => {
  const cwd = await createFixture(
    "import test from 'node:test'; import assert from 'node:assert/strict'; import { add } from './math.js'; test('returns a number', () => assert.equal(typeof add(2, 3), 'number'));\n",
    "export const add = (a, b) => a + b;\n",
  );
  try {
    const report = await verify({
      cwd,
      base: "main",
      head: "HEAD",
      command: "node --test {tests}",
    });
    assert.equal(report.verdict, "WEAK");
    assert.equal(report.before.exitCode, 0);
    assert.equal(report.after.exitCode, 0);
  } finally {
    await rm(cwd, { recursive: true, force: true });
  }
});
