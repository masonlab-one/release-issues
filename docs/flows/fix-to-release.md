# From fix to release

_Step 3 of 7 in the [reading order](../README.md#reading-order)._

An issue closes when the package with its fix is published, not when the fix merges. Until then it stays open with
`status: awaiting release`, so people watching it know the fix exists but can't be installed yet.

```mermaid
sequenceDiagram
    participant PR as Pull request
    participant Main as main
    participant Action as release-issues
    participant Issue as Issue #16
    participant Release as Release run
    PR->>Main: merged, body says "For #16"
    Main->>Action: push event
    Action->>Issue: comment "Fixed on main in abc123" + record
    Action->>Issue: add status: awaiting release
    Release->>Action: workflow_run completed (tag v1.2.0)
    Action->>Action: publish job succeeded? tag contains abc123?
    Action->>Issue: comment "Released in v1.2.0" + record
    Action->>Issue: add status: released, set milestone, close
```

## 1. Link the fix

The action reads the commit message and the description of the merged pull request. These link an issue:

- `For #16` on a line of its own, also `- For #16, #18 and #19`.
- `Fixes #16`, `Closes #16`, `Resolves #16` anywhere, with the usual variants.

These don't: `Part of #16` (more pull requests follow), `see #16`, and anything inside code or an HTML comment.
Pull requests opened by a bot (Dependabot) are skipped, because they quote other projects' release notes.

## 2. The fix reaches main

For each linked issue, the action comments the commit and adds `status: awaiting release`. It removes
`status: needs triage`, `status: needs info` and `status: released`. The comment holds a hidden record of the commit.
An issue that is already closed gets the comment and labels but stays closed.

## 3. The release run finishes

When a run of the release workflow completes for a pushed tag that starts with the tag prefix, the action:

1. Checks that the publish job succeeded. A later job that failed (a slow mirror, a store upload) doesn't undo a
   package that is already on the registry. With no publish job set, the whole run has to succeed.
2. Looks at every issue labelled `status: awaiting release`, and keeps those whose recorded fix commits are all in the
   tag's history.
3. Comments "Released in v1.2.0" with a link to the release, adds `status: released`, and closes the issue.

A run for a pull request, a branch, or another workflow's tag changes nothing.

### Previews and release candidates

A pre-release closes nothing, because most people don't install one. The issue keeps `status: awaiting release` until
the final release, which contains the same commits. These count as pre-releases: a hyphen after the version, as in
`v1.2.0-preview.1`, and Python's `1.2.0b1`, `1.2.0rc1` and `1.2.0.dev1`.

## Milestones

If a milestone is named after the version (`1.2.0` or `v1.2.0`), or after the whole tag (`npm-v0.3.0`), the released
issues are moved into it. When it has no open issues left, it is closed. The action never creates a milestone.

## A second fix after a release

Reopen the issue and link the new fix. The new record replaces the old ones, so the issue waits for a release that
contains the new commit.

---

Previous: [Triage labels](triage.md) · Next: [Several packages in one repository](several-packages.md)
