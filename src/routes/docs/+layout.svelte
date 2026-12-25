<script lang="ts">
  import { page } from '$app/state';
  import { languageOf, pathIn, site, words } from '#lib/language.ts';
  import { pages as all } from '#lib/pages.ts';
  import Seo from '#lib/Seo.svelte';

  let { children } = $props();
  const language = $derived(languageOf(page.url.pathname));
  const t = $derived(words[language]);
  const pages = $derived(all.filter((p) => languageOf(p.href) === language));
  const i = $derived(pages.findIndex((p) => p.href === page.url.pathname.replace(/\/$/, '')));
  const current = $derived(pages[i]);
  const previous = $derived(pages[i - 1]);
  const next = $derived(pages[i + 1]);
  let menu: HTMLDetailsElement;

  const trail = $derived([
    { name: 'Lumbung', href: pathIn(language, '/') },
    { name: 'Docs', href: pathIn(language, '/docs') },
    ...(i > 0 ? [{ name: current!.title, href: current!.href }] : []),
  ]);
  const breadcrumbs = $derived({
    '@type': 'BreadcrumbList',
    itemListElement: trail.map((t, n) => ({ '@type': 'ListItem', position: n + 1, name: t.name, item: site + t.href })),
  });
</script>

<Seo title="{current?.search} | Lumbung" description={current?.description ?? ''} data={[breadcrumbs]} />

{#snippet links()}
  <ul class="flex flex-col gap-0.5">
    {#each pages as p (p.href)}
      <li>
        <a
          href={p.href}
          aria-current={p === current ? 'page' : undefined}
          class="block rounded-lg px-2.5 py-1.5 text-[15px] {p === current ? 'bg-hover font-semibold' : 'text-ink/80 hover:bg-wash'}"
          onclick={() => (menu.open = false)}>{p.title}</a
        >
      </li>
    {/each}
  </ul>
{/snippet}

<div class="min-h-[calc(100dvh-3.75rem)] bg-surface">
  <div class="mx-auto flex max-w-6xl flex-col px-5 sm:px-8 md:flex-row md:gap-14">
    <nav aria-label={t.docsPages} class="sticky top-15 hidden h-[calc(100dvh-3.75rem)] w-48 shrink-0 overflow-y-auto py-9 md:-ml-2.5 md:block">{@render links()}</nav>
    <details bind:this={menu} class="mt-5 rounded-lg border border-line md:hidden">
      <summary class="px-3.5 py-2.5 text-[15px] font-medium">{current?.title}</summary>
      <nav aria-label={t.docsPages} class="px-1.5 pb-1.5">{@render links()}</nav>
    </details>

    <main class="min-w-0 max-w-2xl flex-1 py-9 pb-24">
      <h1 class="text-[30px] leading-tight font-semibold tracking-[-0.025em]">{current?.title}</h1>
      <p class="mt-2 text-[17px] leading-7 text-mute">{current?.description}</p>
      <article class="prose mt-8">{@render children()}</article>

      <nav aria-label={t.neighbours} class="mt-16 flex justify-between gap-6 border-t border-line pt-5 text-[15px]">
        {#if previous}<a href={previous.href} class="rounded"><span class="block text-[13.5px] text-mute">{t.previous}</span><span class="font-medium">{previous.title}</span></a>{/if}
        {#if next}<a href={next.href} class="ml-auto rounded text-right"><span class="block text-[13.5px] text-mute">{t.next}</span><span class="font-medium">{next.title}</span></a>{/if}
      </nav>
    </main>
  </div>
</div>
