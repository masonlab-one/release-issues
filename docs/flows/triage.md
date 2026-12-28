# Triage labels

_Step 2 of 7 in the [reading order](../README.md#reading-order)._

Every new issue gets `status: needs triage`, a type label and, when the repository has areas, the area labels it is
about. The action only adds labels a person hasn't set already, and it never removes a type or area label.

## What a new issue gets

| Label | When |
| --- | --- |
| `status: needs triage` | Always. A milestone, or a fix reaching `main`, removes it. |
| `bug`, `enhancement`, `documentation` or `question` | When no type label is set yet and the title or headings point to one. |
| `area: <name>` | When no area label is set yet and the issue names an area (below). |

An issue form can set the type itself with `labels:`. The action then keeps it.

## How the type is chosen

The title decides first, then the headings of the body. The first rule that matches wins:

1. Starts with "docs" or mentions documentation, a README or a typo: `documentation`.
2. Reads as a question ("How do I", "Is there", ends with `?`): `question`.
3. Says something crashes, throws, fails, hangs or no longer works: `bug`.
4. Starts with add, support, allow, feature (after an optional `scope:`): `enhancement`.
5. Mentions an error, an exception, or something wrong or unexpected: `bug`.
6. Asks for an option or the ability to do something: `enhancement`.

When the title says nothing, headings such as "Steps to reproduce" or "Expected" mean `bug`, and "Motivation" or "Use
case" mean `enhancement`. With no match, the issue gets no type and a person picks one.

## How the area is chosen

Each area in the [config file](../reference.md#the-config-file) has a list of words, such as its package id. The action
looks in three places and stops at the first that names an area:

1. The answer under a `### Package` heading, which an issue form with a "Package" field writes.
2. The title.
3. The body.

Words match whole, ignoring case, with an optional plural `s`. A longer name wins over a shorter one inside it, so
`MasonLab.DesignTokens.Tool` counts for the tool, not also for `MasonLab.DesignTokens`.

An edit to the issue runs the check again while `status: needs triage` is still on it, so a reporter can add the
missing package name.

## Other status labels

- `status: needs info`: you add it when you wait for the reporter. Their next comment removes it.
- A reopened issue loses `status: released` and `status: awaiting release` and gets `status: needs triage` again.
- Issues opened while the action wasn't installed get labelled on the next push to `main`, if they have no label at
  all.

---

Previous: [Getting started](../getting-started.md) · Next: [From fix to release](fix-to-release.md)
