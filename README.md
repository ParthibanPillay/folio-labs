# folio-labs

Reusable components for developer portfolios, installed with the shadcn CLI.

**Live site:** https://foliolabs-ui.vercel.app

## Install a component

You need a React project with Tailwind CSS. If it doesn't use shadcn yet, set that up first:

```bash
npx shadcn@latest init
```

Then add any component by name:

```bash
npx shadcn@latest add https://foliolabs-ui.vercel.app/r/<name>.json
```

Some components need extra setup. Their page on the live site shows it.

## Components

| Name | What it does |
|---|---|
| `navbar` | A floating navbar with theme toggle, mobile menu and hide on scroll. |
| `animated-hero` | An intro section with a headline that reveals word by word. |
| `experience-timeline` | A semantic work history list that reveals on scroll. |
| `skills-marquee` | A looping row of skills with a pause button, animated in CSS. |
| `project-grid` | A filterable project grid with animated layout changes. |
| `project-dialog` | Project details in an accessible modal built on the native dialog element. |
| `contact-form` | A validated contact form with accessible errors. Bring your own submit handler. |
| `shine-card` | A card with an optional thumbnail and a light sweep on hover. |
| `about-bento` | A grid of tiles for bio, location, local time and current focus. |
| `footer` | Social links, a note and a back to top link. |
| `github-activity` | A blue contribution grid with year and month filters. |

## Develop

```bash
pnpm install
pnpm dev              # http://localhost:3000
pnpm registry:build   # run after changing anything in registry/
pnpm lint
pnpm build
```

To add a component:

1. Create `registry/<name>.tsx`.
2. Add an entry to `registry.json` and a demo to `app/demos.tsx`.
3. Add 16:9 pictures at `public/thumbnails/<name>.png` and `<name>-dark.png`.
4. Run `pnpm registry:build` and commit the files in `public/r/`.
