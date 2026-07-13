import { mkdtemp, rm } from "node:fs/promises";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { runProcess } from "./process.js";

async function git(args: string[], cwd: string, allowFailure = false) {
  return await runProcess("git", args, { cwd, allowFailure });
}

export async function assertGitRepository(cwd: string): Promise<void> {
  await git(["rev-parse", "--show-toplevel"], cwd);
}

export async function resolveRef(ref: string, cwd: string): Promise<string> {
  const result = await git(["rev-parse", "--verify", ref], cwd);
  return result.stdout.trim();
}

export async function findMergeBase(base: string, head: string, cwd: string): Promise<string> {
  const result = await git(["merge-base", base, head], cwd);
  return result.stdout.trim();
}

export async function changedFiles(base: string, head: string, cwd: string): Promise<string[]> {
  const result = await git(
    ["diff", "--name-only", "--diff-filter=AM", "-z", base, head, "--"],
    cwd,
  );
  return result.stdout.split("\0").filter(Boolean);
}

export async function createWorktree(ref: string, cwd: string, label: string): Promise<string> {
  const root = await mkdtemp(join(tmpdir(), `testdelta-${label}-`));
  await git(["worktree", "add", "--detach", root, ref], cwd);
  return root;
}

export async function applyTestPatch(
  base: string,
  head: string,
  testFiles: string[],
  sourceRepo: string,
  targetWorktree: string,
): Promise<void> {
  const patch = await git(["diff", "--binary", base, head, "--", ...testFiles], sourceRepo);
  if (!patch.stdout.trim()) throw new Error("The selected test files produced an empty patch.");
  await runProcess("git", ["apply", "--whitespace=nowarn", "-"], {
    cwd: targetWorktree,
    input: patch.stdout,
  });
}

export async function removeWorktree(path: string, cwd: string): Promise<void> {
  await git(["worktree", "remove", "--force", path], cwd, true);
  await rm(path, { recursive: true, force: true });
  await git(["worktree", "prune"], cwd, true);
}
