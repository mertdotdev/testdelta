#!/usr/bin/env node
import { parseArgs } from "node:util";
import { writeFile } from "node:fs/promises";
import { resolve } from "node:path";
import { writeStarterConfig } from "./core/config.js";
import { exitCodeFor, formatReport } from "./core/report.js";
import { verify } from "./core/verify.js";

const HELP = `testdelta — prove changed tests fail before and pass after a patch

Usage:
  testdelta verify [options]
  testdelta init

Options:
  --base <ref>          Base branch or commit (default: main)
  --head <ref>          Head branch or commit (default: HEAD)
  --command <command>   Test command; use {tests} for changed test paths
  --setup <command>     Optional dependency setup command for each worktree
  --pattern <glob>      Test-file glob; repeatable
  --timeout <ms>        Per-command timeout (default: 120000)
  --json                Print JSON instead of the terminal report
  --report <path>       Also write the JSON report to a file
  --keep-worktrees      Keep temporary worktrees for debugging
  -h, --help            Show help
  -v, --version         Show version

Exit codes: 0 proven, 1 tool error, 2 weak, 3 broken, 4 regression.
`;

async function main(): Promise<void> {
  const argv = process.argv.slice(2);
  const subcommand = argv[0]?.startsWith("-") ? "verify" : (argv.shift() ?? "verify");
  if (subcommand === "init") {
    const path = await writeStarterConfig(process.cwd());
    process.stdout.write(`Created ${path}\n`);
    return;
  }
  if (subcommand !== "verify") throw new Error(`Unknown command: ${subcommand}`);

  const { values } = parseArgs({
    args: argv,
    options: {
      base: { type: "string", default: "main" },
      head: { type: "string", default: "HEAD" },
      command: { type: "string" },
      setup: { type: "string" },
      pattern: { type: "string", multiple: true },
      timeout: { type: "string" },
      json: { type: "boolean", default: false },
      report: { type: "string" },
      "keep-worktrees": { type: "boolean", default: false },
      help: { type: "boolean", short: "h", default: false },
      version: { type: "boolean", short: "v", default: false },
    },
    strict: true,
  });
  if (values.help) {
    process.stdout.write(HELP);
    return;
  }
  if (values.version) {
    process.stdout.write("0.1.0\n");
    return;
  }

  const report = await verify({
    cwd: process.cwd(),
    base: values.base ?? "main",
    head: values.head ?? "HEAD",
    ...(values.command ? { command: values.command } : {}),
    ...(values.setup ? { setupCommand: values.setup } : {}),
    ...(values.pattern ? { testPatterns: values.pattern } : {}),
    ...(values.timeout ? { timeoutMs: Number.parseInt(values.timeout, 10) } : {}),
    keepWorktrees: values["keep-worktrees"] ?? false,
  });
  const json = `${JSON.stringify(report, null, 2)}\n`;
  process.stdout.write(values.json ? json : formatReport(report));
  if (values.report) await writeFile(resolve(values.report), json);
  process.exitCode = exitCodeFor(report.verdict);
}

main().catch((error: unknown) => {
  process.stderr.write(`testdelta error: ${(error as Error).message}\n`);
  process.exitCode = 1;
});
