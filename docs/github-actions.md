# GitHub Actions

Fetch full history so `testdelta` can resolve the pull request merge base, then run it with your repository's test command.

```yaml
name: Test proof
on: pull_request

permissions:
  contents: read

jobs:
  testdelta:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v4
        with:
          fetch-depth: 0
      - uses: actions/setup-node@v4
        with:
          node-version: 20
      - run: npm ci
      - name: Prove changed tests
        run: npx testdelta verify --base "${{ github.event.pull_request.base.sha }}" --setup "npm ci"
```

`testdelta` returns a non-zero exit code for every verdict except `PROVEN`, so it can be a required status check.
