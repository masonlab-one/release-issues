<p align="center"><img src="https://raw.githubusercontent.com/masonlab-one/release-issues/main/assets/logo.png" alt="MasonLab" width="96"></p>

# Release-aware issues

[![CI](https://github.com/masonlab-one/release-issues/actions/workflows/ci.yml/badge.svg?branch=main)](https://github.com/masonlab-one/release-issues/actions/workflows/ci.yml)
[![GitHub release](https://img.shields.io/github/v/release/masonlab-one/release-issues?label=release)](https://github.com/masonlab-one/release-issues/releases)
[![License: MIT OR Apache-2.0](https://img.shields.io/badge/license-MIT%20OR%20Apache--2.0-blue)](https://github.com/masonlab-one/release-issues#licence)
[![Docs](https://img.shields.io/badge/docs-docs.masonlab.one-2563EB)](https://docs.masonlab.one/packages/release-issues/)

A GitHub Action that closes each issue when the release with its fix is **published**, not when the fix merges.

`Fixes #16` closes an issue the moment the pull request merges. For a library, that is too early: the fix isn't on
NuGet, npm or pub.dev yet, and people who see "closed" try to install it and find the old version. This action keeps
the issue open with `status: awaiting release`, then closes it with a "Released in v1.2.0" comment once the publish job
of your release workflow has succeeded for a tag that contains the fix.

- **Tied to the publish job.** A release run whose publish job failed closes nothing. A later job that failed (a slow
  mirror) doesn't hold issues back.
- **Several packages in one repository.** Each tag prefix (`v`, `npm-v`, `core-v`) is its own release, and an issue
  closes when the release of its own package is out.
- **Triage labels.** New issues get a type (`bug`, `enhancement`, `documentation`, `question`), the `area:` of the
  package they name, and `status: needs triage`.
- **Milestones.** Released issues move into the milestone named after the version, which closes when it is done.
- **No dependencies, no checkout.** It reads the event and the GitHub API with the workflow's own token.

## Quick start

`.github/workflows/issues.yml`:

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
    workflows: [release]          # the name: of your release workflow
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

Then, in **Settings**, **General**, **Issues**, untick **Auto-close issues with merged linked pull requests**, and link
fixes with `For #16` on a line of its own in the pull request description.

Repositories with several packages describe their releases and areas in `.github/release-issues.json`; see
[Several packages in one repository](https://github.com/masonlab-one/release-issues/blob/main/docs/flows/several-packages.md).

## Documentation

The full guide, in reading order, is on [docs.masonlab.one](https://docs.masonlab.one/packages/release-issues/) and in
[docs/](https://github.com/masonlab-one/release-issues/blob/main/docs/README.md): getting started, triage labels, the
path from fix to release, several packages, long release runs, the reference and troubleshooting.

## Licence

Licensed under either of [MIT](https://github.com/masonlab-one/release-issues/blob/main/LICENSE-MIT) or
[Apache-2.0](https://github.com/masonlab-one/release-issues/blob/main/LICENSE-APACHE), at your option.
