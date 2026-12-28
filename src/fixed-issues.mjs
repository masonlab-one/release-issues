const reference = String.raw`#\d+(?:(?:\s*,\s*(?:and\s+)?|\s+and\s+)#\d+)*`;
const closing = new RegExp(String.raw`\b(?:fix(?:es|ed)?|close[sd]?|resolve[sd]?):?\s+(${reference})\b`, 'gi');
// "For" is an ordinary word, so it counts only at the start of a line: "For #16", "- For #16 and #17".
const forIssue = new RegExp(String.raw`^\s*(?:[-*]\s+)?for:?\s+(${reference})\b`, 'gim');

/** The issue numbers a commit message or pull request says it fixes. "Part of #16" is not one. */
export function fixedIssues(text) {
  const plain = (text ?? '')
    .replace(/<!--[\s\S]*?-->/g, '')
    .replace(/```[\s\S]*?```/g, '')
    .replace(/`[^`\n]*`/g, '');
  const numbers = [closing, forIssue].flatMap((pattern) =>
    [...plain.matchAll(pattern)].flatMap((match) => match[1].match(/\d+/g).map(Number)),
  );
  return [...new Set(numbers)];
}
