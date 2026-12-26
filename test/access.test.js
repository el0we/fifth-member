import test from 'node:test';
import assert from 'node:assert/strict';
import { allowed } from '../src/access.js';

const url = 'https://team.example', env = { ACCESS_TEAM_URL: url, ACCESS_AUD: 'app' };
const alg = { name: 'RSASSA-PKCS1-v1_5', hash: 'SHA-256', modulusLength: 2048, publicExponent: new Uint8Array([1, 0, 1]) };
const good = await crypto.subtle.generateKey(alg, true, ['sign', 'verify']), other = await crypto.subtle.generateKey(alg, true, ['sign', 'verify']);
const jwk = { ...await crypto.subtle.exportKey('jwk', good.publicKey), kid: 'k' };
const get = async () => Response.json({ keys: [jwk] });
const b64 = x => Buffer.from(typeof x === 'string' ? x : JSON.stringify(x)).toString('base64url');
async function ask(claims = {}, { key = good.privateKey, head = {}, e = env } = {}) {
  const body = `${b64({ alg: 'RS256', kid: 'k', ...head })}.${b64({ iss: url, aud: ['app'], exp: Date.now() / 1000 + 60, ...claims })}`;
  const sig = Buffer.from(await crypto.subtle.sign(alg.name, key, Buffer.from(body))).toString('base64url');
  return allowed(new Request('https://x/', { headers: { 'cf-access-jwt-assertion': `${body}.${sig}` } }), e, get);
}
test('only a valid login to this app opens the stats', async () => {
  assert.equal(await ask(), true);
  assert.equal(await ask({ aud: ['another'] }), false);
  assert.equal(await ask({ iss: 'https://evil.example' }), false);
  assert.equal(await ask({ exp: 1 }), false);
  assert.equal(await ask({ exp: undefined }), false);
  assert.equal(await ask({}, { key: other.privateKey }), false);
  assert.equal(await ask({}, { head: { alg: 'none' } }), false);
  assert.equal(await ask({}, { e: { ACCESS_TEAM_URL: '', ACCESS_AUD: '' } }), false);
  assert.equal(await allowed(new Request('https://x/'), env, get), false);
  assert.equal(await allowed(new Request('https://x/', { headers: { 'cf-access-jwt-assertion': 'junk' } }), env, get), false);
});
