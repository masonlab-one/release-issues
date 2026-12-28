# Security policy

## Supported versions

Only the latest release, and the `v0` tag that follows it, get security fixes. Before 1.0.0, that is the latest 0.x
release.

## Reporting a vulnerability

Please **don't** open a public issue. Report it privately through GitHub's
[private vulnerability reporting](https://github.com/masonlab-one/release-issues/security/advisories/new).

Include what you found, how to reproduce it, and which version it affects. We aim to reply within 5 working days and to
agree a disclosure date with you.

## Scope

In scope: the action in this repository (`action.yml` and `src/`). The action runs with the token a workflow gives it,
so a bug that lets issue or pull request text change what it does, or makes it act on another repository, is in scope.
