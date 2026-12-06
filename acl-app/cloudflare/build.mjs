// Builds cloudflare/dist/worker.js: a Worker that serves the app files embedded in the script.
// (Cloudflare's static-asset upload can't be used from the cloud sandbox, so the files ride inside the script.)
// Usage, from acl-app/:  node cloudflare/build.mjs && npx wrangler deploy
import { readFileSync, mkdirSync, writeFileSync } from 'node:fs';
const files = {
  '/index.html': 'text/html; charset=utf-8',
  '/workouts.js': 'text/javascript; charset=utf-8',
  '/manifest.webmanifest': 'application/manifest+json',
  '/icon-180.png': 'image/png',
  '/icon-192.png': 'image/png',
  '/icon-512.png': 'image/png',
  '/umass-logo.webp': 'image/webp',
};
const table = Object.entries(files).map(([p, type]) =>
  `  ${JSON.stringify(p)}: [${JSON.stringify(type)}, ${JSON.stringify(readFileSync('.' + p).toString('base64'))}]`).join(',\n');
const src = `const FILES = {\n${table}\n};
const BIN = {};
for (const [p, [t, b]] of Object.entries(FILES)) BIN[p] = [t, Uint8Array.from(atob(b), c => c.charCodeAt(0))];
const BASE = { 'X-Robots-Tag': 'noindex, nofollow', 'Referrer-Policy': 'no-referrer', 'X-Frame-Options': 'DENY' };
export default {
  async fetch(req) {
    if (req.method !== 'GET' && req.method !== 'HEAD') return new Response('Method not allowed', { status: 405, headers: BASE });
    let p = new URL(req.url).pathname;
    if (p === '/' || p === '') p = '/index.html';
    const f = BIN[p];
    if (!f) return new Response('Not found', { status: 404, headers: BASE });
    const fresh = /\\.(html|js|webmanifest)$/.test(p);
    return new Response(req.method === 'HEAD' ? null : f[1], { headers: { ...BASE, 'Content-Type': f[0],
      'Cache-Control': fresh ? 'no-cache' : 'public, max-age=86400' } });
  }
};
`;
mkdirSync('cloudflare/dist', { recursive: true });
writeFileSync('cloudflare/dist/worker.js', src);
console.log('built cloudflare/dist/worker.js', src.length, 'bytes');
