<script lang="ts">
  import Code from '#lib/Code.svelte';
  import { pathIn, site, type Language } from '#lib/language.ts';
  import Preview from '#lib/Preview.svelte';
  import Seo from '#lib/Seo.svelte';
  import GithubLogoIcon from 'phosphor-svelte/lib/GithubLogoIcon';

  let { language }: { language: Language } = $props();

  const github = 'https://github.com/lumbungfs';
  const email = 'lumbungfs@rynds.my.id';
  const app = `${github}/lumbung-app/releases/latest`;

  const texts = {
    en: {
      title: 'Lumbung | Self-hosted file storage for your home server',
      description: 'Free, open-source file storage for your own Linux server. Upload, search and open files in the browser or the Android app, with or without Docker.',
      heading: 'Keep your files on your own server',
      intro: 'Lumbung is free, open-source file storage for your home server. Open your files from anywhere, in the browser or the Android app.',
      install: 'How to install',
      installHref: '/docs#choose-how-to-install',
      read: 'Read the docs',
      preview: 'Lumbung showing a list of documents, with the storage menu on the left',
      facts: [
        ['Files stay ordinary files', 'Everything is kept in ordinary folders on your disk. If you stop using Lumbung, all your files are still in place.'],
        ['With or without Docker', 'The API is a single 11 MB program. Run it directly with systemd, or use Docker Compose. The web can live on Vercel or Cloudflare.'],
        ['Large files just work', "Uploads are split into 20 MB parts and retried when the connection drops, so Cloudflare's 100 MB limit is not a problem."],
        ['Search by name', 'File names are indexed as soon as they arrive. Searching 100,000 files takes about 0.1 seconds.'],
        ['Open it right in the browser', 'View photos, videos, music, PDFs and text without downloading them first.'],
        ['Comfortable on a phone and at night', 'The layout adapts to small screens, and there is a dark mode.'],
        ['Android app', 'Browse, upload and download from your phone, also while the app is in the background.', app, 'Download the APK'],
        ['Free and open source', 'The server, the web and the app are all on GitHub under the MIT license.', github, 'See the code'],
      ],
      stepsHeading: 'Set a password and go',
      steps: 'With Docker, get two files, fill in the password and the folder, then start it. For all the steps, see',
      docker: 'the Docker guide',
      or: ', or install it',
      bare: 'without Docker',
      contact: 'Questions or feedback? Email',
    },
    id: {
      title: 'Lumbung | Penyimpanan file self-hosted di server sendiri',
      description: 'Penyimpanan file gratis dan open source untuk server Linux kamu. Upload, cari, dan buka file lewat browser atau aplikasi Android, bisa pakai Docker.',
      heading: 'Simpan file kamu di server sendiri',
      intro: 'Lumbung itu penyimpanan file gratis dan open source untuk server rumah kamu. Buka file dari mana aja, lewat browser atau aplikasi Android.',
      install: 'Cara pasang',
      installHref: '/id/docs#pilih-cara-pasang',
      read: 'Baca docs',
      preview: 'Tampilan Lumbung: daftar dokumen dengan menu penyimpanan di kiri',
      facts: [
        ['File tetap file biasa', 'Isinya disimpan di folder biasa di disk kamu. Berhenti pakai Lumbung pun semua file masih di tempatnya.'],
        ['Dengan atau tanpa Docker', 'API-nya satu program 11 MB. Jalankan langsung lewat systemd, atau pakai Docker Compose. Webnya bisa di Vercel atau Cloudflare.'],
        ['File besar aman', 'Upload dipotong per 20 MB dan dicoba lagi kalau koneksi putus, jadi batas 100 MB Cloudflare nggak jadi masalah.'],
        ['Cari dari nama', 'Nama file diindeks begitu masuk. Mencari di 100.000 file butuh sekitar 0,1 detik.'],
        ['Buka langsung di browser', 'Foto, video, musik, PDF, dan teks bisa dilihat tanpa di-download dulu.'],
        ['Enak di HP dan malam hari', 'Tampilan menyesuaikan layar kecil, dan ada mode gelap.'],
        ['Aplikasi Android', 'Lihat, upload, dan download file dari HP, tetap jalan walau aplikasinya di latar belakang.', app, 'Download APK'],
        ['Gratis dan open source', 'Server, web, dan aplikasinya ada di GitHub dengan lisensi MIT.', github, 'Lihat kodenya'],
      ],
      stepsHeading: 'Isi password, jalan',
      steps: 'Dengan Docker, ambil dua file, isi password dan folder, lalu jalankan. Langkah lengkapnya di',
      docker: 'cara Docker',
      or: ', atau pilih',
      bare: 'tanpa Docker',
      contact: 'Ada pertanyaan atau masukan? Email ke',
    },
  };
  const t = $derived(texts[language]);

  const about = $derived([
    { '@type': 'WebSite', name: 'Lumbung', url: site, inLanguage: ['en', 'id'] },
    {
      '@type': 'SoftwareApplication',
      name: 'Lumbung',
      url: site + pathIn(language, '/'),
      description: t.description,
      image: `${site}/og-${language}.png`,
      applicationCategory: 'UtilitiesApplication',
      operatingSystem: 'Linux, Android',
      license: 'https://opensource.org/license/mit',
      downloadUrl: app,
      softwareHelp: { '@type': 'CreativeWork', url: site + pathIn(language, '/docs') },
      author: { '@type': 'Person', '@id': 'https://rynds.my.id/#person', name: 'M. Roni', url: 'https://rynds.my.id' },
      offers: { '@type': 'Offer', price: 0, priceCurrency: 'USD' },
      sameAs: github,
    },
  ]);
</script>

<Seo title={t.title} description={t.description} data={about} />

<main class="bg-surface">
  <div class="mx-auto max-w-6xl px-5 pt-14 pb-20 sm:px-8 sm:pt-20">
    <h1 class="max-w-2xl text-[36px] leading-[1.12] font-semibold tracking-[-0.035em] text-balance sm:text-[52px]">{t.heading}</h1>
    <p class="mt-5 max-w-xl text-[18px] leading-7 text-mute">{t.intro}</p>
    <div class="mt-7 flex flex-wrap gap-2.5">
      <a href={t.installHref} class="btn-dark h-11 px-5 text-[15px]">{t.install}</a>
      <a href={pathIn(language, '/docs')} class="btn-plain h-11 px-5 text-[15px]">{t.read}</a>
      <a href={github} class="btn-plain h-11 px-5 text-[15px]"><GithubLogoIcon size={19} /> GitHub</a>
    </div>

    <Preview label={t.preview} {language} />

    <dl class="mt-20 grid gap-x-14 gap-y-9 sm:grid-cols-2">
      {#each t.facts as [name, text, href, link] (name)}
        <div class="border-t border-line pt-4">
          <dt class="text-[17px] font-semibold">{name}</dt>
          <dd class="mt-1.5 text-[16px] leading-7 text-mute">
            {text}
            {#if href}<a {href} class="text-accent underline underline-offset-3">{link}</a>{/if}
          </dd>
        </div>
      {/each}
    </dl>

    <section class="mt-20 max-w-2xl">
      <h2 class="text-[26px] font-semibold tracking-[-0.025em]">{t.stepsHeading}</h2>
      <p class="mt-2 text-[16px] leading-7 text-mute">{t.steps} <a href={pathIn(language, '/docs/docker')} class="text-accent underline underline-offset-3">{t.docker}</a>{t.or} <a href={pathIn(language, '/docs/install')} class="text-accent underline underline-offset-3">{t.bare}</a>.</p>
      <Code><pre class="mt-5"><code>curl -fLO https://raw.githubusercontent.com/lumbungfs/lumbung-api/main/compose.yaml
curl -fL https://raw.githubusercontent.com/lumbungfs/lumbung-api/main/.env.example -o .env
nano .env
docker compose up -d</code></pre></Code>
    </section>

    <footer class="mt-20 border-t border-line pt-6 text-[16px] leading-7 text-mute">
      {t.contact} <a href="mailto:{email}" class="text-accent underline underline-offset-3">{email}</a>
    </footer>
  </div>
</main>
