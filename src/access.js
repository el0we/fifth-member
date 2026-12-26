// Checks the signed login that Cloudflare Access adds to each request.
// Without it, anyone who reached the Worker by another address could read the stats.
const bytes = s => Uint8Array.from(atob(s.replace(/-/g, '+').replace(/_/g, '/')), c => c.charCodeAt(0));
const part = s => JSON.parse(new TextDecoder().decode(bytes(s)));
let cache = { url: '', at: 0, keys: [] };

async function keysFor(url, get) {
  if (cache.url !== url || Date.now() - cache.at > 36e5) {
    const r = await get(`${url}/cdn-cgi/access/certs`);
    if (!r.ok) throw new Error(`Access keys: ${r.status}`);
    cache = { url, at: Date.now(), keys: (await r.json()).keys };
  }
  return cache.keys;
}

// True only for a valid, current login to this exact Access application.
export async function allowed(request, { ACCESS_TEAM_URL: url, ACCESS_AUD: aud }, get = fetch) {
  const token = request.headers.get('cf-access-jwt-assertion');
  if (!url || !aud || !token) return false;
  try {
    const [h, p, s] = token.split('.'), head = part(h), claims = part(p), now = Date.now() / 1000;
    if (head.alg !== 'RS256' || claims.iss !== url || ![].concat(claims.aud).includes(aud)) return false;
    if (!(claims.exp > now) || claims.nbf > now + 60) return false;
    const jwk = (await keysFor(url, u => get(u))).find(k => k.kid === head.kid);
    if (!jwk) return false;
    const alg = { name: 'RSASSA-PKCS1-v1_5', hash: 'SHA-256' };
    const key = await crypto.subtle.importKey('jwk', { kty: jwk.kty, n: jwk.n, e: jwk.e }, alg, false, ['verify']);
    return await crypto.subtle.verify(alg, key, bytes(s), new TextEncoder().encode(`${h}.${p}`));
  } catch (e) { console.error('Login check failed:', e); return false; }
}
