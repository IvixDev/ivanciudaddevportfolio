# Redesign directions: three prototypes to compare

Exploration only, branch `claude/redesign-options-86913f`. Nothing in production changed: no existing component, layout, `global.css`, `DESIGN.md` or locale file was touched. The prototypes live in their own sandbox:

| Path | What |
|---|---|
| `src/pages/lab/redesign/index.astro` | Index linking the three directions |
| `src/pages/lab/redesign/{a,b,c}.astro` | One page per direction |
| `src/lab/redesign/LabDoc.astro` | Bare HTML shell (noindex, no `Layout.astro`, no `global.css`) |
| `src/lab/redesign/{a,b,c}.css` | Each direction's own Tailwind theme |
| `src/lab/redesign/{a,b,c}/*.astro` | Each direction's small components |
| `src/lab/redesign/links.ts` | Real PR #20, LinkedIn and GitHub URLs |
| `redesign/screens/` | Screenshots (full page and first viewport, 1440 and 390 px) |

## How to view

```powershell
fnm exec --using=24 pnpm.cmd astro dev --port 4417
```

Then open `http://localhost:4417/lab/redesign` (index), or `/lab/redesign/a`, `/b`, `/c`.

All copy comes from `src/i18n/locales/es.json`, `src/content/projects.ts` and the git history. The few connecting sentences I wrote are listed under each direction as draft copy. Spanish only.

## Starting point

The audit (`audit/REPORT.md`) found a solid craft floor wearing the "AI dev portfolio" template: gradient headline word, numbered mono eyebrows, a spinning conic ring, a fake terminal, a tech marquee, a violet lift glow and the same entrance on every block. The content is what nobody else can copy: the real agent session (PR #20), the 11-brand Orange platform, and the personal photos. The audit also flagged *positioning without proof* (H1/H2): the AI claim has no production bridge and the session can't be verified.

None of the three directions uses gradient text, eyebrows or kickers, section numbers, glows, a fake terminal window, a marquee or an infinite loop. Each one links the agent session to the real PR, shows the email as text (audit H7), offers the CV from the home page (H28) and gives the personal photos real space with captions on mobile (H22). Each one rejects the template in its own way:

- **A** swaps the dark-tech look for print and a reading voice.
- **B** keeps a dark ground but makes the platform work itself the main graphic.
- **C** makes the page a document whose metadata is the proof.

Impeccable's launcher could not download its engine (same curl error as in the audit), so `concept-seed` did not run. The directions come from the new-work-world derivation done by hand: the audience is Spanish tech recruiters and leads; the candidate worlds were broadsheet supplement, transit line map, technical drawing sheet, LEGO instruction booklet, D&D character sheet, Swiss poster and photo zine; the three picked cover three different material families.

---

## A · Suplemento

![A desktop](screens/a-desktop-fold.png)

**Concept.** The home page is a Sunday-supplement feature about Iván. A serif headline with *agentes de IA* in italic (the emphasis comes from the type, not a gradient), a standfirst, a byline with the visible email and the CV, and the Kyoto photo as the lead photograph with a real caption. The agent session is a *despiece*, the boxed sidebar a magazine uses for "how it was made": the prompt as a large pull-quote, the three steps as a ruled row, and "PR #20 fusionado" linking to GitHub. Career reads as a long-form piece headed by the platform ("La plataforma que genera las eShops de 11 marcas"), with one drop cap on the Orange role. The back page is the About CTA ("¿Hablamos de código… o de rol?"), the email set large, and the dice and LEGO photos.

**Palette and type.** Warm paper `#F3EEE4`, ink `#1C1915`, soft ink `#574F46`, rules `#CBC1B0`, one accent: tile red `#A8361B` (underlines, drop cap, selection). Newsreader (optical-size serif) for the voice, Public Sans for bylines, dates and controls. No monospace anywhere. Light theme: recruiters reading during the working day.

**Proof.** The session is told as a story with its PR link; the platform heads the career; the Kyoto photo shows his face and a life in the first viewport.

**Risks.**
- It is the furthest from "developer" in tone. Some tech leads may read "writer" before "engineer"; the platform headline has to carry that.
- Editorial serif portfolios are becoming a trend of their own. It needs a real editorial grid and real editing to avoid being a costume.
- On mobile the Kyoto photo falls below the fold, after the name (good for the H21 finding, but the face arrives later).
- Draft copy to review: "Así se reescribió esta web", the paragraph about the agent, "La orden, en claude:", the Kyoto caption extension and the career headline.

Screens: `screens/a-desktop.png`, `screens/a-desktop-fold.png`, `screens/a-mobile.png`, `screens/a-mobile-fold.png`

---

## B · Línea

![B desktop](screens/b-desktop-fold.png)

**Concept.** A metro map at night. The positioning line *"del navegador al clúster"* becomes the main graphic: **L1 · Plataforma eShop · 11 marcas** draws the path of a request through the stations he works on (Navegador → Istio → Nginx with the Helm proxy generator → Next.js SSR→PPR), with a band noting that they run on Kubernetes on Google Cloud. **L2 · Esta web, con un agente de IA** is the real session as a second line, and its terminus is a working link to PR #20. Career is a vertical line from the 2022 internship to Orange today, and the personal photos are the *Salidas* (exits). The colour of a line carries meaning (L1 = production platform, L2 = agentic work), and the line badges are real labels, not decorative numbering.

**Palette and type.** Near-black warm ground `#131313` (not navy), chalk `#F4F1EA`, dim `#B5B0A6`, line yellow `#F5C400` and line red `#FF5C70`. Archivo with the width axis (condensed 72% for display, normal for body), in the spirit of signage. Primary action: a solid yellow email button.

**Proof.** The strongest of the three. It turns the 11-brand platform from a sentence into a diagram a tech lead can check, and puts the AI work on the same map as the production work (PRODUCT principle 2: AI claims backed by production).

**Risks.**
- **Factual check needed:** I ordered the stations as Navegador → Istio → Nginx → Next.js from the career text. Iván must confirm the real order of the hops and whether anything (CDN, ingress, microfrontends) is missing. The diagram is only worth showing if it is exact.
- The metro metaphor can turn into a gimmick if it spreads to every page. It should stay on the home page and career, and leave the rest plain.
- Dark again: less of a break from the current look than A or C, even though it drops the navy and the neon.
- Draft copy to review: line titles and notes, "Trabajo en todo el recorrido", "El final de línea es el PR", "Salidas".

Screens: `screens/b-desktop.png`, `screens/b-desktop-fold.png`, `screens/b-mobile.png`, `screens/b-mobile-fold.png`

### B variants after Iván's colour input

Iván's favourite colours are the blue and purple of the current site, and he likes Star Wars (the blue and red of lightsabers, a space theme). The structure stays the same; the variants only swap tokens. `src/lab/redesign/b/BPage.astro` takes a `theme` prop, and `b.css` overrides the tokens on `<body>`.

- **B2 · azul y morado** (`/lab/redesign/b-azul-morado`): the current navy `#0B1120`, cyan `#22D3EE` for L1 (platform) and violet `#A78BFA` for L2 (agent), on a static starfield. The audit flagged cyan + violet on navy as the archetypal "AI dark theme" (G14). Here each colour names one line, so they carry meaning instead of decorating. The risk is that it still reads closest to the current look.
- **B3 · sables de luz** (`/lab/redesign/b-sables`): deep space `#05070D`, a static starfield, lightsaber blue `#4DB2FF` for the platform and lightsaber red `#FF4D4D` for the agent. Only the rails and stations get the lightsaber treatment: a near-white core with a halo in the blade's colour. No logos, lettering or recognisable franchise elements, just the colour and the space ambience. The glow goes against the audit's "no glow" rule, but it is the brief's own request and appears on the lines only, never on cards or text.

Screens: `screens/b-azul-morado-{desktop,mobile}{,-fold}.png`, `screens/b-sables-{desktop,mobile}{,-fold}.png`

---

## C · Lámina

![C desktop](screens/c-desktop-fold.png)

**Concept.** The site is a sheet of technical drawing, the kind a Telematics Engineer signs: a 1.5px frame around the page, real drafting-grid paper, and in the corner the two blocks every drawing carries. The **cajetín** (title block) holds author, title, degree and contact (email as text, LinkedIn, GitHub, CV). The **revision table** lists real PRs from this repository's history (#21, #20, #17, #16, #12) with dates. Revision #20 is the agent's: written in red pencil, with the prompt and its steps, and linked to GitHub. Projects are figures ("Fig. 2 · eShop Cache Lab"), each with a caption and a spec line; the featured lab takes the full width. The personal photos continue the figure numbering.

**Palette and type.** Cool drafting paper `#ECEDE8`, graphite `#1F2226`, lead `#50555C`, hairline `#A7ABB0`, one accent: red pencil `#B8321F`, used only for the agent's revision and focus. IBM Plex Sans for text; IBM Plex Mono only for real data (PR numbers, dates, the email, tech lists), never as a costume.

**Proof.** The most verifiable: every revision row is a clickable PR, so "I build with agents" becomes a changelog anyone can audit. Quiet, credible, engineer-coded without any terminal.

**Risks.**
- The quietest of the three: it may read as *dry* to a recruiter skimming for 30 seconds, and the personality depends on the photos further down.
- The revision table must be kept up to date, or it ages fast. It could be generated from the GitHub API or git at build time.
- The featured eShop Cache Lab screenshot is still the generic "Welcome to Product Store" image (audit H17). This direction makes that weakness more visible.
- On mobile the cajetín sits below the hero, so the email appears after the first screen.
- Draft copy to review: the revision descriptions (translated from commit titles), "Revisiones de esta web", the "Fig." captions.

Screens: `screens/c-desktop.png`, `screens/c-desktop-fold.png`, `screens/c-mobile.png`, `screens/c-mobile-fold.png`

---

## Recommendation

**B · Línea** as the direction, taking two disciplines from the others: C's revision table as the proof module on Career (each agentic change is a real PR), and A's reading discipline (measured paragraphs, email as visible text, real captions on every photo).

B is the only one where the specific claim (*del navegador al clúster, 11 marcas, con agentes*) becomes the design itself rather than a caption on it. It answers the audit's central "positioning without proof" finding. It's also the most unlike any other portfolio. The precondition is that Iván confirms the request path is exact.

If he prefers a clean break from dark, or a calmer register, **C** is the safest strong option, and **A** is the most personal.

## Not done / caveats

- ES only, home page plus one more section per direction (A: career; B: map and career; C: projects). No `/en`, no inner pages.
- Fonts load from Google Fonts in the prototypes. A real build should self-host them with Fontsource, as the current site does.
- The `lab` routes are built by `astro build` and would land in the sitemap if this branch were merged. They are noindex, but this is not a branch to merge as is.
- Motion was deliberately left out: none of the prototypes animate. The "one authored moment" would be decided after the direction is chosen. For B the natural one is drawing the L1 line once on load.
- `pnpm lint`, `astro check` and `pnpm test` pass.

---

## B3 · Sables, as a four-page site (`/lab/sables`)

Iván chose the lightsaber variant and asked for visible sabers and stars, a per-page role, new copy and less detail about his current employer's setup. This is the most developed prototype: all four pages, ES only.

| Route | Role | What it shows |
|---|---|---|
| `/lab/sables` | Indexable summary of the other three pages | Hero, method summary (red saber), employers (blue saber) and three areas of current work, four projects, three photos. Each section links to its page; real `<h2>`s and a meta description. |
| `/lab/sables/trayectoria` | The CV | Employers first: **Orange** (MasMovil → MasOrange → Orange as a saber) and **Capgemini** (three roles). Current work at a high level only: multibrand online store, connectivity (Nginx, proxies), brand configuration and component preview platform. The full agentic method (red, nine steps), the AI journey from 2024 to Orca (blue), education, stack. |
| `/lab/sables/proyectos` | Showcase | Large screenshots. The featured lab spans the width. No filter (4 projects). |
| `/lab/sables/sobre-mi` | Geekier and warmer | Kyoto photo, a **d20 roll** that reveals a real fact (a 20 is a critical that links to email), "En la mesa", "Construir con las manos", all favourites visible (no tabs), "¿Hablamos de código… o de rol?" |

**Sabers.** `sables/Hilt.astro` is a generic hilt drawn as SVG, which doesn't replicate any film prop. `SaberLine.astro` is the hilt plus a blade with a white core and a halo in the blade's colour (`saber-blade` utility). Stations hang from the blade on ticks. The blade is vertical on mobile, horizontal from `lg`, and always vertical for long lists. It ignites once on load (760 ms, expo ease-out); `prefers-reduced-motion` switches this off. The colours mean something: **blue = production and career**, **red = the agentic method**. No logos, lettering or recognisable franchise elements.

**Stars.** A static three-layer starfield on the body (`starfield` utility, tiles of 397/613/977 px so the repeat doesn't show). The heroes add ten brighter stars that twinkle slowly (`Stars.astro`), also off under reduced motion.

**Copy.** New copy lives in `src/lab/redesign/sables/copy.ts`, not in `es.json`, and all of it is a **draft for Iván to review**. Facts come from what he said on 2026-12-10:
- Providers: Claude, Gemini, GPT.
- The method: requirements → viability and strategy → technologies → process and architecture → skills → specifications → plans with Fable or Opus → implementation with Sonnet → small tasks with Haiku, minimising tokens.
- He is aiming to become a product engineer ("ingeniero de producto").
- The AI journey: autocomplete and ChatGPT (2024), chat plugins, the Claude Code / OMP / OpenCode harnesses, MCP, skills and subagents, Orca with parallel worktrees.
- The employer: MasMovil was his client while he was an external Capgemini consultant (2023–2024); he joined in Nov 2024, already as MasOrange; it is Orange since September 2026. Role: Senior Frontend Developer until Nov 2026, AI Software Developer since Dec 2026.

The eShop Cache Lab description was rewritten so it no longer mentions the employer. The d20 facts are all from `es.json`.

**Hero chase.** A low full-width band right below the home hero (`ShipChase.astro`), so the first screen also shows the top of the next section. Two original ships drawn as SVG in a 12 s loop. They nod to the classic rebel-vs-empire fighter pair, drawn from scratch: the white one has four wings spread in an X (a lighter near pair, a darker far pair), wingtip cannons and wing-root engines, with red details and green shots; the black one a round cockpit between two angled flat wings. First the white one runs left to right in an S while the black one chases it firing red; a little later they come back right to left with the roles swapped. Loop 12 s, exactly five lane cycles of 2.4 s, so dodges and shots land at the same point of every pass (a 10.4 s loop drifted against the 2.4 s shot cycle and let bolts pop up mid-screen). They fly straight and then sidestep sharply to the other lane (straight 0.84 s, dodge 0.36 s, every 2.4 s), the leader first and the chaser 0.3 s later, following it, 1 s behind. The chaser fires a double shot while they still share a lane; the leader sidesteps and the bolts cross the whole page where it was. Shots only switch on once the chaser is on screen, so no bolt pops up mid-flight. Each pass has its own copy of each ship (ShipWhite.astro, ShipBlack.astro), so leader and chaser roles do not depend on the other pass. The nose only tilts during the dodge. Ships turn around off screen. Size and S height scale with the viewport (`--ship`, `--amp`). Only `transform`/`opacity`; the loop stops off screen; under reduced motion it is a still frame.

**Portrait as a battle station.** The photo stays clean: a thick grey rim, and attached to the edge outside the circle (upper right) a satellite dish seen from the side (dish, feed arm, struts, mast) that charges energy in its receiver (a growing, flickering glow and three rings closing in, 1.8 s) and fires a green beam when the page loads (StationDish.astro). Clicking the dish (a real button, keyboard reachable) or the photo (a pointer shortcut) charges and fires again. Drawn from scratch as a nod, not a copy of any film artwork. Under reduced motion the beam is shown still. Screens: `sables-station-charge-1.png`, `sables-station-charge.png`, `sables-station-fire.png`.

**Accessibility gap, by Iván's decision.** The loop has no pause button. Moving content over 5 s without a pause control fails WCAG 2.2.2 (level A). Reduced-motion users get a still frame, but before this goes to production it needs a pause control or a finite run.

**Saber toggle.** Each saber hilt is a button (`aria-pressed`): pressing it retracts the blade and pressing again ignites it (300 ms on the `scale` property, so it does not fight the first-view `ignite` animation on `transform`). Works with keyboard and shows a focus ring.

Screens: `screens/sables-chase-loop-{1..5}.png` (outbound at 2.1 and 3.1 s, return at 7.1, 8.1 and 9.1 s), `screens/sables-saber-{off,on}.png` and `screens/sables-home-desktop-reduced-motion.png`.

**Logo.** The header and footer use the current IC/E logo (`src/components/ui/Logo.astro`, without `animated`), in `chalk`, turning saber-blue on hover.

**Copy review (2026-12-10).** Checked against how building with agents is described today (spec and plan before code, one model per kind of task, subagents, review of agent output). Shorter sentences, one idea each, jargon explained for non-developers (skills = reusable instructions per technology; harnesses = agents in the terminal that read, edit and run; Orca = several agents, each in its own copy of the repo). The hero lead now opens with role and employer, and the duplicated role line above the H1 is gone.

**Design reviews applied** (taste, impeccable, emil):
- Hero fills the first screen on desktop and is centred vertically; the duplicate role line was removed so the H1 leads.
- Buttons get press feedback (`btn-press`: scale 0.97, 120 ms) and colour transitions; the project image zoom is 300 ms instead of 500 ms.
- Sabers below the fold now ignite when they enter the viewport instead of on load, where nobody saw them (`saber-wait` + IntersectionObserver; without JS they render lit).
- Kept on purpose: dark ground and starfield (tech page), no caption under photos, a single accent per meaning (blue = career, red = method, green only for the white ship).
- Not applied: the taste skill wants one section per screen and stock-like photo counts; that fits a company site, not a personal CV page, so sections keep their natural height.

**Open points for Iván**
- "Hace 2 años" was written as 2024.
- Capgemini descriptions still name the MasMovil brands (from `es.json`).
- All copy in `copy.ts` is a draft until he approves it; then it moves to `es.json`/`en.json`.

**Caveat found while building.** The dev server did not generate Tailwind classes for files created after it started. Restart `astro dev` after adding new lab files, or check with `astro build`.

Screens: `screens/sables-{home,trayectoria,proyectos,sobre-mi}-{desktop,mobile}{,-fold}.png`

### Motion and type review (emil, taste, impeccable)

- Hero entrance once per load on all four pages (`enter` utility: up 8 px and fade in, 500 ms, 60 ms apart; reduced motion: fade only).
- d20: the number rolls in (rotate and grow, 250 ms); a 20 lights a red saber across the top of the box.
- Home project cards zoom their image 1.02 like the Projects page; the dodge uses the stronger ease-in-out curve.
- Type scale in three body roles (`type-lead` 18/20 px, `type-prose` 18 px, `type-meta` 15 px, all with roomy leading for light-on-dark), one size per heading level (`type-h2`, `type-h3-lg`), paragraphs capped near 65 characters, and a lighter `body` grey for running text so `dim` is left for dates and secondary data.
- Date ranges in lab-only copy use an en dash; ranges that come from the shared i18n files keep the em dash.
- Screens: `sables-type-{home,trayectoria,trayectoria-2,proyectos,sobre-mi}.png`, `sables-d20-crit.png`.

### Career page puts experience first

Iván felt the page leaned too much on how he works with agents. Order now: experience (one entry per job, newest first, on a lit blue saber rail, with each job's technologies as chips), education, stack (chips per group), and only then a compact "Cómo trabajo con agentes" with the method saber; the AI journey folds into a `<details>`. The `#metodo` anchor from the home page still lands there. Screens: `sables-type-trayectoria.png`, `sables-trayectoria-mobile.png`.

- Follow-up: the experience list now hangs from a real saber (hilt you can toggle, blade that ignites on view; `SaberLine` takes children when it has no stations), an index after the hero jumps to each section (smooth unless reduced motion), and "Mi evolución con la IA" is shown open next to the method saber. The home crawl intro was tried and removed at Iván's request.
- Yellow titles (moderate version of the films' crawl): page h1s and section titles use `--color-crawl` (#ffd23f, ~14:1 on the void). Whole sections (`main > section[aria-labelledby]`, heroes excluded) are tied to scroll with `animation-timeline: view()`: each rises in tilted from below during its first 35vh on screen and tilts away and fades only once its end is within 35vh of the top, so it sits flat and still while read. No JS; static where unsupported (Firefox) or under reduced motion. Index jumps land 6rem below the top with the section fully settled. Screens: `sables-section-crawl-{1,2,3}.png`.
- Follow-up round: section dividers removed (space and the yellow titles separate sections); stronger section crawl (40° tilt, entry over the first 55vh, exit once the end is within 45vh of the top); body text in light sand `#d9c9a0` (~11:1) and secondary text in muted sand `#9e8e66` (~6:1) instead of greys.
- Star Wars nods (own, no logos or film lines): an "Episodio I, II…" kicker above each section title (CSS counter, hidden from screen readers); a hyperspace jump between sables pages (cross-document view transition plus star streaks on `pagereveal`, off under reduced motion and where unsupported); project cards turn into blue scanline holograms on hover (mouse only); keyboard focus glows like a saber blade. Screens: `sables-sand-sections.png`, `sables-holo-hover.png`, `sables-hyperspace.png`, `sables-focus-saber.png`.
- Follow-up: the last section of each page now fully settles (entry ends at `min(55vh, 100%)` of its entry range, so short sections finish when wholly on screen). "Episodio" numbering moved off section titles: it labels each job in the career experience (the first job is Episodio I) and the page index uses I–IV (`roman.ts`, tested). Projects are now fully holographic cards (blue border and glow, scanlines, light-blue text; screenshot in blue monochrome that regains colour on hover/focus with a mouse, always in colour on touch); on the projects page each card puts a smaller screenshot (5/12) beside its text. Screens: `sables-proyectos-holo.png`, `sables-holo-hover.png`, `sables-episodes.png`.
- Palette pass: every heading (h1–h4) in the crawl yellow, except inside holograms (light blue). Buttons follow the palette through `.btn` + `btn-primary` (yellow fill), `btn-secondary` (yellow outline) and `btn-holo` (blue outline inside hologram cards); the d20 button is primary too. Link hovers, the current nav underline, the index hover and the current job date moved from blue to yellow; blue is kept for sabers, holograms and the keyboard focus glow. On "Sobre mí" the photos are smaller (hero 384px, side photos 448px next to 7/12 of text). Screens: `sables-buttons-home.png`, `sables-sobre-mi.png`, `sables-titles-yellow.png`.
- Neon pass: h1/h2 stay crawl yellow; h3/h4 are white with a blue saber glow (red on the method title via `.neon-sith`). Buttons are outlined sabers (`btn-saber`): white core border with a blue glow for the main action and red (`neon-sith`) for the secondary one and the d20; hover brightens the blade. Hovers and navigation use the same neon (`hover:neon`), the current page in the menu carries a thin glowing blade instead of an underline, and the logo glows blue on hover. Screens: `sables-neon-buttons.png`, `sables-neon-titles.png`.
- Glow pass: everything that was plain white now glows by default (`neon`, stronger: 3/14/30px): highlighted words in prose, photo captions, saber station names, stack group names, favourites, the d20 number and the current page in the menu (plus its blade underline). Hovers add a brighter glow (`neon-strong`): jobs (title and their stem on the saber), experience points, education and stack blocks (border lights up), tech chips (`chip` + `hover:glow-ring`), saber stations (stem and name in the blade's colour), home work points, photos and the d20 box. Blue by default; red in the method saber, favourites and the d20 (`neon-sith` on an ancestor sets `--neon`). Screens: `sables-neon-default.png`, `sables-hover-job.png`, `sables-hover-station.png`, `sables-hover-favorites.png`.
- Final design review (impeccable + taste): removed the category kicker above each project title (category now leads the tags line) and the photo captions that only labelled the picture (the alt text already describes each photo). Kept on purpose, as asked by Iván: the section crawl on scroll and the saber glows (both skills flag scroll-linked section motion and zero-offset glows as defaults to avoid; here they are the brief), and the "Episodio" labels on jobs.
- Persistent glow is limited to headings (incl. stack group names) and highlighted words in prose; saber station names, favourites and the d20 number only glow on hover.
- Logo and name in the header glow with both sabers fused: white core, blue glow to the left and red to the right (`neon-duo`), brighter on hover. Screen: `sables-logo-duo.png`.
- Saber cursor (`SaberCursor.astro`), desktop with a mouse only and off under reduced motion: a mini lightsaber follows the pointer with its tip on the click point, swings on press and throws 10 short sparks that fall and fade (WAAPI, transform and opacity, removed when done). The system cursor comes back over text fields; clicks reach the page underneath. Also removed "Esta página hace de currículum" from the career intro. Screen: `sables-cursor-sparks.png`.
