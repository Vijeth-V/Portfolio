// Runs after `ng build`. Writes a Netlify `_headers` file with a strict Content-Security-Policy.
//
// Every inline <script> the browser would execute (the theme bootstrap in index.html and Angular's
// hydration/event-replay snippets) is allowed by its exact SHA-256 hash, so injected scripts are
// blocked even if an attacker finds a way to put markup on the page. Non-executable blocks
// (JSON-LD, Angular's ng-state JSON) are skipped.
import { createHash } from 'node:crypto';
import { readFileSync, readdirSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

const OUT = 'dist/vijeth-portfolio/browser';
// Every prerendered page (index.html, about/index.html, ...) plus 404.html. Angular's event-replay
// snippet lists the events each page uses, so its hash can differ from page to page.
const PAGES = readdirSync(OUT, { recursive: true }).filter((f) => String(f).endsWith('.html'));
const EXECUTABLE = /^(|text\/javascript|application\/javascript|module)$/i;

const hashes = new Set();
for (const page of PAGES) {
  const html = readFileSync(join(OUT, page), 'utf8');
  for (const [, attrs, body] of html.matchAll(/<script\b([^>]*)>([\s\S]*?)<\/script>/gi)) {
    if (/\bsrc\s*=/.test(attrs)) continue;
    const type = /\btype\s*=\s*["']?([^"'\s>]+)/i.exec(attrs)?.[1] ?? '';
    if (!EXECUTABLE.test(type)) continue;
    hashes.add(`'sha256-${createHash('sha256').update(body, 'utf8').digest('base64')}'`);
  }
}

// Google Analytics 4 hosts, per Google's CSP guide for GA4.
const GA_SCRIPT = 'https://*.googletagmanager.com';
const GA_CONNECT = 'https://*.google-analytics.com https://*.analytics.google.com https://*.googletagmanager.com';
const GA_IMG = 'https://*.google-analytics.com https://*.googletagmanager.com';
const EMAILJS = 'https://api.emailjs.com';

const csp = [
  "default-src 'self'",
  `script-src 'self' ${[...hashes].join(' ')} ${GA_SCRIPT}`,
  // Angular adds component styles as <style> tags at runtime, so inline styles must stay allowed.
  "style-src 'self' 'unsafe-inline'",
  `img-src 'self' data: ${GA_IMG}`,
  "font-src 'self'",
  `connect-src 'self' ${EMAILJS} ${GA_CONNECT}`,
  "manifest-src 'self'",
  "object-src 'none'",
  "base-uri 'self'",
  "form-action 'self'",
  "frame-ancestors 'none'",
  'upgrade-insecure-requests',
].join('; ');

writeFileSync(join(OUT, '_headers'), `/*\n  Content-Security-Policy: ${csp}\n`);
console.log(`CSP written to ${OUT}/_headers (${hashes.size} inline script hashes from ${PAGES.length} pages)`);
