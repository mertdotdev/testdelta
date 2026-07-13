# Roadmap

`testdelta` is intentionally narrow: make regression-test evidence easy to produce and hard to misread.

## v0.1 — MVP

- [x] Detect added and modified test files from Git history
- [x] Run test patch against isolated base and head worktrees
- [x] Produce `PROVEN`, `WEAK`, `BROKEN`, and `REGRESSION` verdicts
- [x] Support custom commands, setup commands, globs, timeouts, and JSON
- [x] Test on Windows, Linux, and macOS in CI
- [x] Ship a reproducible fail-before/pass-after demo

## v0.2 — CI ergonomics

- [ ] Official reusable GitHub Action
- [ ] Markdown job summaries and PR annotations
- [ ] Base-branch-owned policy file so a candidate patch cannot weaken its verifier
- [ ] Cache-aware setup adapters for npm, pnpm, Python, Cargo, and Go
- [ ] JUnit output attachment

## v0.3 — Stronger evidence

- [ ] Distinguish assertion failures from import/build/infrastructure failures
- [ ] Detect deleted, skipped, focused, or assertion-weakened tests
- [ ] Verify test-only, source-only, and full-patch matrices
- [ ] Optional signed proof receipts tied to the base/head Git objects
- [ ] Monorepo package selection without a full-repository setup

## v1.0

- [ ] Stable JSON schema and Node API
- [ ] Documented threat model
- [ ] Battle-tested adapters for major test runners
- [ ] Performance benchmark suite on representative open-source repositories
- [ ] Package and Action provenance attestations

## Good first issues

- Add default patterns for additional ecosystems.
- Improve terminal output for very long test file lists.
- Add shell completion scripts.
- Add documentation examples for PHPUnit, RSpec, Gradle, and .NET.
