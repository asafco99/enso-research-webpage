#!/usr/bin/env node
/**
 * Screenshot the local dev server at one or more widths.
 *
 *   node scripts/shot.mjs                          # all widths, full page
 *   node scripts/shot.mjs --widths 390,1440
 *   node scripts/shot.mjs --section 1              # just #section-1
 *   node scripts/shot.mjs --url http://localhost:5173
 *
 * Output goes to .shots/  — compare against reference/ by eye.
 *
 * Setup:  npm i -D playwright && npx playwright install chromium
 */

import { chromium } from 'playwright';
import { mkdir } from 'node:fs/promises';

const arg = (name, fallback) => {
  const i = process.argv.indexOf(`--${name}`);
  return i !== -1 && process.argv[i + 1] ? process.argv[i + 1] : fallback;
};

const url = arg('url', 'http://localhost:5173');
const widths = arg('widths', '390,768,1440').split(',').map(Number);
const section = arg('section', null);
const outDir = '.shots';

await mkdir(outDir, { recursive: true });

const browser = await chromium.launch();

for (const width of widths) {
  const page = await browser.newPage({
    viewport: { width, height: 900 },
    deviceScaleFactor: 2,
  });

  try {
    await page.goto(url, { waitUntil: 'networkidle', timeout: 15000 });
  } catch {
    console.error(`\nCould not reach ${url} — is the dev server running?\n`);
    await browser.close();
    process.exit(1);
  }

  // Let webfonts settle so type metrics are real.
  await page.evaluate(() => document.fonts.ready);
  await page.waitForTimeout(300);

  const name = section ? `section-${section}-${width}` : `page-${width}`;
  const path = `${outDir}/${name}.png`;

  if (section) {
    const el = await page.$(`#section-${section}`);
    if (!el) {
      console.error(`No element with id="section-${section}" found.`);
      await page.close();
      continue;
    }
    await el.screenshot({ path });
  } else {
    await page.screenshot({ path, fullPage: true });
  }

  console.log(`${path}  (${width}px)`);
  await page.close();
}

await browser.close();
