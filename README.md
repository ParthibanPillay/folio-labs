# folio-labs

<!-- badges:start -->
[![Website](https://img.shields.io/badge/website-live-2563eb)](https://foliolabs-ui.vercel.app) ![Next.js](https://img.shields.io/badge/Next.js-000000?logo=nextdotjs&logoColor=white) ![React](https://img.shields.io/badge/React-20232A?logo=react&logoColor=61DAFB) ![TypeScript](https://img.shields.io/badge/TypeScript-3178C6?logo=typescript&logoColor=white) ![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-06B6D4?logo=tailwindcss&logoColor=white) ![Motion](https://img.shields.io/badge/Motion-FFF312?logo=framer&logoColor=black) ![shadcn registry](https://img.shields.io/badge/shadcn-registry-000000?logo=shadcnui&logoColor=white)
[![License](https://img.shields.io/badge/license-MIT-green)](LICENSE)
<!-- badges:end -->

Accessible, animated components for **developer portfolios**, installed with the shadcn CLI.
Website: <https://foliolabs-ui.vercel.app>

You don't add a package to your project. The CLI copies the component's source into your code, so it is yours to
read and change. The components use your theme's colours, work in light and dark, and respect reduced motion.

![folio-labs: build a portfolio that stands out](public/social-preview.png)

## Contents

1. [Components](#components)
2. [Preview](#preview)
3. [Install a component](#install-a-component)
4. [Component setup](#component-setup)
5. [How it works](#how-it-works)
6. [Run it locally](#run-it-locally)
7. [Develop](#develop)
8. [Deploy](#deploy)
9. [Privacy and security](#privacy-and-security)
10. [Troubleshooting](#troubleshooting)
11. [Project layout](#project-layout)

## Components

| Component | Name | What it does |
|---|---|---|
| [**Navbar**](https://foliolabs-ui.vercel.app/components/navbar) | `navbar` | Floating frosted pill with a highlight that slides to the current link, a light/dark toggle, a phone menu built on the native popover, and hide on scroll (never while it has keyboard focus or the menu is open). |
| [**Animated Hero**](https://foliolabs-ui.vercel.app/components/animated-hero) | `animated-hero` | Headline that reveals word by word, a subtitle and action links; the first link is styled as primary. Choose `h1` or `h2`. |
| [**Experience Timeline**](https://foliolabs-ui.vercel.app/components/experience-timeline) | `experience-timeline` | Work history as an ordered list that fades in as you scroll. |
| [**Skills Marquee**](https://foliolabs-ui.vercel.app/components/skills-marquee) | `skills-marquee` | Looping row of skills in pure CSS. Pauses on hover or with its button, and becomes a still, wrapped list if the visitor prefers reduced motion. |
| [**Project Grid**](https://foliolabs-ui.vercel.app/components/project-grid) | `project-grid` | Project cards with filters built from their tags and animated layout changes. The number of results is announced to screen readers. |
| [**Project Dialog**](https://foliolabs-ui.vercel.app/components/project-dialog) | `project-dialog` | Project details in a modal built on the native `<dialog>` element; closes with Escape, the Close button or a click outside. |
| [**Contact Form**](https://foliolabs-ui.vercel.app/components/contact-form) | `contact-form` | Name, email and message with inline errors, a sending state and a retry after failure. You supply `onSubmit`. |
| [**Shine Card**](https://foliolabs-ui.vercel.app/components/shine-card) | `shine-card` | Card with an optional thumbnail (and a separate one for dark mode), blurred backdrop, a light sweep on hover and a line moving around the border. |
| [**About Bento**](https://foliolabs-ui.vercel.app/components/about-bento) | `about-bento` | Tiles for your bio, location, live local time and current focus. Leave one out and the others fill the gap. |
| [**Footer**](https://foliolabs-ui.vercel.app/components/footer) | `footer` | Your links, a note and a back to top link. |
| [**GitHub Activity**](https://foliolabs-ui.vercel.app/components/github-activity) | `github-activity` | GitHub-style contribution grid in blue, with year buttons, a month filter, totals and a legend. You supply the data. |

## Preview

Click a picture to try the component on the website.

<table>
<tr><td width="50%" align="center"><a href="https://foliolabs-ui.vercel.app/components/navbar"><picture><source media="(prefers-color-scheme: dark)" srcset="public/thumbnails/navbar-dark.png"><img src="public/thumbnails/navbar.png" alt="Navbar preview"></picture></a><br><b>Navbar</b></td><td width="50%" align="center"><a href="https://foliolabs-ui.vercel.app/components/animated-hero"><picture><source media="(prefers-color-scheme: dark)" srcset="public/thumbnails/animated-hero-dark.png"><img src="public/thumbnails/animated-hero.png" alt="Animated Hero preview"></picture></a><br><b>Animated Hero</b></td></tr>
<tr><td width="50%" align="center"><a href="https://foliolabs-ui.vercel.app/components/experience-timeline"><picture><source media="(prefers-color-scheme: dark)" srcset="public/thumbnails/experience-timeline-dark.png"><img src="public/thumbnails/experience-timeline.png" alt="Experience Timeline preview"></picture></a><br><b>Experience Timeline</b></td><td width="50%" align="center"><a href="https://foliolabs-ui.vercel.app/components/skills-marquee"><picture><source media="(prefers-color-scheme: dark)" srcset="public/thumbnails/skills-marquee-dark.png"><img src="public/thumbnails/skills-marquee.png" alt="Skills Marquee preview"></picture></a><br><b>Skills Marquee</b></td></tr>
<tr><td width="50%" align="center"><a href="https://foliolabs-ui.vercel.app/components/project-grid"><picture><source media="(prefers-color-scheme: dark)" srcset="public/thumbnails/project-grid-dark.png"><img src="public/thumbnails/project-grid.png" alt="Project Grid preview"></picture></a><br><b>Project Grid</b></td><td width="50%" align="center"><a href="https://foliolabs-ui.vercel.app/components/project-dialog"><picture><source media="(prefers-color-scheme: dark)" srcset="public/thumbnails/project-dialog-dark.png"><img src="public/thumbnails/project-dialog.png" alt="Project Dialog preview"></picture></a><br><b>Project Dialog</b></td></tr>
<tr><td width="50%" align="center"><a href="https://foliolabs-ui.vercel.app/components/contact-form"><picture><source media="(prefers-color-scheme: dark)" srcset="public/thumbnails/contact-form-dark.png"><img src="public/thumbnails/contact-form.png" alt="Contact Form preview"></picture></a><br><b>Contact Form</b></td><td width="50%" align="center"><a href="https://foliolabs-ui.vercel.app/components/shine-card"><picture><source media="(prefers-color-scheme: dark)" srcset="public/thumbnails/shine-card-dark.png"><img src="public/thumbnails/shine-card.png" alt="Shine Card preview"></picture></a><br><b>Shine Card</b></td></tr>
<tr><td width="50%" align="center"><a href="https://foliolabs-ui.vercel.app/components/about-bento"><picture><source media="(prefers-color-scheme: dark)" srcset="public/thumbnails/about-bento-dark.png"><img src="public/thumbnails/about-bento.png" alt="About Bento preview"></picture></a><br><b>About Bento</b></td><td width="50%" align="center"><a href="https://foliolabs-ui.vercel.app/components/footer"><picture><source media="(prefers-color-scheme: dark)" srcset="public/thumbnails/footer-dark.png"><img src="public/thumbnails/footer.png" alt="Footer preview"></picture></a><br><b>Footer</b></td></tr>
<tr><td width="50%" align="center"><a href="https://foliolabs-ui.vercel.app/components/github-activity"><picture><source media="(prefers-color-scheme: dark)" srcset="public/thumbnails/github-activity-dark.png"><img src="public/thumbnails/github-activity.png" alt="GitHub Activity preview"></picture></a><br><b>GitHub Activity</b></td></tr>
</table>

## Install a component

You need a **React 19** project with **Tailwind CSS 4**. If it doesn't use shadcn yet, set that up first:

```bash
npx shadcn@latest init
```

Then add a component by its name from the table above:

```bash
npx shadcn@latest add https://foliolabs-ui.vercel.app/r/<name>.json
```

For example:

```bash
npx shadcn@latest add https://foliolabs-ui.vercel.app/r/github-activity.json
```

To use the shorter `@folio-labs/<name>` form, add this to your `components.json`:

```json
"registries": { "@folio-labs": "https://foliolabs-ui.vercel.app/r/{name}.json" }
```

The CLI also installs what a component needs:

| Package | Used by |
|---|---|
| `motion` | `navbar`, `animated-hero`, `experience-timeline`, `project-grid`, `project-dialog`, `contact-form` |
| `next-themes` | `navbar` |

## Component setup

Most components work as soon as they are imported. Each component page on the website lists its props.

### Navbar

The theme toggle needs `next-themes`. Add `suppressHydrationWarning` to `<html>` and wrap your app:

```tsx
import { ThemeProvider } from "next-themes";

<ThemeProvider attribute="class">{children}</ThemeProvider>
```

### GitHub Activity

The component fetches nothing. Pass it one entry per day:

```tsx
<GithubActivity data={[{ date: "2026-01-15", count: 3 }]} />
```

To show your real contributions, copy the server-side snippet from the
[component page](https://foliolabs-ui.vercel.app/components/github-activity) and set `GITHUB_TOKEN` in `.env.local`.
The preview on the website uses made-up data.

### Contact Form

`onSubmit` receives `{ name, email, message }`. Send it to your own server, throw if that fails, and
**validate it again on the server**.

## How it works

- `registry/` holds the source of every component, one file each.
- `registry.json` lists them with their dependencies.
- `pnpm registry:build` turns both into the JSON files in `public/r/`, which the shadcn CLI downloads.
- The website is a Next.js app that renders each component with sample data, its props and its source.

## Run it locally

You need **Git**, **Node.js** (24 recommended) and **pnpm**.

```bash
git clone https://github.com/ParthibanPillay/folio-labs.git
cd folio-labs
pnpm install
pnpm dev              # http://localhost:3000
```

## Develop

```bash
pnpm dev              # local site with hot reload
pnpm registry:build   # run after changing anything in registry/
pnpm lint
pnpm build
```

There is no automated test suite yet.

To add a component:

1. Create `registry/<name>.tsx`.
2. Add an entry to `registry.json` and a demo to `app/demos.tsx`.
3. Add 16:9 pictures at `public/thumbnails/<name>.png` and `<name>-dark.png`.
4. Run `pnpm registry:build` and commit the files in `public/r/`.

## Deploy

The site runs on Vercel with the default Next.js settings, and a push to the connected branch redeploys it.

If you host your own copy, change `homepage` in `registry.json` to your address and run `pnpm registry:build`.
Install commands on the site use that address. The `NEXT_PUBLIC_SITE_URL` environment variable overrides it.

## Privacy and security

- The components send no data anywhere. Pictures you pass to a card load from wherever you host them.
- Keep `GITHUB_TOKEN` on the server. Never give it a `NEXT_PUBLIC_` prefix or pass it to a component.
- Form checks in the browser are for convenience only; your server must validate what it receives.

## Troubleshooting

| Problem | Fix |
|---|---|
| `shadcn add` fails in a new project | Run `npx shadcn@latest init` first. |
| The navbar's theme toggle does nothing | Wrap the app in `ThemeProvider` (see [Component setup](#component-setup)). |
| "GitHub request failed" | Check that `GITHUB_TOKEN` is set on the server and has not expired. |
| A component change doesn't reach installers | Run `pnpm registry:build`, then commit and push `public/r/`. |
| Install commands show the wrong address | Check `homepage` in `registry.json` and any `NEXT_PUBLIC_SITE_URL` variable. |

## Project layout

```
registry/        component source, one file per component
registry.json    names, descriptions and dependencies
app/             the website: home, component list and component pages
app/demos.tsx    previews, props and setup snippets
lib/             shared helper (cn)
public/r/        generated files the shadcn CLI installs from
public/thumbnails/  light and dark preview pictures
```

### Design decisions worth knowing

- Native elements first: `<dialog>` for the modal, popover for the phone menu, a plain `<select>` for months.
- Components that need their own keyframes include them, so there is no global CSS to copy.
- GitHub Activity does its date maths in UTC, so a visitor's time zone cannot move a day.
