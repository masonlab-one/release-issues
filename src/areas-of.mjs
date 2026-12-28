import { formAnswer } from './form-answer.mjs';

/**
 * The areas an issue is about. The Package answer decides, then the title, then the text: the first of them that names
 * an area wins, because a long text often mentions other parts in passing.
 */
export function areasOf(issue, areas = {}) {
  const sources = [formAnswer(issue.body, 'Package'), issue.title, issue.body ?? ''];
  for (const source of sources) {
    const found = matches(source, areas);
    if (found.length > 0) return found;
  }
  return [];
}

function matches(text, areas) {
  const hits = Object.entries(areas).flatMap(([area, { match }]) =>
    match.flatMap((term) => {
      // A plural counts. Not inside a longer name: "nx" is not in "nginx", MasonLab.Vault is not MasonLab.VaultX.
      const escaped = term.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
      const pattern = new RegExp(String.raw`(?<![\w@/])${escaped}s?(?!\w)`, 'gi');
      return [...text.matchAll(pattern)].map((hit) => ({ area, start: hit.index, end: hit.index + hit[0].length }));
    }),
  );
  // MasonLab.DesignTokens.Tool names the tool, not also the MasonLab.DesignTokens library inside its name.
  const length = ({ start, end }) => end - start;
  const contains = (outer, inner) =>
    outer.start <= inner.start && outer.end >= inner.end && length(outer) > length(inner);
  const whole = hits.filter((hit) => !hits.some((other) => contains(other, hit)));
  return [...new Set(whole.map(({ area }) => area))];
}
