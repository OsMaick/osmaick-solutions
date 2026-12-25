import { chromium } from 'playwright';
import { mkdir } from 'node:fs/promises';
import { resolve } from 'node:path';

const captures = [
  { kind: 'stock', url: 'https://osmaick.github.io/stock-control/' },
  { kind: 'api', url: 'https://osmaick.github.io/api-rest-demo/' },
  { kind: 'dashboard', url: 'https://osmaick.github.io/business-dashboard/' },
  { kind: 'retail', url: 'https://supermercado-frontend-l87o.onrender.com/' },
  { kind: 'users', url: 'https://osmaick.github.io/Prueba_hitts_Torres/' },
];

const outputDirectory = resolve('public/assets/images');
await mkdir(outputDirectory, { recursive: true });

const browser = await chromium.launch({ headless: true });
try {
  for (const capture of captures) {
    const page = await browser.newPage({
      viewport: { width: 1440, height: 900 },
      deviceScaleFactor: 1.5,
      colorScheme: 'light',
    });

    try {
      const response = await page.goto(capture.url, {
        waitUntil: 'domcontentloaded',
        timeout: 90000,
      });

      if (!response || response.status() >= 400) {
        throw new Error(`HTTP ${response?.status() ?? 'sin respuesta'} al abrir ${capture.url}`);
      }

      await page.waitForLoadState('networkidle', { timeout: 20000 }).catch(() => {});
      await page.evaluate(() => document.fonts.ready);
      await page.waitForTimeout(1800);

      const bodyText = await page.locator('body').innerText().catch(() => '');
      if (bodyText.trim().length < 20) {
        throw new Error(`La página ${capture.url} no presentó contenido suficiente.`);
      }

      const outputPath = resolve(outputDirectory, `project-${capture.kind}.png`);
      await page.screenshot({
        path: outputPath,
        type: 'png',
        fullPage: false,
        animations: 'disabled',
      });

      console.log(`Captura guardada: ${outputPath} | ${page.url()}`);
    } finally {
      await page.close();
    }
  }
} finally {
  await browser.close();
}
