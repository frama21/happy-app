# Happy App :) — Vue 3 + TypeScript + Tailwind CSS v4

The "Happy App" mini-apps, migrated from a static Materialize CSS + jQuery page
to **Vue 3** (Vite, `<script setup lang="ts">`), **TypeScript**, **vue-router**,
and **Tailwind CSS v4**.

## Stack

- [Vue 3.5](https://vuejs.org/) — SFCs with `<script setup lang="ts">`
- [vue-router](https://router.vuejs.org/) — client-side routing, lazy-loaded pages
- [TypeScript](https://www.typescriptlang.org/) — strict mode, `vue-tsc` type-check
- [Vite](https://vite.dev/) — dev server & build
- [Tailwind CSS v4](https://tailwindcss.com/) — via `@tailwindcss/vite`, CSS-first config

## Getting started

```bash
npm install
npm run dev         # start the dev server
npm run type-check  # vue-tsc --noEmit
npm run build       # type-check + production build to dist/
npm run preview     # preview the production build
```

## Features

| Route | Feature | What it does |
|-------|---------|--------------|
| `/` | Home | Landing grid of the four apps |
| `/alay-gen` | Alay Generator | Google-Translate-style live text → "alay" conversion |
| `/berat-ideal` | Berat Badan Ideal | Broca ideal-weight calculator with a verdict |
| `/test-ganteng` | Test Ganteng | Random "ketampanan/kecantikan" score by gender |

## Structure

```text
index.html              # mount point + favicon
src/
  main.ts               # app bootstrap (+ router)
  style.css             # @import "tailwindcss" + .bg-happy + .field
  App.vue               # shell: gradient background + <RouterView>
  router/index.ts       # routes (feature pages lazy-loaded)
  data/apps.ts          # the four landing cards
  lib/                  # pure, typed business logic (no Vue)
    alay.ts             #   toAlay()
    beratIdeal.ts       #   hitungBeratIdeal() + kategoriBerat()
    testGanteng.ts      #   nilaiAcak() + pesanGanteng()
  components/
    AppCard.vue         # landing card (RouterLink)
    PageLayout.vue      # shared page header + back link
    ui/                 # reusable primitives
      BaseCard.vue  BaseButton.vue  FormField.vue  ResultBox.vue
  views/                # one component per route
    HomeView.vue  AlayGeneratorView.vue
    BeratIdealView.vue  TestGantengView.vue
```

### Design notes

- Business logic lives in `src/lib/` as pure functions — easy to read, reuse, and
  test, with the Vue components handling only presentation (DRY/KISS).
- The original dark gradient (`.bg-black`) is ported as the Tailwind v4 `@utility`
  `bg-happy`; shared form-control styling is the `.field` component class.

## Assets

Card images live in [src/assets/img/](src/assets/img/) (`bi.jpg`, `ag.jpg`, `tg.jpg`)
and are **imported** in [src/data/apps.ts](src/data/apps.ts) rather than referenced
from `/public`. That way Vite fingerprints them and emits base-aware URLs — absolute
for the web build, relative for the Electron `file://` build — so they render in both
the browser and the packaged desktop app. To add an image, drop it in
`src/assets/img/` and `import` it in `apps.ts`.

## Desktop app (Electron)

Built with [electron-vite](https://electron-vite.org/) + electron-builder, reusing
the same renderer (so the project still runs in a browser via `npm run dev`).

```bash
npm run electron-dev    # run the app in dev (hot reload)
npm run dist:mac        # macOS universal .dmg  -> release/
npm run dist:win        # Windows NSIS .exe     -> release/
npm run dist:linux      # Linux AppImage + deb  -> release/
```

- The router uses hash history under `file://` (packaged app) and clean history in
  the browser — see [src/router/index.ts](src/router/index.ts).
- electron-vite outputs to `out/`; installers go to `release/`.
- Cross-building Linux from macOS usually needs Docker; for full coverage build each
  target on its own OS (e.g. a CI matrix).
