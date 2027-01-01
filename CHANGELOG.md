# Changelog

All notable changes to this project are recorded here. The format follows
[Keep a Changelog](https://keepachangelog.com/en/1.1.0/), and versions follow
[Semantic Versioning](https://semver.org/spec/v2.0.0.html). From 1.0.0 on, a breaking change to the inputs, the config
file or the labels needs a new major version, and the `v1` tag moves only within it.

## [Unreleased]

## [0.1.0] - 2026-12-28

### Added

- First release. Labels new issues by type and area, records the commit that fixes an issue when it reaches `main`,
  and closes the issue with a "Released in" comment once the publish job of the release workflow has succeeded for a
  tag that contains the fix.
- Several releases per repository, told apart by tag prefix, with areas in `.github/release-issues.json`.
- Previews and release candidates, such as `v1.2.0-rc.1`, close nothing. The issue waits for the final release.
- Milestones named after the version receive the released issues and close when empty.
- A `run` input for `workflow_dispatch`, so a long release run can close its issues as soon as it has published.
- Reads the records of the earlier MasonLab issue bot (`issue-bot:` markers).

[Unreleased]: https://github.com/masonlab-one/release-issues/compare/v0.1.0...HEAD
[0.1.0]: https://github.com/masonlab-one/release-issues/releases/tag/v0.1.0
