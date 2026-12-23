# Docs Lumbung

Landing page dan dokumentasi. Semua halaman jadi file statis.

```sh
bun install
bun run dev
bun run build   # hasilnya di build/
bun run test    # butuh Chrome
```

Halaman docs baru: buat `src/routes/docs/<nama>/+page.svx` dengan `title`, `description`, dan `order` di bagian atas. Menu samping terisi sendiri menurut `order`.

Warna, font, dan logo sama dengan aplikasinya di [lumbung-web](https://github.com/lumbungfs/lumbung-web).

Situsnya di https://lumbungfs.rynds.my.id. `vercel.json` mengatur deploy ke Vercel. Tiap push ke `main` langsung online setelah repo ini disambungkan di Vercel. Deploy manual: `bunx vercel deploy --prod`.

`bun run test` mengecek situs jadinya: semua halaman terbuka, judul dan menu benar, nggak ada link mati, muat di HP, dan mode gelap diingat. Halaman baru ikut dites otomatis.
