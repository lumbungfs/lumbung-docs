<script lang="ts">
  import dark from '#lib/assets/app-dark.png';
  import light from '#lib/assets/app-light.png';

  const facts = [
    ['File tetap file biasa', 'Isinya disimpan di folder biasa di disk kamu. Berhenti pakai Lumbung pun semua file masih di tempatnya.'],
    ['Dengan atau tanpa Docker', 'API-nya satu program 11 MB. Jalankan langsung lewat systemd, atau pakai Docker Compose. Webnya bisa di Vercel atau Cloudflare.'],
    ['File besar aman', 'Upload dipotong per 20 MB dan dicoba lagi kalau koneksi putus, jadi batas 100 MB Cloudflare nggak jadi masalah.'],
    ['Cari dari nama', 'Nama file diindeks begitu masuk. Mencari di 100.000 file butuh sekitar 0,1 detik.'],
    ['Buka langsung di browser', 'Foto, video, musik, PDF, dan teks bisa dilihat tanpa di-download dulu.'],
    ['Enak di HP dan malam hari', 'Tampilan menyesuaikan layar kecil, dan ada mode gelap.'],
  ];
</script>

<svelte:head>
  <title>Lumbung | Simpan file di server sendiri</title>
  <meta name="description" content="Penyimpanan file pribadi yang jalan di server rumah kamu dan dibuka lewat browser." />
</svelte:head>

<main class="bg-surface">
  <div class="mx-auto max-w-6xl px-5 pt-14 pb-20 sm:px-8 sm:pt-20">
    <h1 class="max-w-2xl text-[36px] leading-[1.12] font-semibold tracking-[-0.035em] text-balance sm:text-[52px]">Simpan file kamu di server sendiri</h1>
    <p class="mt-5 max-w-xl text-[18px] leading-7 text-mute">Lumbung mengubah server di rumah jadi tempat nyimpan file yang bisa dibuka dari mana aja lewat browser.</p>
    <div class="mt-7 flex flex-wrap gap-2.5">
      <a href="/docs#pilih-cara-pasang" class="btn-dark h-11 px-5 text-[15px]">Cara pasang</a>
      <a href="/docs" class="btn-plain h-11 px-5 text-[15px]">Baca docs</a>
    </div>

    <img src={light} alt="Tampilan Lumbung: daftar dokumen dengan menu penyimpanan di kiri" width="1280" height="720" class="only-light mt-14 h-auto w-full rounded-xl border border-line" />
    <img src={dark} alt="Tampilan Lumbung dalam mode gelap" width="1280" height="720" loading="lazy" class="only-dark mt-14 h-auto w-full rounded-xl border border-line" />

    <dl class="mt-20 grid gap-x-14 gap-y-9 sm:grid-cols-2">
      {#each facts as [name, text] (name)}
        <div class="border-t border-line pt-4">
          <dt class="text-[17px] font-semibold">{name}</dt>
          <dd class="mt-1.5 text-[16px] leading-7 text-mute">{text}</dd>
        </div>
      {/each}
    </dl>

    <section class="mt-20 max-w-2xl">
      <h2 class="text-[26px] font-semibold tracking-[-0.025em]">Isi password, jalan</h2>
      <p class="mt-2 text-[16px] leading-7 text-mute">Dengan Docker, ambil dua file, isi password dan folder, lalu jalankan. Langkah lengkapnya di <a href="/docs/docker" class="text-accent underline underline-offset-3">cara Docker</a>, atau pilih <a href="/docs/pasang" class="text-accent underline underline-offset-3">tanpa Docker</a>.</p>
      <pre class="mt-5"><code>curl -fLO https://raw.githubusercontent.com/lumbungfs/lumbung-api/main/compose.yaml
curl -fL https://raw.githubusercontent.com/lumbungfs/lumbung-api/main/.env.example -o .env
nano .env
docker compose up -d</code></pre>
    </section>
  </div>
</main>
