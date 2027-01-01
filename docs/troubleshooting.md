# Troubleshooting and FAQ

_Step 7 of 7 in the [reading order](README.md#reading-order)._

## The issue closed when the pull request merged

That was GitHub, not the action: the pull request said `Fixes #16` and the repository still has **Auto-close issues
with merged linked pull requests** ticked. Untick it ([Getting started](getting-started.md#2-turn-off-githubs-early-auto-close)),
or write `For #16`, which GitHub ignores.

## The issue stays open after the release

Check the run log of the action for the release run. It says why:

- "v1.2.0 was not published": the publish job didn't succeed, or `publish-job` doesn't match its name. A job inside a
  reusable workflow is named `<calling job> / <job name>`.
- "v1.2.0-rc.1 is a pre-release": its issues close with the final release, `v1.2.0`.
- "no fix commit recorded": the issue has `status: awaiting release` but no fix comment from the action, for example
  because someone added the label by hand. Link a fix, or close it yourself.
- "no area label says which package it is about": with several releases, add the area label. The next release of
  that area closes it.
- Nothing logged for the issue: the tag doesn't contain the fix commit yet, or the issue's area belongs to another
  release.

To close the issues of a run that already finished, start the `issues` workflow by hand with that run's id in `run`.

## A release run triggers nothing

- `workflow_run` lists workflows by their `name:`, not their file name.
- The run must come from a pushed tag. Runs for branches or pull requests, and runs started by hand, are ignored.
- The tag must start with the release's prefix, and the run's workflow file must match `workflow`.
- `workflow_run` only fires for the workflow file on the default branch.

## New issues get no labels

- The `issues` workflow has to be on the default branch.
- An issue that already has a type or area label keeps it, and no second one is added.
- With no words matching any area, no area label is added. Add the package id or common names to `match`.

## "Resource not accessible by integration"

The job lacks one of the [permissions](reference.md#permissions). With an organization that limits the default token,
also check **Settings**, **Actions**, **General**, **Workflow permissions**.

## Can it use a GitHub App token?

Yes. Pass it as `token` and set `comment-author` to the app's bot login, such as `my-app[bot]`, so the action
recognises its own records.

## Does it work with release-please, changesets or semantic-release?

Only when the package is published by a workflow that runs on the pushed tag. The action reads the release tag from the
run, so a workflow that publishes from a push to `main` (the usual release-please and changesets setup) gives it no tag
to check, and it ignores that run. Move the publish step into a workflow that runs `on: push: tags:`, or open an issue
to ask for branch-triggered releases.

---

Previous: [Reference](reference.md)
