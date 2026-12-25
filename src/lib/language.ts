/** Indonesian pages are under /id, the English ones at the same path without it. */
export type Language = 'en' | 'id';

export const site = 'https://lumbungfs.rynds.my.id';

export const languageOf = (path: string): Language => (/^\/id(\/|$)/.test(path) ? 'id' : 'en');

/** The address of the same page in [language]. */
export function pathIn(language: Language, path: string): string {
  const bare = path.replace(/^\/id(?=\/|$)/, '').replace(/\/$/, '');
  return language === 'id' ? `/id${bare}` : bare || '/';
}

/** The words around the pages. The landing page has its own in Landing.svelte. */
export const words = {
  en: {
    language: 'Language',
    theme: 'Switch between light and dark mode',
    docsPages: 'Docs pages',
    neighbours: 'Previous and next page',
    previous: 'Previous',
    next: 'Next',
    copy: 'Copy',
    copied: 'Copied',
    notFoundTitle: 'Page not found',
    notFound: 'This page does not exist',
    broken: 'Something went wrong',
    moved: 'The address may have changed or has a typo.',
    toDocs: 'Go to the docs',
  },
  id: {
    language: 'Bahasa',
    theme: 'Ganti mode terang atau gelap',
    docsPages: 'Halaman docs',
    neighbours: 'Halaman sebelum dan sesudah',
    previous: 'Sebelumnya',
    next: 'Berikutnya',
    copy: 'Salin',
    copied: 'Tersalin',
    notFoundTitle: 'Halaman tidak ditemukan',
    notFound: 'Halaman ini tidak ada',
    broken: 'Ada yang salah',
    moved: 'Mungkin alamatnya berubah atau salah ketik.',
    toDocs: 'Ke daftar docs',
  },
};
