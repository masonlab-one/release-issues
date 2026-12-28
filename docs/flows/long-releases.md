# Releases that go on after publishing

_Step 5 of 7 in the [reading order](../README.md#reading-order)._

The `workflow_run` event fires only when the whole release run has finished. If slow jobs follow the publish job, such
as macOS builds or uploads to app stores, issues would wait for them. Let the release run start the action itself as
soon as the package is out.

## 1. Accept a run id

The `workflow_dispatch` trigger in [Getting started](../getting-started.md#1-add-the-workflow) already has a `run`
input. With it, the action closes the issues of that release run. Without it, a manual run only labels unlabelled
issues.

## 2. Start it from the release

Add a job to the release workflow that waits for the publish job:

```yaml
  close-issues:
    needs: publish
    runs-on: ubuntu-latest
    continue-on-error: true
    permissions:
      actions: write
    steps:
      - run: gh workflow run issues.yml --repo "$GITHUB_REPOSITORY" --ref main -f run="$GITHUB_RUN_ID"
        env:
          GH_TOKEN: ${{ github.token }}
```

`continue-on-error` keeps a failure here from marking the release failed. The action still runs again when the whole
release run ends, and skips the issues that are already closed, so nothing is commented twice.

---

Previous: [Several packages in one repository](several-packages.md) · Next: [Reference](../reference.md)
