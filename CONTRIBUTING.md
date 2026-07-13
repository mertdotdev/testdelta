# Contributing

Thanks for helping make regression-test evidence easier to trust.

## Development setup

Requirements: Node.js 20+ and Git 2.31+.

```bash
npm install
npm test
npm run demo
```

The project intentionally has no runtime dependencies. Please discuss any new runtime dependency in an issue before adding it.

## Architecture

- `src/core/git.ts` owns Git and worktree operations.
- `src/core/process.ts` owns subprocess execution and timeouts.
- `src/core/verify.ts` orchestrates the verification matrix.
- `src/core/patterns.ts` handles test discovery.
- `src/core/report.ts` maps execution results to stable output.
- `src/cli.ts` is a thin command-line adapter.

Core modules do not write to the user's checkout. Temporary worktrees must be cleaned up on both success and failure.

## Pull requests

1. Add or update tests for behavior changes.
2. Run `npm test` and `npm run demo`.
3. Keep changes focused and update public docs when flags or output change.
4. Explain the user-facing problem, not only the implementation.

By contributing, you agree that your contribution is licensed under the MIT License.
