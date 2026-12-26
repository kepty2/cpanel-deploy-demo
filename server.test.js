'use strict';
const test = require('node:test');
const assert = require('node:assert/strict');
const { handle } = require('./server');
const { version } = require('./package.json');
function request(url) {
  const res = { writeHead(status, headers) { this.status = status; this.headers = headers; }, end(body) { this.body = body; } };
  handle({ url }, res);
  return res;
}
test('home identifies the release and disables caching', () => {
  const res = request('/');
  assert.equal(res.status, 200);
  assert.ok(res.body.includes('Version ' + version));
  assert.equal(res.headers['Cache-Control'], 'no-store');
});
test('health endpoint exposes exact running version', () => {
  const res = request('/health');
  assert.equal(res.status, 200);
  assert.deepEqual(JSON.parse(res.body), { status: 'ok', version });
});
test('unknown route returns 404', () => assert.equal(request('/not-found').status, 404));
