import { test, expect, type Page } from '@playwright/test';
import AxeBuilder from '@axe-core/playwright';
import { allPages } from './pages';

const TAGS = ['wcag2a', 'wcag2aa', 'wcag21aa', 'wcag22aa', 'best-practice'];

async function audit(page: Page) {
  const { violations } = await new AxeBuilder({ page }).withTags(TAGS).analyze();
  const summary = violations.map((v) => ({
    id: v.id,
    impact: v.impact,
    help: v.help,
    targets: v.nodes.slice(0, 5).map((n) => n.target.join(' ')),
  }));
  expect(summary, JSON.stringify(summary, null, 2)).toEqual([]);
}

/** Abre todo lo que arranca cerrado (las 4 filas del acordeón de la home y el menú mobile) para auditarlo también. */
async function openEverything(page: Page) {
  for (const b of await page.locator('.acc-button').all()) {
    if ((await b.getAttribute('aria-expanded')) === 'false') await b.click();
  }
  const toggle = page.locator('[data-menu-toggle]');
  if (await toggle.isVisible()) await toggle.click();
}

for (const path of allPages()) {
  test(`axe ${path}`, async ({ page }) => {
    await page.goto(path);
    await page.waitForLoadState('networkidle');
    await audit(page); // estado inicial: en la home, las 4 filas del acordeón cerradas
    if (path === '/' || path === '/en/') {
      await expect(page.locator('.acc-button[aria-expanded="true"]')).toHaveCount(0);
    }
    await openEverything(page);
    await audit(page);
  });
}
