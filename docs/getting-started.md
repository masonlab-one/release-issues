# Getting started

_Step 1 of 7 in the [reading order](README.md#reading-order)._

This page sets the action up for a repository with one package and one release workflow. That takes one workflow file
and one setting.

## 1. Add the workflow

Create `.github/workflows/issues.yml`. List the name of your release workflow under `workflow_run`: it is the `name:`
at the top of that file, not its file name.

```yaml
name: issues
on:
  issues:
    types: [opened, edited, reopened, milestoned]
  issue_comment:
    types: [created]
  push:
    branches: [main]
  workflow_run:
    workflows: [release]
    types: [completed]
  workflow_dispatch:
    inputs:
      run:
        description: Id of a release run whose issues to close now
        required: false
permissions: {}
jobs:
  issues:
    runs-on: ubuntu-latest
    permissions:
      contents: read
      issues: write
      pull-requests: read
      actions: read
    steps:
      - uses: masonlab-one/release-issues@v0
        with:
          release-workflow: release.yml
          tag-prefix: v
          publish-job: publish
```

- `release-workflow` is the file name of the workflow that publishes.
- `tag-prefix` is what your release tags start with. Tags like `1.2.0` with no prefix need `tag-prefix: ""`.
- `publish-job` is the job that pushes to the registry: its `name:`, or its id when it has no name. Leave it out and
  the whole release run has to succeed instead.

The action needs no checkout. It reads only the event and the GitHub API.

## 2. Turn off GitHub's early auto-close

GitHub closes an issue as soon as a pull request with `Fixes #16` merges, long before the release. Turn that off so the
action decides: **Settings**, **General**, **Issues**, untick **Auto-close issues with merged linked pull requests**.
GitHub has no API for this setting, so it can only be changed on that page.

## 3. Link fixes to issues

In a pull request description, write `For #16` on a line of its own. The action reads it when the pull request reaches
`main`. `Fixes #16` works too, once step 2 is done.

## What happens next

- The first push to `main` creates the labels the action uses and labels the open issues that have none.
- New issues get a type, `status: needs triage` and, if you set up areas, an area. See [Triage labels](flows/triage.md).
- A merged fix adds `status: awaiting release` and a comment with the commit.
- When the release run publishes a tag that contains the fix, the issue gets a comment with the version,
  `status: released`, and is closed.

```mermaid
flowchart LR
    A[Issue opened] -->|labels| B[needs triage]
    B --> C[Fix merged: For #16]
    C -->|comment + label| D[awaiting release]
    D --> E[Release run publishes v1.2.0]
    E -->|comment + label + close| F[released]
```

---

Next: [Triage labels](flows/triage.md)
