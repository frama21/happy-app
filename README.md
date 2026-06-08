# Happy App :)

Kumpulan mini-app "Happy App", hasil migrasi dari Laravel Lumen 5.5, Materialize CSS +
jQuery ke **Vue 3** (`<script setup lang="ts">`), **TypeScript**, **vue-router**, dan
**Tailwind CSS v4**.

Satu basis kode, tiga cara jalan:

- **Web / browser** — `npm run dev` (atau lewat Docker).
- **Desktop** — dibungkus jadi aplikasi native via **Electron** (`electron-vite` + `electron-builder`).

## Stack

- [Vue 3.5](https://vuejs.org/) — SFC dengan `<script setup lang="ts">`
- [vue-router](https://router.vuejs.org/) — routing, halaman fitur lazy-loaded
- [TypeScript](https://www.typescriptlang.org/) — strict, dicek dengan `vue-tsc`
- [Vite](https://vite.dev/) — dev server & build
- [Tailwind CSS v4](https://tailwindcss.com/) — via `@tailwindcss/vite` (config CSS-first)
- [Electron](https://www.electronjs.org/) + [electron-vite](https://electron-vite.org/) + [electron-builder](https://www.electron.build/) — versi desktop

## Menjalankan (web)

```bash
npm install
npm run dev          # dev server (browser)
npm run type-check   # vue-tsc --noEmit
npm run build        # type-check + build produksi web
npm run preview      # pratinjau hasil build web
```

## Fitur

| Route | Fitur | Deskripsi |
| --- | --- | --- |
| `/` | Home | Grid landing berisi mini-app |
| `/alay-gen` | Alay Generator | Konversi teks → "alay" gaya Google Translate (live) |
| `/berat-ideal` | Berat Badan Ideal | Kalkulator berat ideal (Broca) + verdict |
| `/test-ganteng` | Test Ganteng | Skor acak "ketampanan/kecantikan" per jenis kelamin |

## Struktur proyek

```text
index.html                 # mount point Vue + favicon
vite.config.ts             # konfigurasi Vite (build web)
electron.vite.config.js    # konfigurasi electron-vite (main / preload / renderer)
tsconfig.json
package.json
Dockerfile                 # build versi web dalam container, disajikan via `serve`
docker-compose.yml
electron/
  main.js                  # proses utama Electron (window + load renderer)
  preload.js               # preload script
src/
  main.ts                  # bootstrap app (+ router)
  style.css                # @import "tailwindcss" + utility .bg-happy + class .field
  App.vue                  # shell: background gradient + <RouterView>
  vite-env.d.ts
  router/
    index.ts               # daftar route (fitur lazy-loaded; hash history di file://)
  data/
    apps.ts                # kartu landing (gambar di-import dari assets)
  assets/
    img/                   # gambar kartu: bi.jpg, ag.jpg, tg.jpg
  lib/                     # logika bisnis murni & bertipe (tanpa Vue)
    alay.ts                #   toAlay()
    beratIdeal.ts          #   hitungBeratIdeal() + kategoriBerat()
    testGanteng.ts         #   nilaiAcak() + pesanGanteng()
  components/
    AppCard.vue            # kartu landing (RouterLink)
    PageLayout.vue         # header halaman + tombol kembali (dipakai ulang)
    ui/                    # primitif reusable
      BaseCard.vue  BaseButton.vue  FormField.vue  ResultBox.vue
  views/                   # satu komponen per route
    HomeView.vue  AlayGeneratorView.vue
    BeratIdealView.vue  TestGantengView.vue
```

## Versi desktop (Electron)

`electron-vite` otomatis meng-compile renderer Vue yang sama, lalu `electron-builder`
membungkusnya menjadi installer. Karena renderer-nya identik, proyek ini tetap bisa
di-maintain & dijalankan lewat browser.

```bash
npm run electron-dev          # jalankan app desktop mode dev (hot reload)
npm run dist:mac              # installer macOS universal (.dmg)
npm run dist:win              # installer Windows (.exe) + portable
npm run dist:linux            # paket Linux (AppImage + .deb)
npm run build:universal-all   # semua platform sekaligus (idealnya lewat CI per-OS)
```

- **Routing**: di browser memakai history bersih, di app terbungkus (`file://`) memakai
  hash history — lihat [src/router/index.ts](src/router/index.ts).
- **Gambar kartu** di-`import` di [src/data/apps.ts](src/data/apps.ts) (bukan dari
  `/public`), supaya URL-nya base-aware dan muncul baik di browser maupun di app desktop.
- Catatan platform: Windows tidak punya 32-bit ARM, Linux tidak punya 32-bit x86, dan
  hanya macOS yang punya binary "universal". Build Linux dari macOS umumnya butuh Docker —
  untuk cakupan penuh, jalankan tiap target di OS-nya (CI matrix).

## Versi web via Docker

```bash
docker compose up --build     # build + sajikan app web di http://localhost:5173
```

`Dockerfile` membangun app dengan pnpm lalu menyajikannya memakai `serve`;
`docker-compose.yml` menambahkan port mapping, healthcheck, dan auto-restart.

## Catatan desain

- Logika bisnis ada di `src/lib/` sebagai fungsi murni — mudah dibaca, dipakai ulang,
  dan dites; komponen Vue hanya mengurus tampilan (DRY/KISS).
- Gradien gelap asli (`.bg-black`) diport jadi Tailwind v4 `@utility` `bg-happy`;
  styling form dipakai bersama lewat class `.field`.
- Bundle renderer untuk Electron di-minify (`target: esnext`), dan installer memakai
  kompresi maksimum + locale di-strip agar ukurannya lebih kecil.
