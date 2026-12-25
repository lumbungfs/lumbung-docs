<!-- The app, drawn with HTML and CSS: nothing to download, sharp everywhere, and it follows the theme.
     Icons and colours are those of ../lumbung-web/src/lib/components. -->
<script lang="ts">
  import logo from '#lib/assets/logo.svg';
  import type { Language } from '#lib/language.ts';
  import CaretDownIcon from 'phosphor-svelte/lib/CaretDownIcon';
  import ClockCounterClockwiseIcon from 'phosphor-svelte/lib/ClockCounterClockwiseIcon';
  import DotsThreeIcon from 'phosphor-svelte/lib/DotsThreeIcon';
  import FilePdfIcon from 'phosphor-svelte/lib/FilePdfIcon';
  import FileTextIcon from 'phosphor-svelte/lib/FileTextIcon';
  import FilmStripIcon from 'phosphor-svelte/lib/FilmStripIcon';
  import HardDriveIcon from 'phosphor-svelte/lib/HardDriveIcon';
  import ImageIcon from 'phosphor-svelte/lib/ImageIcon';
  import ListBulletsIcon from 'phosphor-svelte/lib/ListBulletsIcon';
  import MagnifyingGlassIcon from 'phosphor-svelte/lib/MagnifyingGlassIcon';
  import MusicNotesIcon from 'phosphor-svelte/lib/MusicNotesIcon';
  import PlusIcon from 'phosphor-svelte/lib/PlusIcon';
  import SquaresFourIcon from 'phosphor-svelte/lib/SquaresFourIcon';
  import TableIcon from 'phosphor-svelte/lib/TableIcon';

  let { label, language }: { label: string; language: Language } = $props();

  const collections = [
    ['Recent', ClockCounterClockwiseIcon],
    ['Photos', ImageIcon],
    ['Videos', FilmStripIcon],
    ['Music', MusicNotesIcon],
    ['Documents', FileTextIcon],
  ] as const;

  const green = 'text-[light-dark(#1c7a43,#74cf98)]';
  const red = 'text-[light-dark(#b92c2c,#f48f8f)]';
  const blue = 'text-[light-dark(#1f5fb8,#86b6f5)]';
  const pink = 'text-[light-dark(#ad2f6d,#ee8fbd)]';
  const orange = 'text-[light-dark(#bf4124,#f59a80)]';

  const names = $derived(
    language === 'id'
      ? ['Dokumen', 'Pajak 2025', 'Surat rumah', 'Anggaran bulanan.xlsx', 'Kontrak sewa.pdf', 'Resep nenek.docx', 'Foto keluarga.jpg', 'Rekaman rapat.mp3', 'Ulang tahun Rara.mp4']
      : ['Documents', 'Taxes 2025', 'House papers', 'Monthly budget.xlsx', 'Rental contract.pdf', 'Family recipes.docx', 'Family photo.jpg', 'Meeting recording.mp3', 'Birthday party.mp4'],
  );
  /** The rows under the title: date, size, icon and its colour. Folders have no icon here. */
  const rows = [
    ['28 Mar', ''],
    ['14 Jul 2025', ''],
    ['21 Dec', '84.0 KB', TableIcon, green],
    ['18 Dec', '1.3 MB', FilePdfIcon, red],
    ['11 Dec', '46.0 KB', FileTextIcon, blue],
    ['2 Dec', '920 KB', ImageIcon, green],
    ['9 Nov', '18.0 MB', MusicNotesIcon, pink],
    ['30 Oct', '39.3 MB', FilmStripIcon, orange],
  ] as const;
</script>

<div role="img" aria-label={label} class="mt-14 flex overflow-hidden rounded-xl border border-line bg-page text-[14px] select-none">
  <div class="hidden w-54 shrink-0 flex-col px-3 pt-5 pb-3 md:flex">
    <div class="flex items-center gap-2 px-2 text-[17px] font-bold tracking-[-0.025em]"><img src={logo} alt="" width="24" height="24" /> Lumbung</div>
    <div class="mt-6 flex flex-col gap-0.5 text-ink/80">
      {#each collections as [name, Icon] (name)}
        <div class="flex items-center gap-2.5 px-2.5 py-1.5"><Icon size={18} /> {name}</div>
      {/each}
    </div>
    <div class="mt-6 px-2.5 pb-1.5 text-[13px] text-mute">Storage</div>
    <div class="flex gap-2.5 rounded-lg bg-ink/7 px-2.5 py-1.5">
      <HardDriveIcon size={18} weight="fill" class="mt-0.5 shrink-0" />
      <div class="flex-1">
        <div class="font-semibold">hdd</div>
        <div class="mt-1.5 h-1 overflow-hidden rounded-full bg-ink/10"><div class="h-full w-[37%] rounded-full bg-ink"></div></div>
        <div class="mt-1 text-[12.5px] text-mute">295 GB free of 466 GB</div>
      </div>
    </div>
  </div>

  <div class="min-w-0 flex-1 bg-surface px-4 pt-4 sm:px-7 md:my-2 md:mr-2 md:rounded-2xl md:border md:border-line">
    <div class="flex items-center justify-between gap-3">
      <div class="flex h-9 min-w-0 flex-1 items-center gap-2.5 rounded-lg bg-wash px-3 text-mute sm:max-w-md"><MagnifyingGlassIcon size={17} /> <span class="truncate">Search all files</span></div>
      <div class="btn bg-ink text-surface"><PlusIcon size={16} weight="bold" /> Add</div>
    </div>

    <div class="mt-6 flex items-end justify-between gap-4">
      <div>
        <div class="text-[13px] text-mute">hdd</div>
        <div class="text-[23px] leading-tight font-semibold tracking-[-0.02em]">{names[0]}</div>
        <div class="mt-1 text-[13.5px] text-mute">2 folders, 6 files</div>
      </div>
      <div class="hidden items-center gap-5 font-medium lg:flex">
        <span class="flex items-center gap-1.5">All types <CaretDownIcon size={13} /></span>
        <span class="flex items-center gap-1.5">Newest first <CaretDownIcon size={13} /></span>
        <span class="flex items-center text-mute"><span class="grid size-9 place-items-center"><SquaresFourIcon size={18} /></span><span class="grid size-9 place-items-center rounded-lg bg-hover text-ink"><ListBulletsIcon size={18} /></span></span>
      </div>
    </div>

    <div class="mt-5 grid grid-cols-[minmax(0,1fr)_auto_auto] pb-3 sm:grid-cols-[minmax(0,1fr)_7.5rem_5rem_auto]">
      <div class="col-span-full grid grid-cols-subgrid border-b border-line px-2 pb-2.5 text-[13px] font-medium text-mute">
        <span>Name</span><span class="hidden sm:block">Modified</span><span class="text-right">Size</span>
      </div>
      {#each rows as [date, size, Icon, color], i (i)}
        <div class="col-span-full grid grid-cols-subgrid items-center border-line px-2 py-1.5 not-last:border-b">
          <span class="flex min-w-0 items-center gap-3 font-medium">
            {#if Icon}
              <span class="grid size-8 shrink-0 place-items-center rounded-lg bg-current/12 {color}"><Icon size={18} /></span>
            {:else}
              <svg width="32" height="32" viewBox="0 0 32 32" class="shrink-0">
                <path d="M3 8.5A2.500 2.500 0 0 1 5.500 6h6.200a2.500 2.500 0 0 1 1.800.770L15.200 8.500H26.500A2.500 2.500 0 0 1 29 11v13H3z" fill="#e0a02c" />
                <rect x="3" y="11.500" width="26" height="15" rx="2.500" fill="#f7c558" />
              </svg>
            {/if}
            <span class="truncate">{names[i + 1]}</span>
          </span>
          <span class="hidden text-mute sm:block">{date}</span>
          <span class="text-right whitespace-nowrap text-mute">{size}</span>
          <span class="pl-4 text-mute sm:pl-7"><DotsThreeIcon size={20} weight="bold" /></span>
        </div>
      {/each}
    </div>
  </div>
</div>
