---
name: Iván Ciudad — Sables
description: Dark space portfolio of an AI software developer. Blue and red lightsabers carry the timelines, headings use the opening-crawl yellow, and white text glows like a saber blade.
colors:
  void: "#04060c"
  void-raised: "#0b0f19"
  rail: "#232937"
  chalk: "#eef2f8"
  core: "#f5faff"
  body: "#d9c9a0"
  dim: "#9e8e66"
  crawl: "#ffd23f"
  jedi: "#3da5ff"
  sith: "#ff453a"
  bolt-green: "#4be37f"
typography:
  family: "Archivo Variable (self-hosted, width axis 62–125%)"
  display:
    stretch: "72%"
    weight: 800
    lineHeight: 0.9
    letterSpacing: "-0.01em"
  h2: "type-h2: 36px → 48px from md, condensed 800"
  h3-lg: "type-h3-lg: 30px → 36px from md, condensed 800"
  lead: "type-lead: 18px → 20px, line-height 1.6, colour body"
  prose: "type-prose: 18px, line-height 1.6, colour body"
  meta: "type-meta: 15px, line-height 1.5, colour dim"
motion:
  ease-out: "cubic-bezier(0.23, 1, 0.32, 1)"
---

# Design System: Iván Ciudad — Sables

## Overview

The site is a night sky. Every page sits on a fixed starfield (`starfield`, one fixed 100lvh layer that never scrolls) in `void`. Two lightsabers carry the story:

- **Blue (`jedi`)** for career and orientation.
- **Red (`sith`)** for method and play.

Headings take the yellow of a film's opening crawl (`crawl`). Running text is warm sand (`body`), which belongs to the same family as the yellow. White text glows like a saber blade. The world is an original nod to Star Wars: no logos, characters, ships or music from the films. The ships, the station dish and the d20 are drawn for this site.

All tokens and utilities live in [`src/styles/global.css`](src/styles/global.css) (Tailwind 4 `@theme` and `@utility`). Components are in [`src/components/sables`](src/components/sables).

## Colors

| Token | Use |
|---|---|
| `void` / `void-raised` | Page background / boxes such as the d20 |
| `rail` | Dividers and resting borders |
| `chalk` | Default text on the body tag, skip link |
| `core` | The white core of saber text, buttons and the focus outline |
| `body` | Running text (~11:1 on `void`) |
| `dim` | Dates, notes, labels (~6:1 on `void`) |
| `crawl` | `h1` and `h2`, the current job date, the episode label, text selection |
| `jedi` / `sith` | Saber blades and glows; set per block through the inherited `--neon` variable |
| `bolt-green` | Only the station's beam |

### Named rules

- **Two sabers, one yellow.** No third hue outside `bolt-green` on the station's beam.
- **Glow by meaning.** Only headings (`h3`/`h4`, which pick up the `--neon` of their block) and highlighted words (`**text**` through `Rich.astro`) glow at rest. Everything else glows on hover only.
- **`--neon` decides the colour.** It is blue by default; `neon-sith` on an ancestor turns it red, and each `SaberLine` sets it to its blade.

## Typography

One family, Archivo Variable, self-hosted from `@fontsource-variable/archivo` (`wdth.css`), with the latin file preloaded.

- Headings and labels are condensed (`font-condensed`, `font-stretch: 72%`) and extra bold.
- Body text stays at normal width.
- Each level has one size on every page: `type-h2`, `type-h3-lg`, `type-lead`, `type-prose` and `type-meta`.
- The page `h1` is set inline at `clamp(2.75rem–3rem, …, 5.25rem–6.5rem)` with leading 0.9.
- Line length is capped per block at 56–65ch.

## Layout

- The container is `max-w-[1320px]` with `px-5` on mobile and `md:px-10` from md.
- Sections are separated with `mt-20`–`mt-28`. There are no dividers between sections.
- Section titles use `SectionHead`: the `h2` with an optional link to the full page.
- Pages:
  - **Home:** hero with the portrait as a space station, the ship chase, the method saber, the career saber, holographic project cards and photos.
  - **Projects:** one holographic card per project, then the idea block.
  - **Career:** hero, an index in roman numerals, experience hanging from a vertical saber with "Episode" labels, education, stack, then the method and the AI journey as two sabers.
  - **About me:** hero, the d20, then the table, building, favourites and contact.

## Components

- **Buttons** (`btn`):
  - `btn-saber` is an outline with a white core and a `--neon` glow; add `neon-sith` for red.
  - `btn-holo` is for actions inside holographic cards.
- **SaberLine:** a hilt (a button that ignites and retracts the blade) and a blade with stations hanging from it.
  - Horizontal from `lg`; vertical below `lg` or always when `vertical` is set.
  - Without `stations`, its slot content hangs from the blade.
- **Holographic cards** (`holo-card`, `holo-img`) for projects:
  - blue border and glow, scanlines;
  - images in blue mono until hover or focus (mouse only).
- **Chips** (`chip`) for technologies; they glow on hover.
- **D20:** drawn as a red icosahedron (hexagonal outline, front face with the number). It tumbles for about 700ms while the number flickers, then shows a real fact; a 20 lights a red saber and offers to get in touch. The result is announced with `aria-live`.
- **Header:**
  - The logo and name glow with both sabers fused (`neon-duo`).
  - The current page carries `saber-underline neon` and `aria-current="page"`.
- **Back to top** (`BackToTop`): a fixed saber button in the bottom right that appears after one screen of scrolling, scrolls to the top and moves focus to `<main>`.
- **Saber cursor** (`SaberCursor`): desktop with a mouse only.
  - A mini saber follows the pointer, with its tip on the click point. It swings on press and throws short sparks.
  - The system cursor returns over text fields.
  - Clicks always reach the page.

## Motion

- **Curve:** `--ease-out-expo: cubic-bezier(0.23, 1, 0.32, 1)` for UI motion. Hover glows use `ease` over 200ms (`glow-ease`).
- **Hero entrance:** `enter` on the `h1`, the lead and the actions, with a 60ms stagger.
- **Content as an opening crawl:** with scroll-driven animations (`animation-timeline: view()`), each block (headings, paragraphs, images, cards, leaf list items) tilts in gently (22°, 3rem) as it enters and recedes as it leaves, so something is always moving while scrolling.
  - Entry ends 12vh after the block is fully in, so the last blocks settle above the footer; exit starts 12vh before the top edge.
  - Content inside cards and the d20 moves with its box.
  - Headings keep `scroll-margin-top: 6rem`.
- **Sabers:** each blade ignites the first time it enters the screen.
- **Page changes:** a cross-document view transition jumps through hyperspace. The old page zooms out and brightens, the new one arrives from the back, and the `pagereveal` overlay in `Layout.astro` streaks white and blue stars for 0.85s, kept moderate.
- **Documented exceptions to "no infinite loops":**
  - the ship chase under the home hero, with no pause button by the owner's decision (it does not meet WCAG 2.2.2);
  - a few twinkling stars.
- **Reduced motion:**
  - entrances, the crawl, the saber ignition, the ship chase, the hyperspace and the saber cursor are off;
  - the station's beam stays still;
  - the d20 only fades.

## Do's and Don'ts

### Do

- **Do** put `h1`/`h2` in `crawl`, and white text with a `--neon` glow where a saber colour fits.
- **Do** gate hover effects to `(hover: hover) and (pointer: fine)`; Tailwind 4 `hover:` already does this.
- **Do** keep touch targets at 44px (`min-h-11`) and the core-plus-blue focus ring.
- **Do** take every text from `src/i18n/locales/{es,en}.json`; both locales must keep the same keys.

### Don't

- **Don't** use gradient text, eyebrows or numbered labels above headings. The roman numerals in the career index and the "Episode" labels on jobs are the two deliberate exceptions.
- **Don't** make everything glow at rest; that is reserved for headings and highlighted words.
- **Don't** use logos, characters, ships or sounds from the films.
- **Don't** add new infinite loops beyond the ship chase and the twinkling stars.
- **Don't** add a light theme or remove `color-scheme: dark`.
