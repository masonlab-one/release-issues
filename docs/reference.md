# Reference

_Step 6 of 7 in the [reading order](README.md#reading-order)._

## Inputs

| Input | Default | What it does |
| --- | --- | --- |
| `token` | `${{ github.token }}` | Token for the GitHub API. Needs the permissions below. |
| `config-file` | `.github/release-issues.json` | Config file on the default branch. When it is missing, the three inputs below make one release. |
| `release-workflow` | `release.yml` | File name of the workflow that publishes. |
| `tag-prefix` | `v` | What release tags start with. `""` for tags with no prefix. |
| `publish-job` | (empty) | The job that publishes, by its `name:` or id. Empty: the whole run has to succeed. |
| `comment-author` | `github-actions[bot]` | Login the token comments as. Set it when `token` is a GitHub App or personal token. |

## Permissions

```yaml
permissions:
  contents: read        # the config file, and whether a tag contains a commit
  issues: write         # labels, comments, closing, milestones
  pull-requests: read   # the description of the merged pull request
  actions: read         # the jobs of the release run
```

## Events

| Event | What the action does |
| --- | --- |
| `issues` `opened` | Creates missing labels, then adds the triage labels. |
| `issues` `edited` | Adds labels again while `status: needs triage` is set. |
| `issues` `reopened` | Back to `status: needs triage`. |
| `issues` `milestoned` | Removes `status: needs triage`. |
| `issue_comment` `created` | Removes `status: needs info` when the reporter comments. |
| `push` to `main` | Labels unlabelled open issues, then records the fixes in the pushed commits. |
| `workflow_run` `completed` | Closes the issues that the run published. |
| `workflow_dispatch` | With a `run` input, as `workflow_run` for that run. Without, labels unlabelled issues. |

## The config file

```json
{
  "releases": [
    { "workflow": "release.yml", "tagPrefix": "v", "publishJob": "publish", "areas": ["core"] }
  ],
  "areas": {
    "core": { "description": "The core package", "match": ["Acme.Core", "core"] }
  },
  "labels": {
    "bug": { "color": "b60205", "description": "Something is broken" }
  },
  "areaColor": "bfd4f2"
}
```

| Field | Required | Meaning |
| --- | --- | --- |
| `releases` | Yes | One entry per package release. |
| `releases[].workflow` | Yes | File name of the release workflow, ending in `.yml` or `.yaml`. |
| `releases[].tagPrefix` | Yes | What its tags start with. |
| `releases[].publishJob` | No | The job that publishes. Without it, the whole run has to succeed. |
| `releases[].areas` | With 2+ releases | The areas this release ships. |
| `areas` | No | Area name to `description` (up to 100 characters) and `match` (words that name it). |
| `labels` | No | Changes the color or description of a default label, or adds a label. |
| `areaColor` | No | Color of every `area:` label. 6 hex digits, no `#`. |

A config that can't work stops the run with an error that names the field to fix.

## Labels

| Label | Default color | Set by |
| --- | --- | --- |
| `bug`, `enhancement`, `documentation`, `question` | GitHub's defaults | New issues, by title and headings |
| `area: <name>` | `bfd4f2` | New issues, by the area words |
| `status: needs triage` | `fbca04` | New and reopened issues |
| `status: needs info` | `f9d0c4` | You |
| `status: awaiting release` | `c5def5` | A fix reaching `main` |
| `status: released` | `0e8a16` | The release that published the fix |

Labels that already exist keep their color and description. Names compare ignoring case, as GitHub does.

## Records in comments

The action's comments end with a hidden marker:

- `<!-- release-issues:fix <commit> -->`: a fix commit for this issue.
- `<!-- release-issues:released <tag prefix> -->`: the release of that prefix included the fix.

Only comments by `comment-author` count, so nobody can fake a record by pasting one. A new fix record clears the
release records before it. Markers written as `issue-bot:` instead of `release-issues:` count too, so repositories that
used the earlier MasonLab issue bot keep their history.

---

Previous: [Releases that go on after publishing](flows/long-releases.md) · Next: [Troubleshooting and FAQ](troubleshooting.md)
