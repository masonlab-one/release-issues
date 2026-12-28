import { readFile } from 'node:fs/promises';
import { readConfig } from '../src/read-config.mjs';

/** Real setups to test against: the repositories this action was first written for. */
export const repositories = JSON.parse(await readFile(new URL('./repositories.json', import.meta.url), 'utf8'));

/** The config of one of those repositories, as the action reads it. */
export const configFor = (name) => readConfig(repositories[name], {});
