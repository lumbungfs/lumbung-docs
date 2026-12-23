import { expect, test as base, type Page } from '@playwright/test';
import { readdirSync, readFileSync } from 'node:fs';

// Dead links need no test: the build refuses links to missing pages and headings.

/** Every docs page with its frontmatter, so a new page is tested without changing this file. */
const pages = readdirSync('src/routes/docs', { recursive: true, encoding: 'utf8' })
  .map((f) => f.replaceAll('\\', '/'))
  .filter((f) => f.endsWith('+page.svx'))
  .map((f) => {
    const text = readFileSync(`src/routes/docs/${f}`, 'utf8');
    const meta = (key: string) => text.match(new RegExp(`^${key}: (.+)$`, 'm'))?.[1]?.trim() ?? '';
    return { href: `/docs/${f}`.replace(/\/\+page\.svx$/, ''), title: meta('title'), description: meta('description'), order: Number(meta('order')) };
  })
  .sort((a, b) => a.order - b.order);

// Any error in the page fails the test, whatever it was about.
const test = base.extend<{ errors: void }>({
  errors: [
    async ({ page }, use) => {
      const errors: string[] = [];
      page.on('pageerror', (e) => errors.push(e.stack ?? e.message));
      await use();
      expect(errors, 'errors in the page').toEqual([]);
    },
    { auto: true },
  ],
});

const sideways = (page: Page) => page.evaluate(() => document.documentElement.scrollWidth - innerWidth);

test('every page has its own title, description and place in the menu', () => {
  expect(pages.length).toBeGreaterThan(5);
  for (const p of pages) {
    expect(p.title, p.href).not.toBe('');
    expect(p.description, p.href).not.toBe('');
  }
  expect(new Set(pages.map((p) => p.title)).size).toBe(pages.length);
  expect(pages.map((p) => p.order)).toEqual(pages.map((_, i) => i + 1));
});

for (const p of pages) {
  test(`page ${p.href}`, async ({ page }) => {
    await page.goto(p.href);
    await expect(page).toHaveTitle(`${p.title} | Lumbung`);
    await expect(page.getByRole('heading', { level: 1 })).toHaveText(p.title);
    // Leftover markdown outside code means something was not converted.
    const text = await page.locator('article').evaluate((e) => {
      const copy = e.cloneNode(true) as HTMLElement;
      copy.querySelectorAll('pre, code').forEach((c) => c.remove());
      return copy.textContent;
    });
    expect(text).not.toMatch(/\*\*|\]\(|\|---|^#+ /m);
    expect(await sideways(page), 'fits a computer screen').toBeLessThanOrEqual(0);
    await page.setViewportSize({ width: 390, height: 800 });
    expect(await sideways(page), 'fits a phone').toBeLessThanOrEqual(0);
  });
}

test('landing page', async ({ page }) => {
  await page.goto('/');
  await expect(page).toHaveTitle('Lumbung | Simpan file di server sendiri');
  await expect(page.locator('main img:visible')).toHaveCount(1);
  expect(await page.locator('main img:visible').evaluate((i: HTMLImageElement) => i.decode().then(() => i.naturalWidth))).toBeGreaterThan(0);
  await page.setViewportSize({ width: 390, height: 800 });
  expect(await sideways(page)).toBeLessThanOrEqual(0);
  await page.getByRole('link', { name: 'Cara pasang' }).click();
  await expect(page.getByRole('heading', { name: 'Pilih cara pasang' })).toBeInViewport();
});

test('menu, next and previous', async ({ page }) => {
  await page.goto(pages[0]!.href);
  const ends = page.getByRole('navigation', { name: 'Halaman sebelum dan sesudah' });
  for (const p of pages.slice(1)) {
    await ends.getByRole('link').last().click();
    await expect(page).toHaveTitle(`${p.title} | Lumbung`);
  }
  await page.getByRole('navigation', { name: 'Halaman docs' }).getByRole('link', { name: pages[1]!.title }).click();
  await expect(page).toHaveURL(pages[1]!.href);
});

test('dark mode is remembered', async ({ page }) => {
  await page.goto('/');
  const background = () => page.locator('header').evaluate((e) => getComputedStyle(e).backgroundColor);
  const light = await background();
  await page.getByRole('button', { name: 'Ganti mode terang atau gelap' }).click();
  const dark = await background();
  expect(dark).not.toBe(light);
  await page.goto('/docs');
  expect(await background()).toBe(dark);
});

test('unknown address', async ({ page }) => {
  const answer = await page.goto('/tidak-ada');
  expect(answer!.status()).toBe(404);
  await expect(page).toHaveTitle('Halaman tidak ditemukan | Lumbung');
  await expect(page.getByRole('link', { name: 'Ke daftar docs' })).toBeVisible();
});
