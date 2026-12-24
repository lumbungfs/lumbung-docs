<script lang="ts">
  import { page } from '$app/state';
  import { languageOf, pathIn, site } from '#lib/language.ts';

  // [data] is what search engines read about the page, see https://schema.org.
  let { title, description, data }: { title: string; description: string; data: object[] } = $props();
  const path = $derived(page.url.pathname);
  const language = $derived(languageOf(path));
  const url = $derived(site + pathIn(language, path));
  const json = $derived(JSON.stringify({ '@context': 'https://schema.org', '@graph': data }).replaceAll('<', '\\u003c'));
</script>

<svelte:head>
  <title>{title}</title>
  <meta name="description" content={description} />
  <meta name="robots" content="max-image-preview:large" />
  <link rel="canonical" href={url} />
  <link rel="alternate" hreflang="en" href={site + pathIn('en', path)} />
  <link rel="alternate" hreflang="id" href={site + pathIn('id', path)} />
  <link rel="alternate" hreflang="x-default" href={site + pathIn('en', path)} />
  <meta property="og:type" content="website" />
  <meta property="og:site_name" content="Lumbung" />
  <meta property="og:locale" content={language === 'id' ? 'id_ID' : 'en_US'} />
  <meta property="og:url" content={url} />
  <meta property="og:title" content={title} />
  <meta property="og:description" content={description} />
  <meta property="og:image" content="{site}/og-{language}.png" />
  <meta property="og:image:width" content="1200" />
  <meta property="og:image:height" content="630" />
  <meta name="twitter:card" content="summary_large_image" />
  {@html `<script type="application/ld+json">${json}</` + 'script>'}
</svelte:head>
