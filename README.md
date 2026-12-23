# Docs Lumbung

Landing page dan dokumentasi. Semua halaman jadi file statis.

```sh
bun install
bun run dev
bun run build   # hasilnya di build/
```

Halaman docs baru: buat `src/routes/docs/<nama>/+page.svx` dengan `title`, `description`, dan `order` di bagian atas. Menu samping terisi sendiri menurut `order`.

Warna, font, dan logo sama dengan aplikasinya di [lumbung-web](https://github.com/lumbungfs/lumbung-web).

Situsnya di https://lumbungfs.rynds.my.id. `wrangler.jsonc` mengatur deploy ke Cloudflare: `bun run build`, lalu `bunx wrangler deploy`.
