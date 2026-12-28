// The first match wins. "scope: add x" reads like "add x".
const scope = String.raw`^(?:[\w@/.# -]{1,30}: )?`;
const titlePatterns = [
  ['documentation', /^docs?\b|\b(documentation|readme|typo)\b/i],
  ['question', /^(how (do|can|to)|is (it|there)|can (i|we)|question)\b|\?$/i],
  ['bug', /^(bug|fix)\b|\b(crash(es)?|throws?|fails?|broken|regression|hangs|deadlocks?|leaks?|no longer|(does(n't| not)|is(n't| not)) work(ing)?)\b/i],
  ['enhancement', new RegExp(String.raw`${scope}(feat(ure)?|add|support|allow|let|provide|introduce|implement)\b`, 'i')],
  ['bug', /\b(exceptions?|errors?|wrong(ly)?|incorrect(ly)?|unexpected(ly)?)\b/i],
  ['enhancement', /\b(options? (for|to)|feature request|support for|ability to)\b/i],
];
// The headings of an issue written without a form. A bug report can also have a "Why", so its headings go first.
const headingPatterns = [
  ['bug', /^((steps|how) to )?reproduc|^(actual|expected)\b|^stack trace\b/i],
  ['enhancement', /^(why|motivation|use case|proposal|proposed (api|solution|change)|feature request)\b/i],
];

/** The type label an issue points to, by its title and then its headings, or undefined when neither says. */
export function typeOf({ title, body }) {
  const text = (body ?? '').replace(/```[\s\S]*?```/g, '');
  const headings = [...text.matchAll(/^#{1,6}\s+(.+)$/gm)].map(([, heading]) => heading);
  const byTitle = titlePatterns.find(([, pattern]) => pattern.test(title.trim()));
  const byHeading = headingPatterns.find(([, pattern]) => headings.some((heading) => pattern.test(heading)));
  return (byTitle ?? byHeading)?.[0];
}
