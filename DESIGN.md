---
name: Iván Ciudad — Portfolio
description: Dark, two-signal portfolio of an AI software developer; display grotesque for the human voice, mono for the machine voice.
colors:
  ink: "#0B1120"
  ink-raised: "#0E1526"
  surface: "#121A2B"
  line-subtle: "#1A2338"
  line: "#1F2A40"
  line-strong: "#2A3654"
  line-hover: "#34406A"
  fg: "#E8ECF4"
  muted: "#A3AEC2"
  subtle: "#8A97B0"
  faint: "#7D89A3"
  chip: "#C9D1DE"
  brand: "#22D3EE"
  accent: "#A78BFA"
typography:
  display:
    fontFamily: "Bricolage Grotesque Variable, ui-sans-serif, system-ui, sans-serif"
    fontSize: "clamp(46px, 6.4vw, 90px)"
    fontWeight: 800
    lineHeight: 0.98
    letterSpacing: "-0.035em"
  display-cta:
    fontFamily: "Bricolage Grotesque Variable, ui-sans-serif, system-ui, sans-serif"
    fontSize: "clamp(40px, 5.5vw, 78px)"
    fontWeight: 800
    lineHeight: 1
    letterSpacing: "-0.035em"
  headline:
    fontFamily: "Bricolage Grotesque Variable, ui-sans-serif, system-ui, sans-serif"
    fontSize: "clamp(44px, 4vw, 54px)"
    fontWeight: 700
    lineHeight: 1.05
    letterSpacing: "-0.03em"
  title-lg:
    fontFamily: "Bricolage Grotesque Variable, ui-sans-serif, system-ui, sans-serif"
    fontSize: "36px"
    fontWeight: 700
    lineHeight: 1.1
    letterSpacing: "-0.02em"
  title:
    fontFamily: "Bricolage Grotesque Variable, ui-sans-serif, system-ui, sans-serif"
    fontSize: "24px"
    fontWeight: 700
    lineHeight: 1.15
  lead:
    fontFamily: "Onest Variable, ui-sans-serif, system-ui, sans-serif"
    fontSize: "clamp(17px, 1.5vw, 20px)"
    fontWeight: 400
    lineHeight: 1.6
  body:
    fontFamily: "Onest Variable, ui-sans-serif, system-ui, sans-serif"
    fontSize: "17px"
    fontWeight: 400
    lineHeight: 1.6
  body-sm:
    fontFamily: "Onest Variable, ui-sans-serif, system-ui, sans-serif"
    fontSize: "15px"
    fontWeight: 400
    lineHeight: 1.5
  label:
    fontFamily: "JetBrains Mono Variable, ui-monospace, monospace"
    fontSize: "13px"
    fontWeight: 500
    lineHeight: 1.4
  tag:
    fontFamily: "JetBrains Mono Variable, ui-monospace, monospace"
    fontSize: "12px"
    fontWeight: 400
    lineHeight: 1.4
rounded:
  tag: "8px"
  card-sm: "20px"
  card: "24px"
  card-lg: "28px"
  block: "32px"
  full: "9999px"
spacing:
  gutter-mobile: "16px"
  gutter-tablet: "32px"
  gutter-desktop: "clamp(16px, 4vw, 40px)"
  section-mobile: "56px"
  section-tablet: "96px"
  section-desktop: "120px"
  container: "1200px"
  header: "72px"
  touch-target: "44px"
components:
  button-primary:
    backgroundColor: "{colors.accent}"
    textColor: "{colors.ink}"
    rounded: "{rounded.full}"
    padding: "15px 24px"
    height: "44px"
  button-light:
    backgroundColor: "{colors.fg}"
    textColor: "{colors.ink}"
    rounded: "{rounded.full}"
    padding: "12px 24px"
    height: "44px"
  button-secondary:
    backgroundColor: "transparent"
    textColor: "{colors.fg}"
    rounded: "{rounded.full}"
    padding: "12px 24px"
    height: "44px"
  button-secondary-hover:
    backgroundColor: "{colors.surface}"
  button-link:
    textColor: "{colors.brand}"
    height: "44px"
  button-icon:
    textColor: "{colors.muted}"
    rounded: "{rounded.full}"
    size: "44px"
  button-icon-hover:
    backgroundColor: "{colors.surface}"
    textColor: "{colors.fg}"
  chip:
    backgroundColor: "{colors.surface}"
    textColor: "{colors.chip}"
    rounded: "{rounded.full}"
    padding: "6px 12px"
  tag:
    textColor: "{colors.muted}"
    typography: "{typography.tag}"
    rounded: "{rounded.tag}"
    padding: "4px 10px"
  filter-chip:
    backgroundColor: "{colors.surface}"
    textColor: "{colors.muted}"
    rounded: "{rounded.full}"
    padding: "10px 18px"
    height: "44px"
  filter-chip-active:
    backgroundColor: "{colors.accent}"
    textColor: "{colors.ink}"
  card:
    backgroundColor: "{colors.surface}"
    rounded: "{rounded.card}"
    padding: "24px"
  terminal-card:
    backgroundColor: "{colors.ink-raised}"
    typography: "{typography.label}"
    rounded: "{rounded.card-sm}"
    padding: "20px"
  cta-block:
    backgroundColor: "{colors.surface}"
    rounded: "{rounded.block}"
    padding: "clamp(32px, 6vw, 80px)"
  nav-link:
    textColor: "{colors.muted}"
    rounded: "{rounded.full}"
    padding: "0 16px"
    height: "44px"
  nav-link-active:
    backgroundColor: "{colors.surface}"
    textColor: "{colors.fg}"
---

# Design System: Iván Ciudad — Portfolio

## Overview

**Creative North Star: "The Night Terminal"**

The site is a code editor after dark: a deep navy-black room where almost everything is quiet and two lights do all the signalling. Cyan is the cursor, the prompt and the focus ring; violet is the hand reaching out (the main call to action, the active choice). Between them sits a strict split of voices. The human voice is a big, tight, slightly quirky grotesque (Bricolage Grotesque) that says who Iván is and what he built. The machine voice is JetBrains Mono, small and exact, used for eyebrows, dates, tech tags and the terminal card. Onest carries everything in between: readable, neutral body text.

Density is generous. Sections breathe (120px apart on desktop), headlines are huge, and content sits in a 1200px column. The components are friendly and sure of themselves: fully round pills, cards with generous 20–32px corners, and a hover that lifts the card toward you with a soft violet glow. Motion is purposeful and small: things rise into place on load and on scroll, arrows nudge 4px, and every animation switches off under `prefers-reduced-motion`.

Accessibility is a design constraint, not a pass at the end: AA contrast on every text pairing, a visible cyan focus ring that is never removed, 44px touch targets, and layouts that do not shift when the language toggles (labels reserve the width of their translation).

**Key Characteristics:**
- Dark only (`color-scheme: dark`); no light theme.
- Two signals on a tonal navy ramp: cyan `brand`, violet `accent`. Everything else is neutral.
- Three typefaces, three jobs: display for headlines, sans for reading, mono for machine-voice metadata.
- Rounded, pill-heavy form language; no sharp corners anywhere.
- Flat surfaces at rest; depth only as a response (hover lift) or for the one floating object (terminal card).
- Motion on a single soft ease-out curve, always disabled under reduced motion.

## Colors

A tonal navy ramp from near-black to slate, punctuated by two cool neon signals that never share a fill.

### Primary
- **Prompt Cyan** (`brand`): the brand colour, taken from the IC logo. Logo, section eyebrows (`01 — Projects`), card links, the terminal prompt `~`, the current-job dot in the timeline, the status dot in the hero pill, chip hover borders and the global `:focus-visible` outline. It points and orients; it never fills a button.

### Secondary
- **Ultraviolet** (`accent`): the action colour. Primary CTA fill (with `ink` text), active filter chip and active tab, the "Featured" badge outline, the terminal cursor, the skip link, and the violet in the hover glow (`shadow-lift`).

### Neutral
- **Midnight Ink** (`ink`): page background, sticky header background, and the text colour on violet and light buttons.
- **Raised Ink** (`ink-raised`): one step up from the page; reserved for the terminal card.
- **Slate Surface** (`surface`): cards, chips, CTA blocks, the active nav pill, hover fills of ghost and icon buttons.
- **Hairline Subtle** (`line-subtle`): card borders, section dividers, header bottom border, marquee rules.
- **Hairline** (`line`): chip and tag borders, timeline spine, tab and language-toggle containers.
- **Hairline Strong** (`line-strong`): secondary-button borders, category badges, the terminal's three window dots, scrollbar thumb.
- **Hairline Lit** (`line-hover`): card border on hover; hollow timeline dots.
- **Paper** (`fg`): primary text and the fill of the light button.
- **Mist** (`muted`): paragraphs, inactive nav links, tag text, terminal output.
- **Fog** (`subtle`): metadata, dates, footer text, uppercase mono labels.
- **Haze** (`faint`): large decorative text only (the tech marquee).
- **Chip Silver** (`chip`): text inside stack chips.

### Named Rules
**The Two Signals Rule.** Only `brand` and `accent` carry hue. Cyan orients (labels, links, focus); violet acts (CTA, selected state). Never introduce a third hue, and never put white text on either signal: text on `accent` is always `ink`.

**The One Gradient Rule.** The cyan → violet gradient (`linear-gradient(90deg, brand, accent)` clipped to text) appears on at most one highlighted word per headline. Never on backgrounds, blocks, borders or buttons. In forced-colours mode it falls back to `CanvasText`.

**The No Loose Hex Rule.** Components use token utilities (`bg-ink`, `text-muted`, `border-line`), never raw hex. The only literal colour outside `@theme` is the inline critical `#0B1120` in `Layout.astro` that prevents a white flash before CSS loads.

## Typography

**Display Font:** Bricolage Grotesque Variable (with ui-sans-serif, system-ui, sans-serif)
**Body Font:** Onest Variable (with ui-sans-serif, system-ui, sans-serif)
**Label/Mono Font:** JetBrains Mono Variable (with ui-monospace, monospace)

**Character:** A loud, tightly tracked grotesque with a bit of personality against a calm, modern sans, with a monospace "machine voice" for anything that reads like metadata or a shell. All three are self-hosted via Fontsource and their Latin subsets are preloaded.

### Hierarchy
- **Display** (800, `clamp(46px, 6.4vw, 90px)`; 46px mobile, 72px tablet; line-height 0.98–1; -0.035em): the one `h1` per page.
- **Display CTA** (800, `clamp(40px, 5.5vw, 78px)`; 40px mobile, 60px tablet; 1; -0.035em): the closing contact headline.
- **Headline** (700, `clamp(44px, 4vw, 54px)`; 32px mobile, 44px tablet; 1.05; -0.03em): section `h2`s, always under a mono eyebrow.
- **Title Large** (700, 36px desktop / 32px tablet / 26px mobile; 1.1; -0.02em): featured project and project-row titles.
- **Title** (700, 24px / 23px / 20px; 1.15): card titles.
- **Experience title** (Onest 600, 22px / 21px / 19px; 1.3): timeline `h3`s use the sans, not the display face.
- **Lead** (400, `clamp(17px, 1.5vw, 20px)`; 1.6): hero subtitle, `muted`, max ~560–620px wide.
- **Body** (400, 17px desktop, 16px mobile; 1.6): paragraphs in `muted`; bold runs in `fg` at 600.
- **Body Small** (400, 15px; 1.5): card descriptions.
- **Label** (JetBrains Mono 500, 13px desktop / 12px mobile): eyebrows in `brand`; uppercase variants use 0.08em tracking in `subtle`.
- **Tag** (JetBrains Mono 400, 12px): tech tags in `muted`.
- **Marquee** (Bricolage 600, 26px / 24px / 20px): the tech ribbon, in `faint`.

### Named Rules
**The Two Voices Rule.** If it is something a person says (names, headlines, statements), it is Bricolage or Onest. If it is something a machine would print (dates, counts, tech names, section numbers, the terminal), it is JetBrains Mono. Don't set body copy in mono, and don't set tags in the display face.

**The Tight Headline Rule.** Display and headline sizes always carry negative tracking (-0.02em to -0.035em) and line-height at or under 1.1. Body never gets negative tracking.

## Layout

Content lives in a centred column capped at 1200px (`--container-content`), with horizontal gutters of 16px on mobile, 32px from tablet and `clamp(16px, 4vw, 40px)` from desktop. The header is sticky, 72px tall; `scroll-padding-top: 88px` keeps anchored headings clear of it. Nothing ever scrolls horizontally; the tech marquee clips with `overflow: hidden`.

Breakpoints are named, not numbered: `small-tablet` 640px, `tablet` 768px, `laptop` 1024px, `desktop` 1280px, `big-desktop` 1536px. Reference designs were drawn at 390, 834 and 1440.

Vertical rhythm on a 4px base: sections start 56px apart on mobile, 96px on tablet, 120px on laptop and up; a section's internal gap is 16 / 32 / 40px. Cards pad 16–20px on mobile, 22–32px on tablet, 24–44px on desktop (`clamp(24px, 3vw, 44px)` for wide rows).

Layouts change shape across breakpoints rather than just scaling. Project cards are a compact horizontal row with a 112px thumbnail on mobile, vertical cards from tablet, and a "wide" variant spans two columns on tablet with the image on the left. Featured and project rows go horizontal from laptop (image `flex: 1 1 520px`, text `1 1 360–380px`) and alternate direction row by row. The home hero is a three-part grid: text, portrait and a terminal card that overlaps the portrait on laptop. Mobile often gets shorter copy variants (`*_short` strings).

**The Stable Layout Rule.** Interface text that changes with the language (nav, header CTA) reserves the width of its longest translation, so toggling ES/EN moves nothing. Elements revealed by JS (the project filter) reserve their space while invisible.

## Elevation & Depth

Depth comes from a tonal ramp, not shadows: `ink` → `ink-raised` → `surface`, separated by hairline borders that brighten on interaction. Surfaces are flat at rest. Only two shadows exist, and each has one job.

### Shadow Vocabulary
- **Lift** (`box-shadow: 0 24px 48px -24px rgb(167 139 250 / 0.45)`): violet under-glow on a card hovered with a real pointer, together with `translateY(-6px)` and a `line-hover` border.
- **Float** (`box-shadow: 0 24px 60px -20px rgb(0 0 0 / 0.7)`): the terminal card, the one object that sits above the page.

### Named Rules
**The Flat Until Touched Rule.** Cards are flat at rest. Lift appears only on `(hover: hover)` pointers; on touch a tap would leave the card stuck "selected", so touch devices never lift.

## Shapes

The form language is soft and confident: no sharp corners anywhere. Interactive controls (buttons, chips, filters, nav links, the language toggle, badges) are full pills (9999px). Containers scale their radius with their size: tags 8px, compact cards 20px (18px for the terminal on mobile), standard cards and images 24px, featured cards and the portrait 28px, CTA blocks 32px. Nested shapes stay concentric: the portrait ring uses a 32px outer radius, 3px padding and a 29px inner image radius.

Borders are always 1px hairlines (2px for the timeline spine and hollow timeline dots). Images are clipped by their card (`overflow: hidden`) and zoom inside it on hover; they never bleed out.

## Components

### Buttons
Friendly and sure: round, solid, with an arrow that leans forward on hover.
- **Shape:** full pill (9999px), minimum height 44px, `gap: 8px` between label and icon.
- **Primary:** violet fill (`accent`), `ink` text, bold, 15px × 24px padding. Hover: `brightness(1.1)`. Used once per view for the main action (View projects, Write to me, Contact, Download CV).
- **Light:** `fg` fill, `ink` text, semibold. The action inside a project card ("View project").
- **Secondary:** transparent with a `line-strong` border, `fg` text, semibold; hover fills `surface`.
- **Link:** text in `brand` (or `accent`), semibold, with an 18px arrow that slides 4px right on hover.
- **Icon:** 44px circle, `muted` icon; hover `surface` fill and `fg` icon. Always carries an `aria-label`.
- **Focus:** the global 2px `brand` outline, 3px offset. External links append a screen-reader "opens in a new tab".

### Chips
- **Stack chip:** `surface` pill, `line` border, `chip` text at 15px, 6px × 12px; hover turns the border `brand`.
- **Tech tag:** 8px corners, `line` border, mono 12px in `muted`, no fill.
- **Badge:** mono pill with an outline only: "Featured" in `accent`, category in `line-strong` / `muted`.
- **Filter chip / tab:** inactive is a `surface` pill with `line` border and `muted` text; hover brightens border and text; active (`aria-pressed` / `aria-selected`) fills `accent` with `ink` text.

### Cards / Containers
- **Corner Style:** 20px on mobile, 24px from tablet (28px for featured and project rows).
- **Background:** `surface` on `ink`.
- **Shadow Strategy:** flat; Lift on hover (see Elevation & Depth).
- **Border:** 1px `line-subtle`, becoming `line-hover` on hover.
- **Internal Padding:** 16–20px mobile, 22–32px tablet, 24–44px desktop.
- **Whole-card links:** the card's link stretches over the card (`after:absolute after:inset-0`), so the entire card is one click target with one accessible name.

### Navigation
- **Header:** sticky, `ink` background, `line-subtle` bottom border, 72px tall. Animated IC logo in `brand` on the left, four page links, the ES/EN toggle and a primary "Contact" pill on the right.
- **Links:** Onest 15px medium pills, 44px tall; inactive `muted` → `fg` on hover; current page gets a `surface` pill, `fg` text and `aria-current="page"`.
- **Language toggle:** a `line`-bordered pill group holding mono uppercase ES / EN; the current language is a `surface` pill.
- **Mobile:** compact language toggle plus a 44px menu button (`aria-expanded`, `aria-controls`) that opens a full-width panel of 18px links and a full-width primary Contact button; Escape closes it and returns focus. The footer repeats the page links on mobile.

### Terminal Card (signature)
A small shell window that replays a real AI-agent session on this site (the profile change of PR #20): proof of the positioning rather than a claim. `ink-raised` background, `line` border, 20px corners, Float shadow, JetBrains Mono at 13–14px with 1.75 line-height. Three `line-strong` window dots with the repo name in `subtle` on the right; the shell prompt as `~` in `brand` and `$` in `muted`; the request to the agent behind an `accent` `>` in `fg`; agent steps as an ordered list with small `brand` dots in `muted`, the check step closed by a `brand` check icon; the outcome in `fg` behind a filled `brand` circle-check; and a blinking `accent` block cursor. The steps enter one after another after the card lands (`fade`, 1.1s start, 380ms apart), once per load. Every line must be a true account of work done with agents; never a fabricated demo. On laptop it overlaps the portrait and floats (7s, 10px).

### Portrait Ring (signature)
The hero portrait sits inside a 3px frame whose border is a rotating conic gradient (`brand` → `accent` → `ink` → `brand`, 7s per turn), with concentric 32 / 29px corners. It is the LCP element, so it enters with a rise that never hides it (no opacity).

### Experience Timeline (signature)
An ordered list on a 2px `line` spine. Each entry is a card from tablet up (plain text beside the line on mobile). The current role has a filled `brand` dot with a pulsing ring; past roles have hollow `line-hover` dots. Dates and company names are mono; the current date is `brand`.

### Tech Marquee (signature)
A full-bleed ribbon between `line-subtle` rules: tech names in display 600 `faint`, separated by `✦` that alternates `brand` and `accent`, scrolling linearly every 30s and pausing on hover. The duplicate copy is `aria-hidden`.

### Section Header
Mono `brand` eyebrow with a section number (`01 — Projects`), a Headline `h2`, an optional `muted` description, and an optional "View all" link aligned right from tablet.

## Do's and Don'ts

### Do:
- **Do** use token utilities for every colour, radius, shadow and duration (`bg-surface`, `rounded-card`, `shadow-lift`, `duration-(--duration-fast)`).
- **Do** keep violet for action and cyan for orientation: one primary violet button per view, cyan for eyebrows, links and focus.
- **Do** put mono eyebrows above every section headline, in `brand`, with the section number.
- **Do** use the single easing curve `cubic-bezier(.2, .7, .2, 1)` with the duration tokens: 200ms for colour, 350ms for lift, 700ms for image zoom, 900ms for entrances.
- **Do** animate entrances with transform only for anything that is LCP or text (`rise`, scroll `reveal`), so contrast and LCP are never delayed.
- **Do** gate hover-only effects behind `@media (hover: hover)` and turn off every animation and transition under `prefers-reduced-motion: reduce`.
- **Do** keep touch targets at 44px minimum and the 2px `brand` focus outline at 3px offset.
- **Do** use `@tabler/icons` outline SVGs at stroke 1.8–2.2, 16–22px in buttons and 26–32px in cards, `aria-hidden` when decorative.

### Don't:
- **Don't** add a third hue, or put white text on `brand` or `accent`.
- **Don't** use the cyan → violet gradient on more than one word per headline, or on any background, border or button.
- **Don't** use `faint` for body text; it is for large decorative text only.
- **Don't** add shadows to cards at rest, or lift cards on touch devices.
- **Don't** use square or small-radius corners on buttons, chips or cards; controls are pills, containers 20–32px.
- **Don't** set body copy in mono or tags in the display face.
- **Don't** use emoji; the only ornamental glyph is `✦` in the marquee.
- **Don't** add a light theme or remove `color-scheme: dark`.
- **Don't** remove focus outlines or let language switching shift the layout.
