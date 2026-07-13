# Security Policy

## Reporting a vulnerability

Please use GitHub's private vulnerability reporting for this repository. Do not open a public issue for a vulnerability that could execute unintended commands, escape a worktree, expose secrets, or falsify a proof result.

Include the affected version, operating system, minimal reproduction, and expected impact.

## Trust model

`testdelta` executes the configured setup and test commands with the current user's permissions. Only run it on repositories and refs you trust. In CI, keep the verification command in a protected workflow and avoid loading secrets into pull-request jobs.

Temporary worktrees are created under the operating system temp directory and removed after verification unless `--keep-worktrees` is set.
