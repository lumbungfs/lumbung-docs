<script lang="ts">
  import '@fontsource-variable/hanken-grotesk';
  import '../app.css';

  import { page } from '$app/state';
  import logo from '#lib/assets/logo.svg';
  import { languageOf, pathIn, words } from '#lib/language.ts';
  import MoonIcon from 'phosphor-svelte/lib/MoonIcon';
  import SunIcon from 'phosphor-svelte/lib/SunIcon';

  let { children } = $props();
  const path = $derived(page.url.pathname);
  const language = $derived(languageOf(path));
  const t = $derived(words[language]);

  // The build sets it too, see hooks.server.ts. This is for moving between pages.
  $effect(() => {
    document.documentElement.lang = language;
  });

  // The pages are prerendered, so CSS and not state decides which icon shows.
  function toggleTheme() {
    const dark = getComputedStyle(document.documentElement).colorScheme === 'dark' || (!localStorage.theme && matchMedia('(prefers-color-scheme: dark)').matches);
    document.documentElement.dataset.theme = localStorage.theme = dark ? 'light' : 'dark';
  }
</script>

<svelte:head><link rel="icon" href={logo} /></svelte:head>

<!-- The docs menu sticks right below it, so the line has to be part of the height. -->
<header class="sticky top-0 z-10 h-15 border-b border-line bg-surface">
  <div class="mx-auto flex h-full max-w-6xl items-center gap-2 px-5 sm:px-8">
    <a href={pathIn(language, '/')} class="mr-auto flex items-center gap-2 rounded-md text-[18px] font-bold tracking-[-0.025em]">
      <img src={logo} alt="" width="26" height="26" /> Lumbung
    </a>
    <a href={pathIn(language, '/docs')} class="btn px-3 hover:bg-hover" aria-current={pathIn('en', path).startsWith('/docs') ? 'true' : undefined}>Docs</a>
    <nav aria-label={t.language} class="flex items-center text-[14px] text-mute">
      {#each ['en', 'id'] as const as l (l)}
        {#if l === 'id'}<span aria-hidden="true">/</span>{/if}
        <a
          href={pathIn(l, path)}
          hreflang={l}
          lang={l}
          aria-label={l === 'en' ? 'English' : 'Bahasa Indonesia'}
          aria-current={l === language ? 'true' : undefined}
          class="rounded-md px-1.5 py-2 {l === language ? 'font-semibold text-ink' : 'hover:text-ink'}">{l.toUpperCase()}</a
        >
      {/each}
    </nav>
    <button type="button" class="btn-icon" aria-label={t.theme} onclick={toggleTheme}>
      <span class="icon-moon"><MoonIcon size={19} /></span>
      <span class="icon-sun"><SunIcon size={19} /></span>
    </button>
  </div>
</header>

{@render children()}
