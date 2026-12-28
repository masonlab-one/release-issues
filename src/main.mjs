import { readFile } from 'node:fs/promises';
import { GitHub } from './github.mjs';
import { IssueBot } from './issue-bot.mjs';
import { readConfig } from './read-config.mjs';

const env = process.env;
const input = (name) => (env[`INPUT_${name.toUpperCase()}`] ?? '').trim();

try {
  const github = new GitHub(env.GITHUB_REPOSITORY, input('token'));
  const file = await github.jsonFile(input('config-file') || '.github/release-issues.json');
  const config = readConfig(file, {
    releaseWorkflow: input('release-workflow'),
    tagPrefix: input('tag-prefix'),
    publishJob: input('publish-job'),
  });
  const payload = JSON.parse(await readFile(env.GITHUB_EVENT_PATH, 'utf8'));
  const bot = new IssueBot(github, config, env.GITHUB_REPOSITORY, { author: input('comment-author') || undefined });
  await bot.handle(env.GITHUB_EVENT_NAME, payload);
} catch (error) {
  console.log(`::error::${error.message}`);
  process.exitCode = 1;
}
