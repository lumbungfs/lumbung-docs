<script lang="ts">
  import { page } from '$app/state';
  import { languageOf, pathIn, words } from '#lib/language.ts';

  const language = $derived(languageOf(page.url.pathname));
  const t = $derived(words[language]);
</script>

<svelte:head><title>{t.notFoundTitle} | Lumbung</title></svelte:head>

<main class="min-h-[calc(100dvh-3.75rem)] bg-surface">
  <div class="mx-auto max-w-6xl px-5 py-20 sm:px-8">
    <h1 class="text-[30px] font-semibold tracking-[-0.025em]">{page.status === 404 ? t.notFound : t.broken}</h1>
    <p class="mt-2 text-[17px] text-mute">{t.moved}</p>
    <a href={pathIn(language, '/docs')} class="btn-dark mt-6">{t.toDocs}</a>
  </div>
</main>
