// The local server: pages, byte ranges (video seeking) and nothing outside the repo.
import assert from 'node:assert/strict';
import { spawn } from 'node:child_process';
import { get } from 'node:http';
import { join } from 'node:path';
import { after, before, test } from 'node:test';
import { ROOT } from '../catalog/index.mjs';

const PORT = 41730 + (process.pid % 200), ask = (path, headers = {}) => new Promise((res, rej) => get({ host: '127.0.0.1', port: PORT, path, headers }, (r) => { const b = []; r.on('data', (d) => b.push(d)); r.on('end', () => res({ status: r.statusCode, headers: r.headers, body: Buffer.concat(b) })); }).on('error', rej)); let proc;
before(() => new Promise((res, rej) => { proc = spawn(process.execPath, [join(ROOT, 'scripts/serve.mjs'), '--port', String(PORT)]); proc.stdout.once('data', res); proc.stderr.once('data', (d) => rej(new Error(String(d)))); })); after(() => proc.kill());
test('the comparison page and its data', async () => { assert.equal((await ask('/')).status, 302); const r = await ask('/showcase/'); assert.equal(r.status, 200); assert.match(String(r.body), /styles\.js/); assert.equal((await ask('/showcase/styles.js')).status, 200); });
test('byte ranges', async () => { const r = await ask('/story/rocket.js', { range: 'bytes=0-9' }); assert.equal(r.status, 206); assert.equal(r.body.length, 10); assert.match(r.headers['content-range'], /^bytes 0-9\//); });
test('nothing outside the repo, no hidden files', async () => { for (const p of ['/../../Windows/win.ini', '/%2e%2e/%2e%2e/etc/passwd', '/.git/config', '/nope.txt']) assert.equal((await ask(p)).status, 404, p); });
