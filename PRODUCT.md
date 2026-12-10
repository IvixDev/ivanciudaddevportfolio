# Product

<!-- impeccable:product-schema 1 -->

## Platform

web

## Users

**Primary: recruiters and tech leads** evaluating Iván Ciudad Espinar for a role. They usually arrive from LinkedIn, the CV or a direct link, scan the site in a few minutes, and decide whether his profile fits and whether to get in touch.

Secondary visitors (other developers, people curious about the projects) are welcome but are not who the site is optimised for.

## Product Purpose

ivanciudad.com is Iván's personal portfolio: a static, bilingual (Spanish by default, English under `/en`) site with four pages (Home, Projects, Career, About) plus localized 404 and 500 pages.

Success means three things, all confirmed:

1. **Contact.** The visitor writes to him (email, LinkedIn) about a role, a project or a conversation.
2. **The site is the proof.** Its own quality (performance, accessibility, SEO, attention to detail) demonstrates his level before anyone reads the CV.
3. **The person shows through.** Visitors get a sense of who he is outside the code: how he started programming, games, D&D, LEGO, hardware, the gym.

Downloading the CV is supported (Career page) but was not named as a success goal in itself.

## Positioning

**AI Software Developer · Ingeniero Telemático.** Iván builds complete applications and uses agentic AI (agent harnesses, multiple models, his own skills, MCP) as a core part of how he develops.

What backs the claim, and what a neighbouring profile could not copy: more than four years shipping one production eShop, from MasMovil to Orange, moving from backend to frontend to platform. Today it is the platform that generates the eShops of 11 brands, where he works across the full path of a request, from the browser to the cluster (Next.js SSR/PPR, Helm + Nginx proxy generation, Istio routing, Kubernetes on Google Cloud). The frontend and platform experience is the **foundation that proves he takes AI-built applications to production**, not a separate pillar.

**Pending copy change.** The live site still presents him as "Senior Frontend Developer · Ingeniero Telemático" (hero eyebrow, SEO titles and descriptions, image alts in `src/i18n/locales/es.json` and `en.json`). Rewriting that copy to the new positioning is a separate, not yet done task. Note that the new title drops "Senior".

## Operating Context

- Visitors read on both desktop and mobile; reference designs exist at 390, 834 and 1440 px.
- Spanish is the default locale at the root (`/proyectos`, `/trayectoria-profesional`, `/sobre-mi`); English lives under `/en`. The language switch maps each page to its counterpart and keeps the scroll position.
- Contact paths: email (`mailto:`), LinkedIn, GitHub. There is no contact form.
- Some projects are separate Vercel apps served under the portfolio's routes through rewrites in `vercel.json` (public pages, minesweeper, Pokémon types table).
- Hosted on Vercel, with Vercel Analytics and Speed Insights collecting real-user metrics.

## Capabilities and Constraints

- Static output, built with Astro 7, TypeScript (strict) and Tailwind CSS 4; managed with pnpm on Node 24.x (see `AGENTS.md` for the full rules).
- About 5 KB of client JavaScript (gzip). No UI framework on the client: Astro's `ClientRouter` plus a few small scripts.
- Every visible string lives in `src/i18n/locales/es.json` / `en.json`; a missing English key fails the build. Spanish and English must stay in parity.
- Mobile often shows shorter copy variants (`*_short` keys).
- The CV (`public/CV_IvanCiudadEspinar.pdf`) exists only in Spanish; replacing it requires bumping the `?v=YYYY-MM` in `career.cv_url` in both locales.
- Project filter categories: app, experiment, game.
- Quality gates in CI on every PR: ESLint (with `jsx-a11y`), Vitest and `astro check`.

## Brand Commitments

- **Name:** Iván Ciudad Espinar; domain ivanciudad.com.
- **Title:** "AI Software Developer · Ingeniero Telemático" (confirmed; replaces "Senior Frontend Developer").
- **Logo:** the "IC" mark made of eight rectangles (`src/components/ui/Logo.astro`, same path as `public/favicon.svg`).
- **Voice (observed in the current copy, not yet confirmed as binding):** first person, direct and warm, short sentences.

## Evidence on Hand

- **Projects** (`src/content/projects.ts`, images in `src/assets/`):
  - eShop Cache Lab: an experiment comparing SSR, ISR, SSG and Cache Components in Next.js; featured.
  - Gym Tracker: an external app.
  - Pokémon types table: an app.
  - Minesweeper: a game.
- **Career:** the real experience timeline (MasMovil → Orange, four roles), education (Telematics Engineering degree with honours in Programming, Web Development and Software Engineering; EDEM leadership master's) and stack groups, all in the locale files.
- **CV:** `public/CV_IvanCiudadEspinar.pdf` (Spanish).
- **Photos:** hero portrait, Japan (Kinkaku-ji), board games, LEGO, career portrait in a suit (`src/assets/`).
- **Site metrics:** Lighthouse mobile at 100 accessibility and 100 SEO on every route, performance at 99 (README).
- **Absences that must not be fabricated:** no testimonials, client logos, press, or case-study metrics beyond those stated in the career copy. No showcased project yet is specifically an AI or agentic one; agentic work appears only in the "Now" lab text and the stack.

## Product Principles

1. **The site is the evidence.** Every page must hold the standard it claims: fast, accessible, correct in both languages. A regression in quality is a regression in the pitch.
2. **AI claims are backed by production.** Present agentic AI development together with the real platform work that shows he ships, never as a claim on its own.
3. **Optimise for a recruiter's few minutes.** Who he is, what he does, proof, and a way to contact him, reachable without hunting.
4. **Show the person, not just the résumé.** The life outside the code is part of the product, not filler.
5. **Bilingual by construction.** Spanish and English are equal citizens; no string exists in only one of them.

## Accessibility & Inclusion

WCAG 2.2 AA is a requirement: skip link, semantic landmarks and a single `h1` per page; visible focus; touch targets of at least 44 px; checked contrast; WAI-ARIA patterns for tabs, the project filter and the mobile menu; every animation off under `prefers-reduced-motion: reduce`. ESLint `jsx-a11y` rules are never disabled without a justifying comment.
