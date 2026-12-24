# Docs Lumbung

Landing page dan dokumentasi dalam bahasa Inggris (bawaan) dan Indonesia (`/id`). Semua halaman jadi file statis.

```sh
bun install
bun run dev
bun run build   # hasilnya di build/
bun run test    # butuh Chrome
```

Halaman docs baru dibuat dua kali, dengan nama yang sama dan pakai kata Inggris:

- `src/routes/docs/<nama>/+page.svx` untuk bahasa Inggris
- `src/routes/id/docs/<nama>/+page.svx` untuk bahasa Indonesia

Isi `title`, `search`, `description`, dan `order` di bagian atas. `search` adalah judul di Google, jadi pakai kata yang orang cari. Dengan ` | Lumbung` di belakangnya, panjangnya maksimal 60 huruf. Menu samping terisi sendiri menurut `order`. Link di halaman Indonesia memakai `/id/docs/...`, dan blok kodenya harus sama persis dengan versi Inggris.

Teks landing page ada di `src/lib/Landing.svelte`, teks menu dan tombol di `src/lib/language.ts`.

Warna, font, dan logo sama dengan aplikasinya di [lumbung-web](https://github.com/lumbungfs/lumbung-web).

Situsnya di https://lumbungfs.rynds.my.id. `vercel.json` mengatur deploy ke Vercel. Tiap push ke `main` langsung online.

`bun run test` mengecek situs jadinya: semua halaman ada di dua bahasa dan terbuka, judul dan menu benar, nggak ada link mati atau nyasar ke bahasa lain, muat di HP, dan mode gelap diingat. Halaman baru ikut dites otomatis.
