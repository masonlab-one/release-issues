/** The labels the action creates when a repository lacks them. A config file can change their color or description. */
export const defaultLabels = {
  bug: { color: 'd73a4a', description: "Something isn't working" },
  enhancement: { color: 'a2eeef', description: 'New feature or request' },
  documentation: { color: '0075ca', description: 'Improvements or additions to documentation' },
  question: { color: 'd876e3', description: 'Further information is requested' },
  'status: needs triage': { color: 'fbca04', description: 'Labels and milestone not checked yet' },
  'status: needs info': { color: 'f9d0c4', description: 'Waiting for an answer from the reporter' },
  'status: awaiting release': { color: 'c5def5', description: 'Fixed on main, not published yet' },
  'status: released': { color: '0e8a16', description: 'Published; the comment says in which version' },
};
