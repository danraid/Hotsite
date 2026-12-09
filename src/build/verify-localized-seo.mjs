import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';

const origin = process.env.PUBLIC_SITE_URL;
assert.ok(origin, 'PUBLIC_SITE_URL must be set');

const versions = [
  ['pt-BR', '/'],
  ['pt-PT', '/pt-pt/'],
  ['en', '/en/'],
  ['es', '/es/'],
];

const sitemap = readFileSync('dist/sitemap.xml', 'utf8');
const robots = readFileSync('dist/robots.txt', 'utf8');
assert.ok(robots.includes(`Sitemap: ${origin}/sitemap.xml`));
assert.equal((sitemap.match(/<loc>/g) ?? []).length, versions.length);

for (const [locale, path] of versions) {
  const html = readFileSync(`dist${path}index.html`, 'utf8');
  const head = html.split('</head>')[0];

  assert.ok(html.includes(`lang="${locale}"`), `language: ${locale}`);
  assert.ok(!head.includes('content="noindex"'), `indexability: ${locale}`);
  assert.ok(head.includes(`href="${origin}${path}"`), `canonical: ${locale}`);
  assert.ok(sitemap.includes(`<loc>${origin}${path}</loc>`), `sitemap: ${locale}`);

  for (const [language, destination] of [...versions, ['x-default', '/']]) {
    const alternate = `hreflang="${language}" href="${origin}${destination}"`;
    assert.ok(head.includes(alternate), `alternate: ${locale} to ${language}`);
    assert.ok(sitemap.includes(alternate), `sitemap alternate: ${language}`);
  }
}

console.log(
  'PASS: all four production-language pages, canonical URLs, hreflang, robots and sitemap',
);
