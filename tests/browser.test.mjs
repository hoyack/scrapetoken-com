import assert from 'node:assert/strict';
import { createReadStream } from 'node:fs';
import { mkdir, readFile, stat } from 'node:fs/promises';
import { createServer } from 'node:http';
import path from 'node:path';
import { chromium } from 'playwright';

const dist = path.resolve('dist');
const screenshotDir = process.env.SCREENSHOT_DIR || 'artifacts';
const routes = ['/', '/how-it-works/', '/use-cases/', '/about/', '/waitlist/', '/privacy/', '/terms/', '/disclosure/', '/corrections/', '/waitlist/thanks/'];
const mime = { '.css': 'text/css; charset=utf-8', '.html': 'text/html; charset=utf-8', '.js': 'text/javascript; charset=utf-8', '.png': 'image/png', '.svg': 'image/svg+xml', '.txt': 'text/plain; charset=utf-8', '.xml': 'application/xml; charset=utf-8' };

const server = createServer(async (request, response) => {
  const url = new URL(request.url, 'http://localhost');
  let file = path.resolve(dist, `.${decodeURIComponent(url.pathname)}`);
  let statusCode = 200;
  try {
    if (!file.startsWith(`${dist}${path.sep}`) && file !== dist) throw new Error('invalid path');
    if ((await stat(file)).isDirectory()) file = path.join(file, 'index.html');
    await stat(file);
  } catch {
    file = path.join(dist, '404.html');
    statusCode = 404;
  }
  response.writeHead(statusCode, { 'Content-Type': mime[path.extname(file)] || 'application/octet-stream' });
  createReadStream(file).pipe(response);
});
await new Promise((resolve, reject) => {
  server.once('error', reject);
  server.listen(0, '127.0.0.1', resolve);
});
const { port } = server.address();
const base = `http://127.0.0.1:${port}`;
await mkdir(screenshotDir, { recursive: true });

const browser = await chromium.launch({ headless: true });
try {
  for (const viewport of [{ name: 'desktop', width: 1440, height: 1000 }, { name: 'mobile', width: 360, height: 800 }]) {
    const page = await browser.newPage({ viewport });
    const errors = [];
    const failed = [];
    page.on('console', (message) => { if (message.type() === 'error') errors.push(message.text()); });
    page.on('pageerror', (error) => errors.push(error.message));
    page.on('requestfailed', (request) => failed.push(`${request.url()}: ${request.failure()?.errorText}`));

    for (const route of routes) {
      const response = await page.goto(`${base}${route}`, { waitUntil: 'networkidle' });
      assert.equal(response.status(), 200, `${viewport.name} ${route}: HTTP 200`);
      assert.equal(await page.locator('h1').count(), 1, `${viewport.name} ${route}: one h1`);
      const overflow = await page.evaluate(() => document.documentElement.scrollWidth - document.documentElement.clientWidth);
      assert.ok(overflow <= 1, `${viewport.name} ${route}: no horizontal overflow (difference ${overflow}px)`);
    }

    const missing = await page.goto(`${base}/route-that-does-not-exist`, { waitUntil: 'networkidle' });
    assert.equal(missing.status(), 404, `${viewport.name}: custom 404 status`);
    errors.length = 0; // Chromium reports the expected 404 navigation as a console resource error.
    await page.goto(`${base}/`, { waitUntil: 'networkidle' });
    assert.equal(await page.getByRole('heading', { level: 1 }).textContent(), 'From messy sources to systems that move work');
    assert.equal(await page.getByRole('link', { name: 'Join the waitlist', exact: true }).first().getAttribute('href'), '/waitlist/');
    assert.equal(await page.getByRole('link', { name: 'Talk to us about a pilot', exact: true }).first().getAttribute('href'), 'https://calendly.com/hoyack?utm_source=scrapetoken&utm_medium=lp&utm_campaign=wave2');
    await page.screenshot({ path: path.join(screenshotDir, `home-${viewport.name}.png`), fullPage: true });

    if (viewport.name === 'mobile') {
      const toggle = page.locator('[data-nav-toggle]');
      assert.equal(await toggle.getAttribute('aria-expanded'), 'false');
      await toggle.click();
      assert.equal(await toggle.getAttribute('aria-expanded'), 'true');
      assert.ok(await page.locator('[data-nav-menu]').isVisible(), 'mobile menu opens');
      await page.keyboard.press('Escape');
      assert.equal(await toggle.getAttribute('aria-expanded'), 'false');
    }

    assert.deepEqual(errors, [], `${viewport.name}: zero console/page errors: ${errors.join('; ')}`);
    assert.deepEqual(failed, [], `${viewport.name}: zero failed requests: ${failed.join('; ')}`);
    await page.close();
  }

  const page = await browser.newPage({ viewport: { width: 1280, height: 900 } });
  await page.goto(`${base}/waitlist/`, { waitUntil: 'networkidle' });
  const form = page.locator('form[name="scrapetoken-waitlist"]');
  assert.equal(await form.getAttribute('method'), 'POST');
  assert.equal(await form.getAttribute('action'), '/waitlist/thanks/');
  assert.equal(await form.getAttribute('data-netlify'), 'true');
  assert.equal(await form.getAttribute('netlify-honeypot'), 'bot-field');
  for (const label of ['Name', 'Work email', 'Company', 'Sources needed', 'Volume (optional)']) {
    assert.equal(await page.getByLabel(label, { exact: true }).count(), 1, `form label: ${label}`);
  }
  assert.equal(await page.getByRole('checkbox').isChecked(), false);
  assert.equal(await page.getByRole('checkbox').getAttribute('required'), '');
  assert.equal(await page.locator('input[name="source"]').getAttribute('value'), 'scrapetoken');
  assert.equal(await page.locator('input[name="offer"]').getAttribute('value'), 'service-orchard-adjacent');
  await page.getByLabel('Name', { exact: true }).fill('Ada Operator');
  await page.getByLabel('Work email', { exact: true }).fill('ada@example.com');
  await page.getByLabel('Company', { exact: true }).fill('Example Operations');
  await page.getByLabel('Sources needed', { exact: true }).fill('Permissioned vendor portal exports');
  await page.getByRole('checkbox').check();
  assert.equal(await page.locator('form:valid').count(), 1, 'completed form passes native validation');
  await page.close();
} finally {
  await browser.close();
  await new Promise((resolve) => server.close(resolve));
}

console.log(`Browser verification passed: ${routes.length} routes at desktop/mobile, 404, menu, links, form, overflow, screenshots, and zero console errors.`);
