import assert from 'node:assert/strict';
import { execFile } from 'node:child_process';
import { mkdtemp, writeFile } from 'node:fs/promises';
import { createServer } from 'node:http';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { test } from 'node:test';
import { promisify } from 'node:util';

const run = promisify(execFile);

/** Runs the action as GitHub does, against a fake REST API that records every request. */
async function runAction({ event, payload, routes, inputs = {} }) {
  const requests = [];
  const server = createServer((request, response) => {
    let body = '';
    request.on('data', (chunk) => (body += chunk));
    request.on('end', () => {
      const path = request.url.replace('/repos/acme/widgets', '').split('?')[0];
      requests.push({ method: request.method, path, body: body ? JSON.parse(body) : undefined });
      const [status, answer] = routes[`${request.method} ${path}`] ?? [request.method === 'GET' ? 200 : 201, []];
      response.writeHead(status, { 'content-type': 'application/json' }).end(JSON.stringify(answer));
    });
  });
  await new Promise((resolve) => server.listen(0, resolve));
  const folder = await mkdtemp(join(tmpdir(), 'release-issues-'));
  await writeFile(join(folder, 'event.json'), JSON.stringify(payload));
  const env = {
    PATH: process.env.PATH,
    GITHUB_API_URL: `http://localhost:${server.address().port}`,
    GITHUB_REPOSITORY: 'acme/widgets',
    GITHUB_EVENT_NAME: event,
    GITHUB_EVENT_PATH: join(folder, 'event.json'),
    INPUT_TOKEN: 'token',
    'INPUT_CONFIG-FILE': '.github/release-issues.json',
    'INPUT_TAG-PREFIX': 'v',
    ...inputs,
  };
  try {
    const result = await run(process.execPath, [new URL('../src/main.mjs', import.meta.url).pathname], { env }).catch(
      (error) => error,
    );
    return { requests, stdout: result.stdout, code: result.code ?? 0 };
  } finally {
    server.close();
  }
}

test('labels a new issue in a repository with no config file', async () => {
  const { requests, code } = await runAction({
    event: 'issues',
    payload: { action: 'opened', issue: { number: 4 } },
    routes: {
      'GET /contents/.github/release-issues.json': [404, { message: 'Not Found' }],
      'GET /issues/4': [200, { number: 4, title: 'Crashes on start', body: '', labels: [] }],
    },
  });
  assert.equal(code, 0);
  assert.ok(requests.some((request) => request.method === 'POST' && request.path === '/labels'));
  const added = requests.find((request) => request.path === '/issues/4/labels');
  assert.deepEqual(added.body, { labels: ['status: needs triage', 'bug'] });
});

test('reads the config file and stops with an error that says what to fix', async () => {
  const file = Buffer.from(JSON.stringify({ releases: [{ workflow: 'release', tagPrefix: 'v' }] })).toString('base64');
  const { stdout, code, requests } = await runAction({
    event: 'issues',
    payload: { action: 'opened', issue: { number: 4 } },
    routes: { 'GET /contents/.github/release-issues.json': [200, { content: file }] },
  });
  assert.equal(code, 1);
  assert.match(stdout, /::error::release-issues config: releases\[0\]\.workflow must be the file name/);
  assert.equal(requests.length, 1);
});
