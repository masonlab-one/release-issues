# Release-aware issues documentation

How the action labels issues, records the commit that fixes each one, and closes it only when the release with that fix
is published. The project [README](https://github.com/masonlab-one/release-issues#readme) has the short pitch.

## Reading order

New to the action? Read [Getting started](getting-started.md) first. Every page ends with links to the previous and
next page in this order.

| Step | Page | What it covers |
| --- | --- | --- |
| 1 | [Getting started](getting-started.md) | Add the workflow, turn off GitHub's early auto-close, and see the first labels. |
| 2 | [Triage labels](flows/triage.md) | The type, area and status labels a new issue gets, and what removes them. |
| 3 | [From fix to release](flows/fix-to-release.md) | Linking a fix, "awaiting release", and the close when the package is published. |
| 4 | [Several packages in one repository](flows/several-packages.md) | One release per tag prefix, areas, and issues about more than one package. |
| 5 | [Releases that go on after publishing](flows/long-releases.md) | Closing issues as soon as the publish job is done. |
| 6 | [Reference](reference.md) | Inputs, the config file, labels, permissions and the records in comments. |
| 7 | [Troubleshooting and FAQ](troubleshooting.md) | Issues that stay open, closed too early, or get no labels. |

## Terms

- **Release workflow:** the workflow file that publishes your package when a tag is pushed, such as `release.yml`.
- **Publish job:** the job in that workflow that pushes to the registry. Its result decides whether the release counts.
- **Tag prefix:** what a release tag starts with, such as `v` in `v1.2.0` or `npm-v` in `npm-v0.3.0`.
- **Area:** a part of the repository (a package, a tool) that an issue is about, shown as an `area: <name>` label.
- **Record:** a hidden marker in the action's own comments, so that a later run knows which commit fixed the issue and
  which releases it has been in.
