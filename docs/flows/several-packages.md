# Several packages in one repository

_Step 4 of 7 in the [reading order](../README.md#reading-order)._

A repository that releases several packages on their own tags needs a config file. Each release names its workflow, its
tag prefix, its publish job and the areas it ships. An issue closes when every release of its areas has published the
fix.

## The config file

Put it at `.github/release-issues.json` on the default branch. The action reads it from there through the API, so a
pull request can't change it.

```json
{
  "releases": [
    { "workflow": "release.yml", "tagPrefix": "v", "publishJob": "nuget", "areas": ["dotnet"] },
    { "workflow": "release-npm.yml", "tagPrefix": "npm-v", "publishJob": "npm", "areas": ["npm"] }
  ],
  "areas": {
    "dotnet": {
      "description": "The .NET package",
      "match": ["Acme.Widgets", ".net", "c#", "nuget"]
    },
    "npm": {
      "description": "The @acme/widgets npm package",
      "match": ["@acme/widgets", "npm", "typescript", "javascript"]
    }
  }
}
```

With a config file, the `release-workflow`, `tag-prefix` and `publish-job` inputs are not used.

## Which release closes an issue

| Issue labels | Closes after |
| --- | --- |
| `area: npm` | The `npm-v` release that contains the fix. |
| `area: npm` and `area: dotnet` | Both releases. Each one adds its own "Released in" comment. |
| No area label | Never on its own. The issue gets `status: needs triage` back so a person adds the area. |

A repository with a single release closes issues without any area label.

## One workflow, several tags

One workflow can release several packages, told apart by the tag. List it once per package, each with its own prefix:

```json
{ "workflow": "release-dart.yml", "tagPrefix": "acme_widgets-v", "publishJob": "publish / Publish to pub.dev", "areas": ["dart"] },
{ "workflow": "release-dart.yml", "tagPrefix": "acme_widgets_http-v", "publishJob": "publish / Publish to pub.dev", "areas": ["dart-http"] }
```

A job inside a reusable workflow is named `<calling job> / <job name>`, as the run shows it. The example is the
publish job of `dart-lang/setup-dart`'s reusable publish workflow.

When one prefix starts with another (`v` and `vscode-v`), each tag still goes to the first release in the list whose
prefix matches. List the longer prefix first.

## Areas for a repository with one package

Areas work without several releases too. They only add `area:` labels to new issues, which helps when a repository
holds a library, a command line tool and installers.

---

Previous: [From fix to release](fix-to-release.md) · Next: [Releases that go on after publishing](long-releases.md)
