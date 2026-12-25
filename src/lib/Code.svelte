<!-- A copy button on the <pre> inside. -->
<script lang="ts">
  import { page } from '$app/state';
  import { languageOf, words } from '#lib/language.ts';
  import CheckIcon from 'phosphor-svelte/lib/CheckIcon';
  import CopyIcon from 'phosphor-svelte/lib/CopyIcon';
  import type { Snippet } from 'svelte';

  let { children }: { children?: Snippet } = $props();
  const t = $derived(words[languageOf(page.url.pathname)]);
  let box: HTMLElement;
  let copied = $state(false);
  let timer: ReturnType<typeof setTimeout> | undefined;

  async function copy() {
    const pre = box.querySelector('pre')!;
    try {
      await navigator.clipboard.writeText(pre.textContent.trim());
    } catch {
      // The browser refused: select it, so Ctrl+C works.
      getSelection()?.selectAllChildren(pre);
      return;
    }
    copied = true;
    clearTimeout(timer);
    timer = setTimeout(() => (copied = false), 2000);
  }
</script>

<div bind:this={box} class="group relative">
  {@render children?.()}
  <!-- Always there on a touch screen, which has no hover. -->
  <button
    type="button"
    class="absolute top-2 right-2 grid size-9 place-items-center rounded-lg border border-line bg-surface transition duration-150 group-hover:opacity-100 hover:bg-hover focus-visible:opacity-100 active:scale-90 motion-reduce:transition-none pointer-fine:opacity-0 {copied
      ? 'text-accent pointer-fine:opacity-100'
      : 'text-mute hover:text-ink'}"
    aria-label={copied ? t.copied : t.copy}
    title={copied ? t.copied : t.copy}
    onclick={copy}
  >
    <span class="col-start-1 row-start-1 transition duration-200 motion-reduce:transition-none {copied ? 'scale-50 opacity-0' : ''}"><CopyIcon size={17} /></span>
    <span class="col-start-1 row-start-1 transition duration-200 motion-reduce:transition-none {copied ? '' : 'scale-50 -rotate-45 opacity-0'}"><CheckIcon size={17} weight="bold" /></span>
  </button>
  <span class="sr-only" role="status">{copied ? t.copied : ''}</span>
</div>
