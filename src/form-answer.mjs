/** The answer under a heading of an issue form, or an empty string. */
export function formAnswer(body, heading) {
  const lines = (body ?? '').split(/\r?\n/);
  const start = lines.findIndex((line) => line.trim() === `### ${heading}`);
  if (start < 0) return '';
  const end = lines.findIndex((line, index) => index > start && line.startsWith('### '));
  const answer = lines.slice(start + 1, end < 0 ? undefined : end).join('\n').trim();
  return answer === '_No response_' ? '' : answer;
}
