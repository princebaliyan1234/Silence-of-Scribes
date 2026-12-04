// npm run shot -- /route [/route2 ...]
// Starts `next dev` (so the /_dev pages exist), then takes full-page screenshots of each route
// at 1440 and 390 pixels wide into .shots/. If SHOT_URL is set, uses that server instead.
// Browser: SHOT_CHROME=/path/to/chrome, else /usr/bin/google-chrome if present, else Playwright's own.
import { spawn, execSync } from 'node:child_process';
import { existsSync, mkdirSync } from 'node:fs';
import { createRequire } from 'node:module';
import { join } from 'node:path';

const routes = process.argv.slice(2).filter((a) => a.startsWith('/'));
if (routes.length === 0) {
  console.error('Usage: npm run shot -- /route [/route2 ...]');
  process.exit(1);
}

function loadChromium() {
  const require = createRequire(import.meta.url);
  try {
    return require('playwright').chromium;
  } catch {
    const globalRoot = execSync('npm root -g').toString().trim();
    return createRequire(join(globalRoot, 'noop.js'))('playwright').chromium;
  }
}

const PORT = process.env.SHOT_PORT ?? '3111';
const base = process.env.SHOT_URL ?? `http://localhost:${PORT}`;
const widths = [1440, 390];
const outDir = '.shots';
mkdirSync(outDir, { recursive: true });

let server = null;

async function waitFor(url, ms) {
  const end = Date.now() + ms;
  while (Date.now() < end) {
    try {
      const res = await fetch(url);
      if (res.status < 500) return;
    } catch {
      // not up yet
    }
    await new Promise((r) => setTimeout(r, 500));
  }
  throw new Error(`Server did not answer at ${url} within ${ms / 1000}s`);
}

try {
  if (!process.env.SHOT_URL) {
    server = spawn('npx', ['next', 'dev', '-p', PORT], { stdio: 'ignore' });
    await waitFor(`${base}/`, 120000);
  }

  const chromium = loadChromium();
  const executablePath =
    process.env.SHOT_CHROME ?? (existsSync('/usr/bin/google-chrome') ? '/usr/bin/google-chrome' : undefined);
  const browser = await chromium.launch({ executablePath });

  for (const route of routes) {
    for (const width of widths) {
      const page = await browser.newPage({ viewport: { width, height: 900 } });
      await page.goto(`${base}${route}`, { waitUntil: 'networkidle' });
      const slug = route === '/' ? 'home' : route.replace(/^\//, '').replace(/[^a-zA-Z0-9]+/g, '-');
      const file = join(outDir, `${slug}-${width}.png`);
      await page.screenshot({ path: file, fullPage: true });
      console.log(`wrote ${file}`);
      await page.close();
    }
  }
  await browser.close();
} finally {
  if (server) server.kill();
}
