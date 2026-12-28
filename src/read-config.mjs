import { defaultLabels } from './default-labels.mjs';

const color = /^[0-9a-f]{6}$/i;

/**
 * The action's settings: the config file when the repository has one, otherwise one release built from the inputs.
 * `file` is the parsed config file or undefined. Throws an Error that says what to fix when the settings are invalid.
 */
export function readConfig(file, inputs) {
  const releases = file?.releases ?? [
    {
      workflow: inputs.releaseWorkflow || 'release.yml',
      tagPrefix: inputs.tagPrefix ?? 'v',
      ...(inputs.publishJob ? { publishJob: inputs.publishJob } : {}),
    },
  ];
  const config = {
    labels: { ...defaultLabels, ...file?.labels },
    areaColor: file?.areaColor ?? 'bfd4f2',
    releases: releases.map((release) => ({ areas: [], ...release })),
    areas: file?.areas ?? {},
  };
  check(config);
  return config;
}

function check({ labels, areaColor, releases, areas }) {
  const fail = (message) => {
    throw new Error(`release-issues config: ${message}`);
  };
  if (!Array.isArray(releases) || releases.length === 0) fail('"releases" needs at least one entry.');
  for (const [index, release] of releases.entries()) {
    if (typeof release.workflow !== 'string' || !release.workflow.endsWith('.yml') && !release.workflow.endsWith('.yaml')) {
      fail(`releases[${index}].workflow must be the file name of a workflow, such as "release.yml".`);
    }
    if (typeof release.tagPrefix !== 'string') fail(`releases[${index}].tagPrefix must be a string, such as "v".`);
    for (const area of release.areas) {
      if (!(area in areas)) fail(`releases[${index}] names the area "${area}", which "areas" doesn't define.`);
    }
    if (releases.length > 1 && release.areas.length === 0) {
      fail(`with several releases, each one lists the areas it ships: releases[${index}] lists none.`);
    }
  }
  for (const [name, { description, match }] of Object.entries(areas)) {
    if (!Array.isArray(match) || match.length === 0) fail(`areas.${name}.match needs at least one word.`);
    if (`area: ${name}`.length > 50 || (description ?? '').length > 100) {
      fail(`areas.${name}: GitHub allows 50 characters in a label name and 100 in its description.`);
    }
  }
  for (const [name, label] of Object.entries({ ...labels, area: { color: areaColor, description: '' } })) {
    if (!color.test(label.color ?? '')) fail(`the color of "${name}" must be 6 hex digits, such as "d73a4a".`);
  }
}
