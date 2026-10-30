# Adam Fisher Construction

Marketing website for Adam Fisher Construction, an Aptos, CA-based residential
construction company. Built from designs in [Paper](https://paper.design).

## Repo structure

```
afct3/
├── web/      SvelteKit site (the public-facing website)
└── studio/   Sanity Studio (content management, not yet wired to the site)
```

### `web/`

- **SvelteKit 2** (pinned — SvelteKit 3 is incompatible with `@sanity/sveltekit`'s peer deps)
- **Svelte 5** (runes)
- **Tailwind CSS v4**, configured CSS-first in `src/routes/layout.css` with design
  tokens (colors, spacing, type scale) matching the Paper file exactly
- **GSAP** for entrance animations and the homepage testimonial crossfade
- **Sanity** client libraries installed and configured, but no page content is
  wired to Sanity yet — all copy is hardcoded in the `.svelte` files

Pages built so far: Home (`/`), Expertise (`/expertise`), Projects (`/projects`),
Approach (`/approach`), Company (`/company`).

### `studio/`

Standalone [Sanity Studio](https://www.sanity.io/docs/sanity-studio) for future
content editing. Not yet connected to any page on the site.

> **Note:** `studio/` is currently tracked as a git submodule reference without a
> registered remote (no `.gitmodules`), so a fresh `git clone` of this repo will
> leave that folder empty. Ask about fixing this if you need `studio/` to come
> down with the clone.

## Prerequisites

- Node.js 20+
- npm

## Getting started

```sh
git clone git@github.com:rmilano24/Adam-Fisher-Construction.git
cd Adam-Fisher-Construction
```

### Running the website (`web/`)

```sh
cd web
npm install
cp .env.example .env.local   # fill in values as needed, see below
npm run dev
```

The site runs at `http://localhost:5173`.

Other useful scripts (run from `web/`):

| Command | What it does |
| --- | --- |
| `npm run dev` | Start the dev server |
| `npm run build` | Production build |
| `npm run preview` | Preview the production build locally |
| `npm run check` | Type-check the project (svelte-check) |

### Running Sanity Studio (`studio/`)

```sh
cd studio
npm install
npm run dev
```

The Studio runs at `http://localhost:3333`.

### Environment variables

`web/.env.example` lists what's needed:

```
PUBLIC_SANITY_PROJECT_ID=3w4fnh9m
PUBLIC_SANITY_DATASET=production
PUBLIC_SANITY_API_VERSION=2026-05-15
PUBLIC_SANITY_STUDIO_URL=http://localhost:3333
SANITY_API_READ_TOKEN=
```

`SANITY_API_READ_TOKEN` is only needed once pages start fetching from Sanity —
leave it blank for now.

## Design source

All layout, spacing, type and color values were pulled directly from the Paper
file (not eyeballed from screenshots), so they should match the design pixel
for pixel. If the Paper file changes, re-pull the relevant node's styles rather
than guessing at the diff.

## Known gaps / next steps

- **Mobile layouts** haven't been built for any page yet (desktop only so far).
- **Expertise page tabs** are static — the interactive tab/stack behavior from
  the design hasn't been implemented.
- **Approach page** steps don't scroll-sync the pinned photo to the active step
  (the photo and step list are both built, just not linked via scroll).
- **Company page**: the "Jack" and "Jeremy" leadership cards and all crew
  mosaic tiles use Paper's own placeholder text (`[ROLE]`, `[NAME] · [TRADE]`,
  etc.) since real names/bios/photos weren't available. The "Read bio" links
  aren't wired to a bio modal yet.
- **Projects page** filter bar works, but each project's filter "scope" was
  assigned by best guess — worth double-checking against how Adam actually
  categorizes jobs.
- **Testimonials**: only the first one (Paul Delmonte) is real; the other four
  are placeholders in the same voice.
- **Sanity isn't wired up yet** — all copy lives directly in the Svelte files.
- **Contact** and individual **Project Detail** pages (e.g.
  `/projects/west-cliff-bungalow`) haven't been built yet — several nav links
  and buttons point to routes that don't exist yet.
