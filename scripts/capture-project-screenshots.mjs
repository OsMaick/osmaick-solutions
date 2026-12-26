import { chromium } from 'playwright';
import { mkdir } from 'node:fs/promises';
import { resolve } from 'node:path';

const captures = [
  { kind: 'stock', url: 'https://osmaick.github.io/stock-control/' },
  { kind: 'api', url: 'https://osmaick.github.io/api-rest-demo/' },
  { kind: 'dashboard', url: 'https://osmaick.github.io/business-dashboard/' },
  { kind: 'retail', url: 'https://supermercado-frontend-l87o.onrender.com/?portfolio_capture=welcome-redesign-20261225' },
  { kind: 'users', url: 'https://osmaick.github.io/user-access-management-portal/' },
];

const outputDirectory = resolve('public/assets/images');
await mkdir(outputDirectory, { recursive: true });

const browser = await chromium.launch({ headless: true });
try {
  for (const capture of captures) {
    const page = await browser.newPage({
      viewport: { width: 1600, height: 1000 },
      deviceScaleFactor: 2,
      colorScheme: 'light',
    });

    try {
      let response;
      for (let attempt = 1; attempt <= 6; attempt += 1) {
        response = await page.goto(capture.url, {
          waitUntil: 'domcontentloaded',
          timeout: 90000,
        });

        if (response && response.status() < 500) break;
        if (attempt < 6) {
          const delayMs = attempt * 5000;
          console.warn(`HTTP ${response?.status() ?? 'sin respuesta'} en ${capture.kind}; reintento ${attempt + 1}/6 en ${delayMs / 1000}s.`);
          await page.waitForTimeout(delayMs);
        }
      }

      if (!response || response.status() >= 400) {
        throw new Error(`HTTP ${response?.status() ?? 'sin respuesta'} al abrir ${capture.url} después de los reintentos.`);
      }

      await page.waitForLoadState('networkidle', { timeout: 20000 }).catch(() => {});
      await page.evaluate(async () => {
        await document.fonts.ready;
        await Promise.all(
          Array.from(document.images, (image) => image.decode().catch(() => {})),
        );
      });
      await page.addStyleTag({
        content: `*, *::before, *::after { caret-color: transparent !important; }`,
      });
      await page.waitForTimeout(1200);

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
