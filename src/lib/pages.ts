interface Page {
  href: string;
  title: string;
  /** For search engines: the words people look for. */
  search: string;
  description: string;
  order: number;
}

/** Every docs page in both languages, from the frontmatter of its +page.svx. */
export const pages: Page[] = Object.entries(
  import.meta.glob<{ metadata: Omit<Page, 'href'> }>('../routes/**/+page.svx', { query: '?metadata', eager: true }),
)
  .map(([file, { metadata }]) => ({ ...metadata, href: file.replace('../routes', '').replace('/+page.svx', '') }))
  .sort((a, b) => a.order - b.order);
