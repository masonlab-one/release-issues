import assert from 'node:assert/strict';
import { test } from 'node:test';
import { defaultLabels } from '../src/default-labels.mjs';
import { readConfig } from '../src/read-config.mjs';
import { repositories } from './config-for.mjs';

test('without a config file, one release comes from the inputs', () => {
  assert.deepEqual(readConfig(undefined, {}).releases, [{ workflow: 'release.yml', tagPrefix: 'v', areas: [] }]);
  const config = readConfig(undefined, { releaseWorkflow: 'publish.yml', tagPrefix: 'release-', publishJob: 'npm' });
  assert.deepEqual(config.releases, [{ workflow: 'publish.yml', tagPrefix: 'release-', publishJob: 'npm', areas: [] }]);
  assert.deepEqual(config.areas, {});
  assert.deepEqual(config.labels, defaultLabels);
});

test('a config file can change a label and add its own', () => {
  const config = readConfig(
    { releases: [{ workflow: 'release.yml', tagPrefix: 'v' }], labels: { bug: { color: 'ff0000', description: 'Broken' } } },
    {},
  );
  assert.equal(config.labels.bug.color, 'ff0000');
  assert.equal(config.labels.question, defaultLabels.question);
});

test('every real setup it was written for is valid', () => {
  for (const [name, file] of Object.entries(repositories)) assert.doesNotThrow(() => readConfig(file, {}), name);
});

test('says what to fix in a config that cannot work', () => {
  const release = { workflow: 'release.yml', tagPrefix: 'v' };
  const cases = [
    [{ releases: [] }, /at least one entry/],
    [{ releases: [{ workflow: 'release', tagPrefix: 'v' }] }, /file name of a workflow/],
    [{ releases: [{ workflow: 'release.yml' }] }, /tagPrefix must be a string/],
    [{ releases: [{ ...release, areas: ['npm'] }] }, /area "npm", which "areas" doesn't define/],
    [{ releases: [release, { ...release, tagPrefix: 'npm-v' }] }, /each one lists the areas/],
    [{ releases: [release], areas: { npm: { description: 'x', match: [] } } }, /match needs at least one word/],
    [{ releases: [release], areas: { ['x'.repeat(50)]: { description: '', match: ['x'] } } }, /50 characters/],
    [{ releases: [release], labels: { bug: { color: 'red' } } }, /color of "bug" must be 6 hex digits/],
    [{ releases: [release], areaColor: '#bfd4f2' }, /color of "area" must be 6 hex digits/],
  ];
  for (const [file, message] of cases) assert.throws(() => readConfig(file, {}), message);
});

test('the default labels fit the limits GitHub sets', () => {
  for (const [name, { color, description }] of Object.entries(defaultLabels)) {
    assert.match(color, /^[0-9a-f]{6}$/, name);
    assert.ok(name.length <= 50 && description.length <= 100, name);
  }
});
