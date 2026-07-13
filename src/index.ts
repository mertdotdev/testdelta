export { verify } from "./core/verify.js";
export { formatReport, exitCodeFor } from "./core/report.js";
export { selectTestFiles, globToRegex, defaultTestPatterns } from "./core/patterns.js";
export type {
  CommandResult,
  TestDeltaConfig,
  VerificationReport,
  VerifyOptions,
  Verdict,
} from "./types.js";
