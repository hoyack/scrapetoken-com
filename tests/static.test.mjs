import assert from 'node:assert/strict';
import { readFile, readdir, stat } from 'node:fs/promises';
import path from 'node:path';

const root = process.cwd();
const dist = path.join(root, 'dist');
const routes = new Map([
  ['index.html', 'https://scrapetoken.com/'],
  ['how-it-works/index.html', 'https://scrapetoken.com/how-it-works/'],
  ['use-cases/index.html', 'https://scrapetoken.com/use-cases/'],
  ['about/index.html', 'https://scrapetoken.com/about/'],
  ['waitlist/index.html', 'https://scrapetoken.com/waitlist/'],
  ['waitlist/thanks/index.html', 'https://scrapetoken.com/waitlist/thanks/'],
  ['privacy/index.html', 'https://scrapetoken.com/privacy/'],
  ['terms/index.html', 'https://scrapetoken.com/terms/'],
  ['disclosure/index.html', 'https://scrapetoken.com/disclosure/'],
  ['corrections/index.html', 'https://scrapetoken.com/corrections/'],
  ['404.html', 'https://scrapetoken.com/404.html'],
]);

async function walk(directory) {
  const output = [];
  for (const entry of await readdir(directory, { withFileTypes: true })) {
    const full = path.join(directory, entry.name);
    if (entry.isDirectory()) output.push(...await walk(full));
    else output.push(full);
  }
  return output;
}

const files = await walk(dist);
const htmlFiles = files.filter((file) => file.endsWith('.html'));
assert.equal(htmlFiles.length, routes.size, 'dist contains exactly the required HTML routes');
assert.ok(!files.some((file) => /(?:^|\/)(?:docs|tests|src)(?:\/|$)/.test(path.relative(dist, file))), 'dist excludes source, docs, and tests');

const broken = [];
for (const [relative, canonical] of routes) {
  const file = path.join(dist, relative);
  const html = await readFile(file, 'utf8');
  assert.match(html, /^<!doctype html>/i, `${relative}: HTML doctype`);
  assert.match(html, /<html lang="en">/, `${relative}: language`);
  assert.equal((html.match(/<h1(?:\s|>)/g) || []).length, 1, `${relative}: exactly one h1`);
  assert.match(html, /<title>[^<]+<\/title>/, `${relative}: title`);
  assert.match(html, /<meta name="description" content="[^"]+">/, `${relative}: description`);
  assert.ok(html.includes(`<link rel="canonical" href="${canonical}">`), `${relative}: canonical`);
  assert.match(html, /<meta property="og:image" content="https:\/\/scrapetoken\.com\/assets\/social-card\.png">/, `${relative}: social image`);
  assert.match(html, /<meta name="twitter:card" content="summary_large_image">/, `${relative}: Twitter card`);
  assert.match(html, /<link rel="icon" href="\/assets\/favicon\.svg" type="image\/svg\+xml">/, `${relative}: favicon`);
  assert.match(html, /<a class="skip-link" href="#main">Skip to content<\/a>/, `${relative}: skip link`);
  assert.match(html, /© 2026 Hoyack/, `${relative}: copyright`);
  assert.match(html, /ScrapeToken is a Hoyack portfolio property\. Built &amp; operated by Hoyack\./, `${relative}: ownership disclosure`);
  assert.match(html, /Not affiliated with any cryptocurrency\./, `${relative}: crypto disclosure`);
  assert.doesNotMatch(html, /https?:\/\/(?:fonts\.googleapis|fonts\.gstatic|use\.typekit)/i, `${relative}: no remote fonts`);
  assert.doesNotMatch(html, /gradient\(/i, `${relative}: no gradients`);

  for (const match of html.matchAll(/(?:href|src)="([^"]+)"/g)) {
    const reference = match[1].split('#')[0].split('?')[0];
    if (!reference || /^(?:https?:|mailto:|tel:|data:)/.test(reference)) continue;
    const target = reference.startsWith('/')
      ? path.join(dist, reference)
      : path.resolve(path.dirname(file), reference);
    let candidate = target;
    try {
      if ((await stat(target)).isDirectory()) candidate = path.join(target, 'index.html');
      await stat(candidate);
    } catch {
      broken.push(`${relative}: ${match[1]}`);
    }
  }
}
assert.deepEqual(broken, [], `broken local references:\n${broken.join('\n')}`);

const home = await readFile(path.join(dist, 'index.html'), 'utf8');
assert.match(home, /<title>ScrapeToken \| Data-to-Workflow Automation<\/title>/);
assert.match(home, /<meta name="description" content="Turn messy web and vendor data into reliable workflows\. A Hoyack portfolio concept\.">/);
assert.match(home, /Data → workflow automation · Hoyack portfolio/);
assert.match(home, /<h1>From messy sources to systems that move work<\/h1>/);
assert.match(home, /discrete, schema&#39;d, auditable unit of extracted data ready for a workflow handoff/i);
assert.match(home, />Join the waitlist<\/a>/);
assert.ok(home.includes('href="https://calendly.com/hoyack?utm_source=scrapetoken&amp;utm_medium=lp&amp;utm_campaign=wave2"'), 'locked pilot URL');
assert.match(home, />Talk to us about a pilot<\/a>/);
assert.match(home, /only sources you may lawfully access/i);
assert.match(home, /We do not bypass authentication, CAPTCHAs, paywalls, or source terms/i);

const formPage = await readFile(path.join(dist, 'waitlist/index.html'), 'utf8');
assert.match(formPage, /<form[^>]+name="scrapetoken-waitlist"[^>]+method="POST"[^>]+action="\/waitlist\/thanks\/"[^>]+data-netlify="true"[^>]+netlify-honeypot="bot-field"/);
assert.match(formPage, /<input type="hidden" name="form-name" value="scrapetoken-waitlist">/);
assert.match(formPage, /<input type="hidden" name="source" value="scrapetoken">/);
assert.match(formPage, /<input type="hidden" name="offer" value="service-orchard-adjacent">/);
for (const field of ['name', 'email', 'company', 'sources-needed', 'volume', 'privacy-consent', 'bot-field']) {
  assert.match(formPage, new RegExp(`(?:id|name)="${field}"`), `form contains ${field}`);
}
assert.match(formPage, /name="privacy-consent"[^>]+required/);
assert.match(formPage, /I consent to Hoyack using this information to respond to my request/);
assert.match(formPage, /Volume <span>\(optional\)<\/span>/);

const thanks = await readFile(path.join(dist, 'waitlist/thanks/index.html'), 'utf8');
assert.match(thanks, /Thanks — a Hoyack teammate will follow up within one business day\./);
assert.match(thanks, /<meta name="robots" content="noindex,follow">/);
const notFound = await readFile(path.join(dist, '404.html'), 'utf8');
assert.match(notFound, /<meta name="robots" content="noindex,follow">/);

const robots = await readFile(path.join(dist, 'robots.txt'), 'utf8');
assert.match(robots, /Sitemap: https:\/\/scrapetoken\.com\/sitemap\.xml/);
const sitemap = await readFile(path.join(dist, 'sitemap.xml'), 'utf8');
for (const canonical of [...routes.values()].filter((url) => !/thanks|404/.test(url))) {
  assert.ok(sitemap.includes(`<loc>${canonical}</loc>`), `sitemap contains ${canonical}`);
}
assert.ok(!sitemap.includes('/waitlist/thanks/'), 'sitemap excludes thank-you route');

const png = await readFile(path.join(dist, 'assets/social-card.png'));
assert.deepEqual([...png.subarray(0, 8)], [137, 80, 78, 71, 13, 10, 26, 10], 'social card is PNG');
assert.equal(png.readUInt32BE(16), 1200, 'social card width');
assert.equal(png.readUInt32BE(20), 630, 'social card height');

const netlify = await readFile(path.join(root, 'netlify.toml'), 'utf8');
assert.match(netlify, /publish = "dist"/);
assert.match(netlify, /command = "npm run build"/);
assert.match(netlify, /Content-Security-Policy/);
assert.match(netlify, /Cache-Control = "public, max-age=0, must-revalidate"/);

const allText = (await Promise.all(files.filter((file) => /\.(?:html|txt|xml|css|js)$/.test(file)).map((file) => readFile(file, 'utf8')))).join('\n');
assert.doesNotMatch(allText, /unlimited scraping/i);
const claimsText = allText
  .replaceAll('We do not bypass authentication, CAPTCHAs, paywalls, or source terms', '')
  .replaceAll('We do not claim to circumvent authentication, CAPTCHAs, paywalls, rate limits, robots directives, or source terms', '')
  .replaceAll('Do not use the site or any future service to obtain data without authorization, violate law or source terms, bypass authentication or technical controls', '');
assert.doesNotMatch(claimsText, /(?:bypass|circumvent).{0,30}(?:captcha|paywall|authentication)/i, 'no bypass claims outside explicit prohibitions');
assert.doesNotMatch(allText, /esoteric\.supply|Esoteric Supply|notify\/thanks/i, 'no reference-site residue');

console.log(`Static verification passed: ${routes.size} routes, locked copy/form/legal boundaries, SEO, assets, links, and isolated dist.`);
