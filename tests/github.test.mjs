// Run with npm test on Node 22.6+ with built-in TypeScript stripping.
import assert from 'node:assert/strict';
import test from 'node:test';
import {getJSON, summarize} from '../src/github.ts';

test('aggregates repository metrics and treats missing languages separately', () => {
  const repo = (language, stars, forks) => ({ language, stargazers_count: stars, forks_count: forks });
  const sample = [repo(null, 4, 1), repo('Python', 3, 2), repo('Python', 1, 0)];
  const saved = structuredClone(sample);
  assert.deepEqual(summarize(sample), {
    stars: 8, forks: 3, languages: [['Python', 2], ['Unspecified', 1]]
  });
  assert.deepEqual(sample, saved);
  assert.deepEqual(summarize([]), {stars: 0, forks: 0, languages: []});
});

test('forwards cancellation and the GitHub JSON header', async t => {
  const controller = new AbortController();
  t.mock.method(globalThis, 'fetch', async (url, options) => {
    assert.equal(url, 'https://api.github.com/users/example');
    assert.equal(options.headers.Accept, 'application/vnd.github+json');
    assert.equal(options.signal, controller.signal);
    options.signal.throwIfAborted();
    return Response.json({login: 'example'});
  });
  assert.deepEqual(await getJSON('users/example', controller.signal), {login:'example'});
  controller.abort();
  await assert.rejects(getJSON('users/example', controller.signal), {name: 'AbortError'});
});

test('distinguishes missing users, access limits and server errors', async t => {
  const controller = new AbortController();
  let status;
  t.mock.method(globalThis, 'fetch', async () => new Response(null, {status}));
  for (const [code, expected] of [[404,/not found/], [403,/limit/], [429,/limit/], [502,/502/]]) {
    status = code;
    await assert.rejects(getJSON('users/example', controller.signal), expected);
  }
});
