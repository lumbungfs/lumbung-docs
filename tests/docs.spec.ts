import { expect, test as base, type Page } from '@playwright/test';
import { existsSync, readdirSync, readFileSync } from 'node:fs';

const site = 'https://lumbungfs.rynds.my.id';
const github = 'https://github.com/lumbungfs';
const languages = ['en', 'id'] as const;
type Language = (typeof languages)[number];
const prefix = { en: '', id: '/id' };

const read = (file: string) => readFileSync(file, 'utf8').replaceAll('\r\n', '\n');
const list = (folder: string) => readdirSync(folder, { recursive: true, encoding: 'utf8' }).map((f) => f.replaceAll('\\', '/'));

/** The address of every page, from the files, so a new page is tested without changing this file. */
const hrefs = list('src/routes')
  .filter((f) => /(^|\/)\+page\.(svx|svelte)$/.test(f))
  .map((f) => `/${f}`.replace(/\/\+page\.\w+$/, '') || '/');
const languageOf = (href: string): Language => (href === '/id' || href.startsWith('/id/') ? 'id' : 'en');
const bare = (href: string) => href.replace(/^\/id(?=\/|$)/, '') || '/';

/** Every docs page with its frontmatter, in the order of the menu. */
const docs = hrefs
  .filter((href) => bare(href).startsWith('/docs'))
  .map((href) => {
    const text = read(`src/routes${href}/+page.svx`);
    const meta = (key: string) => text.match(new RegExp(`^${key}: '?(.+?)'?$`, 'm'))?.[1] ?? '';
    return { href, text, title: meta('title'), search: meta('search'), description: meta('description'), order: Number(meta('order')) };
  })
  .sort((a, b) => a.order - b.order);
const docsIn = (language: Language) => docs.filter((p) => languageOf(p.href) === language);

/** What differs around the pages. */
const words = {
  en: { title: 'Lumbung | Self-hosted file storage for your home server', install: 'How to install', choose: 'Choose how to install', menu: 'Docs pages', ends: 'Previous and next page', notFound: 'Page not found', toDocs: 'Go to the docs' },
  id: { title: 'Lumbung | Penyimpanan file self-hosted di server sendiri', install: 'Cara pasang', choose: 'Pilih cara pasang', menu: 'Halaman docs', ends: 'Halaman sebelum dan sesudah', notFound: 'Halaman tidak ditemukan', toDocs: 'Ke daftar docs' },
};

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

test('every page exists in both languages', () => {
  const [en, id] = languages.map((l) => hrefs.filter((h) => languageOf(h) === l).map(bare).sort());
  expect(en!.length).toBeGreaterThan(5);
  expect(id).toEqual(en);
});

for (const language of languages) {
  test(`every page has its own title, description and place in the menu, ${language}`, () => {
    const pages = docsIn(language);
    for (const p of pages) {
      expect(p.title, p.href).not.toBe('');
      expect(p.search, p.href).not.toBe('');
      expect(p.description, p.href).not.toBe('');
    }
    expect(new Set(pages.map((p) => p.title)).size).toBe(pages.length);
    expect(pages.map((p) => p.order)).toEqual(pages.map((_, i) => i + 1));
  });
}

test('both languages have the same order and the same code', () => {
  const code = (text: string) => text.match(/^```[\s\S]*?^```$/gm);
  for (const en of docsIn('en')) {
    const id = docs.find((p) => p.href === `/id${en.href}`)!;
    expect(id.order, en.href).toBe(en.order);
    expect(id.description, en.href).not.toBe(en.description);
    expect(code(id.text), en.href).toEqual(code(en.text));
  }
});

// The build also refuses links to missing pages and headings. This reads the finished site,
// and sees links that end up in the other language.
test('no dead links, and every page links within its language', () => {
  const html = new Map(hrefs.map((href) => [href, read(`build${href === '/' ? '/index' : href}.html`)]));
  let checked = 0;
  for (const [from, text] of html) {
    for (const [tag, link] of text.matchAll(/<a\s[^>]*?href="([^"]*)"[^>]*>/g)) {
      if (/^(https?|mailto):/.test(link!)) continue;
      const [path, id] = link!.split('#');
      const target = path || from;
      expect(html.has(target), `${from} links to ${link}`).toBe(true);
      if (id) expect(html.get(target), `${from} links to ${link}`).toContain(` id="${decodeURIComponent(id)}"`);
      if (!tag.includes('hreflang=')) expect(languageOf(target), `${from} links to ${link}`).toBe(languageOf(from));
      checked++;
    }
  }
  expect(checked).toBeGreaterThan(hrefs.length * 10);
});

test('what search engines see of every page', () => {
  const titles = new Set<string>();
  for (const href of hrefs) {
    const text = read(`build${href === '/' ? '/index' : href}.html`);
    const links = [...text.matchAll(/<link rel="(canonical|alternate)"(?: hreflang="([^"]+)")? href="([^"]+)"/g)].map((m) => [m[2] ?? m[1], m[3]]);
    const en = site + bare(href);
    const id = `${site}/id${bare(href)}`.replace(/\/$/, '');
    expect(text, href).toContain(`<html lang="${languageOf(href)}">`);
    expect(Object.fromEntries(links), href).toEqual({ canonical: languageOf(href) === 'en' ? en : id, en, id, 'x-default': en });
    expect(links, href).toHaveLength(4);
    // Search engines cut off longer ones.
    const title = [...text.matchAll(/<title>([^<]+)<\/title>/g)].map((m) => m[1]!);
    const description = [...text.matchAll(/<meta name="description" content="([^"]+)"/g)].map((m) => m[1]!);
    expect([title.length, description.length], href).toEqual([1, 1]);
    expect(title[0]!.length, href).toBeLessThanOrEqual(60);
    expect(description[0]!.length, href).toBeLessThanOrEqual(160);
    titles.add(title[0]!);

    // The preview when a link is shared.
    const og = Object.fromEntries([...text.matchAll(/<meta property="og:(\w+)" content="([^"]+)"/g)].map((m) => [m[1], m[2]]));
    expect(og, href).toMatchObject({ title: title[0], description: description[0], url: languageOf(href) === 'en' ? en : id });
    expect(existsSync(og.image!.replace(site, 'build')), og.image).toBe(true);

    const data = JSON.parse(text.match(/<script type="application\/ld\+json">(.+?)<\/script>/)![1]!) as { '@graph': { '@type': string }[] };
    expect(data['@graph'].map((d) => d['@type']), href).toEqual(bare(href) === '/' ? ['WebSite', 'SoftwareApplication'] : ['BreadcrumbList']);
  }
  expect(titles.size, 'every title is different').toBe(hrefs.length);
});

test('robots.txt and the sitemap show every page', () => {
  expect(read('build/robots.txt')).toContain(`Sitemap: ${site}/sitemap.xml`);
  const urls = [...read('build/sitemap.xml').matchAll(/<loc>([^<]+)<\/loc>/g)].map((m) => m[1]!.replace(site, ''));
  expect(urls.sort()).toEqual([...hrefs].sort());
});

test('old addresses move permanently to the Indonesian page', () => {
  const { redirects } = JSON.parse(read('vercel.json')) as { redirects: { source: string; destination: string; permanent: boolean }[] };
  expect(redirects.map((r) => r.source).sort()).toEqual(['keamanan', 'konfigurasi', 'masalah', 'pasang', 'pemakaian'].map((s) => `/docs/${s}`));
  for (const r of redirects) {
    expect(r.permanent, r.source).toBe(true);
    expect(hrefs, r.source).not.toContain(r.source);
    expect(hrefs, r.source).toContain(r.destination);
    expect(languageOf(r.destination), r.source).toBe('id');
  }
});

for (const p of docs) {
  test(`page ${p.href}`, async ({ page }) => {
    await page.goto(p.href);
    await expect(page).toHaveTitle(`${p.search} | Lumbung`);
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

for (const language of languages) {
  const t = words[language];
  const home = prefix[language] || '/';

  test(`landing page, ${language}`, async ({ page }) => {
    await page.goto(home);
    await expect(page).toHaveTitle(t.title);
    await expect(page.getByRole('img', { name: 'Lumbung' })).toBeVisible();
    for (const width of [390, 320]) {
      await page.setViewportSize({ width, height: 800 });
      expect(await sideways(page), `${width} wide`).toBeLessThanOrEqual(0);
    }
    await expect(page.getByRole('link', { name: 'GitHub', exact: true })).toHaveAttribute('href', github);
    await expect(page.getByRole('link', { name: 'lumbungfs@rynds.my.id' })).toHaveAttribute('href', 'mailto:lumbungfs@rynds.my.id');
    await page.getByRole('link', { name: t.install, exact: true }).click();
    await expect(page.getByRole('heading', { name: t.choose })).toBeInViewport();
  });

  test(`menu, next and previous, ${language}`, async ({ page }) => {
    const pages = docsIn(language);
    await page.goto(pages[0]!.href);
    const ends = page.getByRole('navigation', { name: t.ends });
    for (const p of pages.slice(1)) {
      await ends.getByRole('link').last().click();
      await expect(page).toHaveTitle(`${p.search} | Lumbung`);
      await expect(page).toHaveURL(p.href);
    }
    await page.getByRole('navigation', { name: t.menu }).getByRole('link', { name: pages[1]!.title }).click();
    await expect(page).toHaveURL(pages[1]!.href);
  });

  test(`unknown address, ${language}`, async ({ page }) => {
    const answer = await page.goto(`${prefix[language]}/tidak-ada`);
    expect(answer!.status()).toBe(404);
    await expect(page).toHaveTitle(`${t.notFound} | Lumbung`);
    await expect(page.locator('html')).toHaveAttribute('lang', language);
    await expect(page.getByRole('link', { name: t.toDocs })).toHaveAttribute('href', `${prefix[language]}/docs`);
  });
}

test.describe('with a browser in Indonesian', () => {
  test.use({ locale: 'id-ID' });

  test('EN / ID opens the same page, and nothing else changes the language', async ({ page }) => {
    await page.goto('/');
    await expect(page).toHaveTitle(words.en.title);
    await expect(page).toHaveURL('/');
    await page.goto('/docs/install');
    const now = async (href: string, language: Language) => {
      await expect(page).toHaveURL(href);
      await expect(page).toHaveTitle(`${docs.find((p) => p.href === href)!.search} | Lumbung`);
      await expect(page.locator('html')).toHaveAttribute('lang', language);
      await expect(page.locator('header [hreflang][aria-current]')).toHaveText(language.toUpperCase());
      await expect(page.locator('link[rel=canonical]')).toHaveAttribute('href', site + href);
    };
    await now('/docs/install', 'en');
    await page.getByRole('link', { name: 'Bahasa Indonesia' }).click();
    await now('/id/docs/install', 'id');
    await page.getByRole('link', { name: 'English' }).click();
    await now('/docs/install', 'en');
  });
});

test('the menu stays in place while scrolling', async ({ page }) => {
  for (const height of [700, 5000]) {
    await page.setViewportSize({ width: 1366, height }); // 5000: a page shorter than the screen
    await page.goto('/id/docs/start');
    const menu = page.getByRole('navigation', { name: words.id.menu });
    const { y } = (await menu.boundingBox())!;
    for (const to of [1, 400, 100_000]) {
      await page.evaluate((to) => scrollTo(0, to), to);
      expect((await menu.boundingBox())!.y, `${height} high, scrolled to ${to}`).toBeCloseTo(y, 0);
    }
  }
});

test('the copy button copies the code and shows a check mark', async ({ page, context }) => {
  await context.grantPermissions(['clipboard-read', 'clipboard-write']);
  for (const [href, copy, copied] of [['/docs/start', 'Copy', 'Copied'], ['/id/docs/start', 'Salin', 'Tersalin'], ['/', 'Copy', 'Copied']] as const) {
    await page.goto(href);
    const block = page.locator('pre').last();
    const button = page.getByRole('button', { name: copy, exact: true }).last();
    await expect(page.getByRole('button', { name: copy, exact: true })).toHaveCount(await page.locator('pre').count());
    await expect(button).toHaveCSS('opacity', '0');
    await block.hover();
    await expect(button).toHaveCSS('opacity', '1');
    await button.click();
    await expect(page.getByRole('button', { name: copied, exact: true })).toBeVisible();
    const text = await page.evaluate(() => navigator.clipboard.readText());
    expect(text.replaceAll('\r\n', '\n')).toBe((await block.textContent())!.trim());
    await expect(page.getByRole('button', { name: copied, exact: true })).toHaveCount(0); // and back again
  }
});

test('dark mode is remembered', async ({ page }) => {
  await page.goto('/');
  const background = () => page.locator('header').evaluate((e) => getComputedStyle(e).backgroundColor);
  const light = await background();
  await page.getByRole('button', { name: 'Switch between light and dark mode' }).click();
  const dark = await background();
  expect(dark).not.toBe(light);
  await page.goto('/id/docs');
  expect(await background()).toBe(dark);
});
