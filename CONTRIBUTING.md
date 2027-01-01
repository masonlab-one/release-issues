# Contributing

Thanks for helping. A few rules keep the action small and dependable:

1. **No dependencies.** The action runs straight from `src/` on Node.js 24, with no `node_modules` and no build step.
   Open an issue before adding one.
2. **Tests first.** Every behaviour change comes with a test in `test/`. `test/fake-github.mjs` stands in for the
   GitHub API; `test/main.test.mjs` runs the action end to end against a local fake server.
3. **One unit per file.** Each file in `src/` exports one function or class, named like the file. A test checks it.
4. **Untrusted text.** Issue titles, bodies, comments and pull request descriptions are written by anyone. They may
   choose labels from a fixed list and name issue numbers, nothing else.
5. **Docs.** A change to behaviour updates `docs/`, the README and `CHANGELOG.md` (under `[Unreleased]`) in the same
   pull request.
6. **Link the issue.** Write `For #16` on its own line in the pull request, not `Fixes #16`. This repository uses its
   own action, so the issue closes when the release with the fix is out.

No contributor licence agreement is needed: contributions are accepted under the project's MIT OR Apache-2.0 licence.

## Reporting security issues

See [SECURITY.md](SECURITY.md). Please don't open a public issue.

## Test

You need Node.js 24.

```sh
npm test
```

## Releasing (maintainers)

1. Move the `[Unreleased]` entries in `CHANGELOG.md` under the new version.
2. Create a GitHub release with a tag such as `v0.2.0` on `main`, and tick **Publish this Action to the GitHub
   Marketplace**.
3. The `release` workflow runs the tests and moves the major tag (`v0`) to the new release, after the `release`
   environment's approval.

To try a version first, tag `v0.2.0-preview.1`, or `v0.2.0-rc.1` when only fixes will follow, and tick **Set as a
pre-release**. The major tag stays where it is, so only workflows that name the new tag get it. The
[release check](https://github.com/masonlab-one/.github/tree/main/release-check) refuses any other name.
