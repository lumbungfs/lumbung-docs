<script lang="ts">
  import '@fontsource-variable/hanken-grotesk';
  import '../app.css';

  import { page } from '$app/state';
  import logo from '#lib/assets/logo.svg';
  import MoonIcon from 'phosphor-svelte/lib/MoonIcon';
  import SunIcon from 'phosphor-svelte/lib/SunIcon';

  let { children } = $props();

  // The pages are prerendered, so CSS and not state decides which icon shows.
  function toggleTheme() {
    const dark = getComputedStyle(document.documentElement).colorScheme === 'dark' || (!localStorage.theme && matchMedia('(prefers-color-scheme: dark)').matches);
    document.documentElement.dataset.theme = localStorage.theme = dark ? 'light' : 'dark';
  }
</script>

<svelte:head><link rel="icon" href={logo} /></svelte:head>

<header class="sticky top-0 z-10 border-b border-line bg-surface">
  <div class="mx-auto flex h-15 max-w-6xl items-center gap-2 px-5 sm:px-8">
    <a href="/" class="mr-auto flex items-center gap-2 rounded-md text-[18px] font-bold tracking-[-0.025em]">
      <img src={logo} alt="" width="26" height="26" /> Lumbung
    </a>
    <a href="/docs" class="btn px-3 hover:bg-hover" aria-current={page.url.pathname.startsWith('/docs') ? 'true' : undefined}>Docs</a>
    <button type="button" class="btn-icon" aria-label="Ganti mode terang atau gelap" onclick={toggleTheme}>
      <span class="icon-moon"><MoonIcon size={19} /></span>
      <span class="icon-sun"><SunIcon size={19} /></span>
    </button>
  </div>
</header>

{@render children()}
