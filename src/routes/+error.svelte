<script lang="ts">
  import { page } from '$app/state';
</script>

<svelte:head><title>Halaman tidak ditemukan · Lumbung</title></svelte:head>

<main class="min-h-[calc(100dvh-3.75rem)] bg-surface">
  <div class="mx-auto max-w-6xl px-5 py-20 sm:px-8">
    <h1 class="text-[30px] font-semibold tracking-[-0.025em]">{page.status === 404 ? 'Halaman ini tidak ada' : 'Ada yang salah'}</h1>
    <p class="mt-2 text-[17px] text-mute">Mungkin alamatnya berubah atau salah ketik.</p>
    <a href="/docs" class="btn-dark mt-6">Ke daftar docs</a>
  </div>
</main>
