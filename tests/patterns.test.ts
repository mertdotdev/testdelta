import assert from "node:assert/strict";
import test from "node:test";
import { globToRegex, selectTestFiles } from "../src/core/patterns.js";

test("globToRegex supports recursive and filename globs", () => {
  const matcher = globToRegex("**/*.test.*");
  assert.equal(matcher.test("src/math.test.ts"), true);
  assert.equal(matcher.test("math.test.js"), true);
  assert.equal(matcher.test("src/math.ts"), false);
});

test("selectTestFiles matches conventional test directories", () => {
  const files = ["src/math.ts", "tests/math.ts", "pkg/math_test.go"];
  assert.deepEqual(selectTestFiles(files, ["tests/**", "**/*_test.go"]), [
    "tests/math.ts",
    "pkg/math_test.go",
  ]);
});
