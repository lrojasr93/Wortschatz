// Puts the public website in dist/ for Cloudflare Pages (build command: node tools/site.js, output: dist).
// Only what visitors need goes in: the landing, legal pages, /app/, /en/ and their assets.
// Never tools/ (it holds the full artifact with all content), android/, .github/ or the old wortschatz.html.
'use strict';
const fs = require('fs'), path = require('path');
const ROOT = path.join(__dirname, '..'), OUT = path.join(ROOT, 'dist');
const PUBLIC = [
  'index.html', 'landing.js', 'stats.js', 'fonts.css', 'fonts', 'favicon.svg', 'apple-touch-icon.png', 'og.png',
  'privacidad.html', 'terminos.html', 'aviso-legal.html', 'borrar-cuenta.html', '.well-known', 'app', 'en',
];
fs.rmSync(OUT, { recursive: true, force: true });
fs.mkdirSync(OUT);
for (const p of PUBLIC) {
  const src = path.join(ROOT, p);
  if (!fs.existsSync(src)) throw new Error('missing ' + p);
  fs.cpSync(src, path.join(OUT, p), { recursive: true });
}
// Headers that GitHub Pages could not send.
fs.writeFileSync(path.join(OUT, '_headers'), `/*
  X-Content-Type-Options: nosniff
  Referrer-Policy: strict-origin-when-cross-origin
  X-Frame-Options: DENY
  Strict-Transport-Security: max-age=31536000
  Permissions-Policy: camera=(), geolocation=(), payment=()

/app/sw.js
  Cache-Control: no-cache
/en/sw.js
  Cache-Control: no-cache
`);
// Old links to the single-file copy go to the app.
fs.writeFileSync(path.join(OUT, '_redirects'), '/wortschatz.html /app/ 301\n');
let n = 0; (function count(d) { for (const f of fs.readdirSync(d, { withFileTypes: true })) f.isDirectory() ? count(path.join(d, f.name)) : n++; })(OUT);
console.log('dist/ ready:', n, 'files');
