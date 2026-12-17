import { test, expect, type Page } from '@playwright/test';
import { allPages } from './pages';

/** Datos del elemento con foco: si es visible, si tiene indicador de foco y si queda en pantalla. */
async function focusInfo(page: Page) {
  // Espera a que termine el scroll (scroll-behavior: smooth) antes de medir.
  await page.evaluate(
    () =>
      new Promise<void>((resolve) => {
        let last = -1, stable = 0;
        const tick = () => {
          if (scrollY === last && ++stable > 3) return resolve();
          if (scrollY !== last) stable = 0;
          last = scrollY;
          requestAnimationFrame(tick);
        };
        tick();
      }),
  );
  return page.evaluate(() => {
    const el = document.activeElement as HTMLElement | null;
    if (!el || el === document.body) return null;
    const cs = getComputedStyle(el);
    const r = el.getBoundingClientRect();
    const outline = cs.outlineStyle !== 'none' && parseFloat(cs.outlineWidth) >= 2;
    return {
      key: `${el.tagName.toLowerCase()}${el.id ? '#' + el.id : ''}|${(el.getAttribute('href') ?? '')}|${(el.textContent ?? '').trim().slice(0, 40)}`,
      visible: r.width > 0 && r.height > 0 && cs.visibility !== 'hidden',
      indicator: outline,
      inViewport: r.bottom > 0 && r.top < innerHeight && r.right > 0 && r.left < innerWidth,
      size: { w: Math.round(r.width), h: Math.round(r.height) },
    };
  });
}

/** Elementos que deberían recibir foco con Tab (visibles, no deshabilitados). */
async function tabbableCount(page: Page) {
  return page.evaluate(() => {
    const sel = 'a[href], button:not([disabled]), [tabindex]:not([tabindex="-1"]), input, select, textarea';
    return [...document.querySelectorAll<HTMLElement>(sel)].filter((el) => {
      const r = el.getBoundingClientRect();
      return r.width > 0 && r.height > 0 && getComputedStyle(el).visibility !== 'hidden' && el.tabIndex >= 0;
    }).length;
  });
}

for (const path of allPages()) {
  test(`teclado ${path}`, async ({ page }) => {
    await page.goto(path);
    await page.waitForLoadState('networkidle');

    // 1. El primer Tab va al link "Saltar al contenido", visible, y Enter lleva el foco al <main>.
    await page.keyboard.press('Tab');
    const first = await focusInfo(page);
    expect(first?.key, 'el primer elemento enfocable es el skip link').toContain('#contenido');
    expect(first?.visible && first?.inViewport, 'el skip link se ve al recibir foco').toBe(true);
    await page.keyboard.press('Enter');
    expect(await page.evaluate(() => document.activeElement?.id)).toBe('contenido');

    // 2. Recorrido completo con Tab: cada parada tiene indicador de foco visible y queda en pantalla.
    await page.goto(path);
    await page.waitForLoadState('networkidle');
    const expected = await tabbableCount(page);
    const seen: string[] = [];
    const problems: string[] = [];
    for (let i = 0; i < expected + 5; i++) {
      await page.keyboard.press('Tab');
      const f = await focusInfo(page);
      if (!f) break; // volvió al documento: fin del recorrido
      if (seen.includes(f.key) && seen[0] === f.key) break;
      seen.push(f.key);
      if (!f.visible) problems.push(`sin tamaño visible: ${f.key}`);
      if (!f.indicator) problems.push(`sin indicador de foco: ${f.key}`);
      if (!f.inViewport) problems.push(`fuera de pantalla al enfocar: ${f.key}`);
      if (f.size.w < 24 || f.size.h < 24) {
        // Los links dentro de un párrafo están exceptuados por WCAG 2.5.8 (en línea con el texto).
        const inline = await page.evaluate(() => getComputedStyle(document.activeElement!).display === 'inline');
        if (!inline) problems.push(`objetivo menor a 24×24 (${f.size.w}×${f.size.h}): ${f.key}`);
      }
    }
    expect(problems, problems.join('\n')).toEqual([]);
    expect(seen.length, 'Tab alcanza todos los elementos enfocables').toBeGreaterThanOrEqual(expected);

    // 3. Shift+Tab recorre el mismo orden al revés.
    const back: string[] = [];
    for (let i = 0; i < 3; i++) {
      await page.keyboard.press('Shift+Tab');
      back.push((await focusInfo(page))?.key ?? 'body');
    }
    const last = seen.length - 1;
    expect(back.slice(1)).toEqual([seen[last - 1], seen[last - 2]].filter(Boolean).slice(0, 2));
  });
}

test('acordeón de la home: las 4 filas empiezan cerradas', async ({ page }) => {
  for (const path of ['/', '/en/']) {
    await page.goto(path);
    const buttons = page.locator('.acc-button');
    await expect(buttons).toHaveCount(4);
    for (const b of await buttons.all()) {
      await expect(b).toHaveAttribute('aria-expanded', 'false');
      await expect(page.locator(`#${await b.getAttribute('aria-controls')}`)).toBeHidden();
    }
  }
});

test('"Ver mi trabajo" abre la fila 01 y baja hasta ella (con Enter)', async ({ page }) => {
  for (const path of ['/', '/en/']) {
    await page.goto(path);
    const row = page.locator('#trabajo .acc-button');
    await page.locator('.hero a[href="#trabajo"]').focus();
    await page.keyboard.press('Enter');
    await expect(row).toHaveAttribute('aria-expanded', 'true');
    await expect(page.locator('#trabajo-panel')).toBeVisible();
    await expect(page.locator('#trabajo')).toBeInViewport();
    expect(page.url()).toContain('#trabajo');
    // Con el hash ya en la URL, volver a activarlo también la abre.
    await row.click();
    await expect(row).toHaveAttribute('aria-expanded', 'false');
    await page.evaluate(() => scrollTo(0, 0));
    await page.locator('.hero a[href="#trabajo"]').click();
    await expect(row).toHaveAttribute('aria-expanded', 'true');
  }
});

test('entrar con #trabajo en la URL abre la fila 01', async ({ page }) => {
  for (const path of ['/#trabajo', '/en/#trabajo']) {
    await page.goto(path);
    await expect(page.locator('#trabajo .acc-button')).toHaveAttribute('aria-expanded', 'true');
    await expect(page.locator('#trabajo-panel')).toBeVisible();
    await expect(page.locator('#trabajo')).toBeInViewport();
    await expect(page.locator('#como-trabajo .acc-button')).toHaveAttribute('aria-expanded', 'false');
  }
});

test('acordeón de la home: Enter y Espacio abren y cierran', async ({ page }) => {
  for (const path of ['/', '/en/']) {
    await page.goto(path);
    const b = page.locator('.acc-button').nth(1);
    await expect(b).toHaveAttribute('aria-expanded', 'false');
    await b.focus();
    await page.keyboard.press('Enter');
    await expect(b).toHaveAttribute('aria-expanded', 'true');
    await expect(page.locator(`#${await b.getAttribute('aria-controls')}`)).toBeVisible();
    await page.keyboard.press('Space');
    await expect(b).toHaveAttribute('aria-expanded', 'false');
    await expect(page.locator(`#${await b.getAttribute('aria-controls')}`)).toBeHidden();
  }
});

test('menú mobile: abre con Enter, Esc lo cierra y devuelve el foco', async ({ page }, info) => {
  test.skip(info.project.name !== 'mobile-375', 'solo mobile');
  for (const path of ['/', '/en/', '/como-trabajo', '/trabajo/miniprestamos']) {
    await page.goto(path);
    const toggle = page.locator('[data-menu-toggle]');
    // El selector de idioma está siempre visible en la barra.
    await expect(page.locator('.lang--bar')).toBeVisible();
    await toggle.focus();
    await page.keyboard.press('Enter');
    await expect(toggle).toHaveAttribute('aria-expanded', 'true');
    await page.keyboard.press('Tab');
    expect(await page.evaluate(() => !!document.activeElement?.closest('#site-menu'))).toBe(true);
    await page.keyboard.press('Escape');
    await expect(toggle).toHaveAttribute('aria-expanded', 'false');
    await expect(toggle).toBeFocused();
    await expect(page.locator('#site-menu')).toBeHidden();
  }
});

test('sin JavaScript, los paneles del acordeón y la nav se ven', async ({ browser }) => {
  const ctx = await browser.newContext({ javaScriptEnabled: false, viewport: { width: 375, height: 812 } });
  const page = await ctx.newPage();
  await page.goto('/');
  for (const panel of await page.locator('.acc-panel').all()) await expect(panel).toBeVisible();
  await expect(page.locator('nav.primary')).toBeVisible();
  await ctx.close();
});
