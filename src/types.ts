export interface TestDeltaConfig {
  command?: string;
  setupCommand?: string;
  testPatterns: string[];
  timeoutMs: number;
}

export interface CommandResult {
  command: string;
  exitCode: number;
  durationMs: number;
  stdout: string;
  stderr: string;
  timedOut: boolean;
}

export type Verdict = "PROVEN" | "WEAK" | "BROKEN" | "REGRESSION";

export interface VerificationReport {
  schemaVersion: 1;
  verdict: Verdict;
  base: string;
  head: string;
  mergeBase: string;
  testFiles: string[];
  command: string;
  before: CommandResult;
  after: CommandResult;
  generatedAt: string;
}

export interface VerifyOptions {
  cwd: string;
  base: string;
  head: string;
  command?: string;
  setupCommand?: string;
  testPatterns?: string[];
  timeoutMs?: number;
  keepWorktrees?: boolean;
}
