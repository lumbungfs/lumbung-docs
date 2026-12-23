interface Page {
  href: string;
  title: string;
  description: string;
  order: number;
}

/** Every docs page, from the frontmatter of its +page.svx. */
export const pages: Page[] = Object.entries(
  import.meta.glob<{ metadata: Omit<Page, 'href'> }>('../routes/docs/**/+page.svx', { query: '?metadata', eager: true }),
)
  .map(([file, { metadata }]) => ({ ...metadata, href: file.replace('../routes', '').replace('/+page.svx', '') }))
  .sort((a, b) => a.order - b.order);
