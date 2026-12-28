import assert from 'node:assert/strict';
import { readdir, readFile } from 'node:fs/promises';
import { test } from 'node:test';

const source = new URL('../src/', import.meta.url);
const camel = (file) => file.replace(/\.mjs$/, '').replace(/-(\w)/g, (_, letter) => letter.toUpperCase());

test('each source file exports one unit, named like the file', async () => {
  for (const file of (await readdir(source)).filter((name) => name !== 'main.mjs')) {
    const text = await readFile(new URL(file, source), 'utf8');
    const exported = [...text.matchAll(/^export (?:async )?(?:function|class|const) (\w+)/gm)].map((match) => match[1]);
    assert.equal(exported.length, 1, `${file} exports ${exported.join(', ')}`);
    assert.equal(exported[0].toLowerCase(), camel(file).toLowerCase(), file);
  }
});
