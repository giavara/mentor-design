# Mentor — Design System

A unified visual language for **mentor®**: the agency's corporate / consulting voice and the
data-dense interface of its proprietary analytics platform, **MarketForce**.

> **mentor** is a B2B partner for Italian brands selling on global marketplaces
> (Amazon, Kaufland, Bol, Allegro, eBay, Leroy Merlin, ManoMano, Metro, Maisons du Monde…).
> It pairs strategic + operational consulting with technology — most notably MarketForce,
> a multi-channel sales monitoring & analytics dashboard.
>
> Positioning: *"Siamo i partner che danno ai brand italiani la potenza globale dei marketplace."*
> Operational partners. **Growth without smoke and mirrors** ("crescita senza fumo").
> Authority, analytical clarity, pragmatism, data-driven intelligence — technological yet human.

---

## Sources reviewed

| Source | Where | Notes |
|---|---|---|
| Marketing site | https://www.marketplace-mentor.com | Primary brand reference (Italian, WordPress/Elementor). Home, solutions, MarketForce teaser, client wall, testimonials. |
| MarketForce platform | https://www.getmarketforce.it | Product site for the analytics platform (could not be fetched directly during build — UI kit reconstructed from the marketing-site teaser screenshots + brief). |
| Logo (wordmark) | `uploads/Mentor_logo ufficiale.svg` → `assets/mentor-logo-*.svg` | Lowercase wordmark **"mentor."** with a terminal dot. |
| Mark / favicon | `uploads/Fav-icon_Nero.svg` → `assets/mentor-mark-*.svg` | Hexagon containing a lowercase **"m."** |
| Brief | Project kickoff | Palette `#000000 / #FFFFFF / #FF7237`, typeface Poppins, data-viz + UI component requirements. |

> ⚠️ The MarketForce app itself was not directly accessible. Its UI kit is a faithful
> reconstruction from the platform teaser imagery and the stated requirements (KPI cards,
> catalogue/inventory control, command-center dashboard). **Please share real app
> screenshots or the codebase if you want pixel-exact parity.**

---

## CONTENT FUNDAMENTALS

How Mentor writes.

- **Language:** Italian, in the brand's own materials. Marketing copy is in Italian; UI labels in
  the dashboard kit are kept in Italian to match (Vendite, Margine, Inventario, Resi…). Build in
  the language the deliverable needs — the *tone* below is what travels.
- **Voice — "partner operativi":** first person plural, collaborative. *"Entriamo nel tuo progetto
  e lo facciamo crescere."* We/you ("noi" / "tu"), never a faceless third person. The reader is a
  peer the brand rolls up its sleeves with, not a "customer".
- **Pragmatic, anti-hype:** the signature line is *"Crescita nei marketplace senza fumo"* —
  growth without smoke. Claims are concrete and backed by numbers (*"+11 country · +10mln in ADV ·
  +300 mln di vendite"*). No buzzword soup, no superlatives without proof.
- **Clarity over cleverness:** short declarative sentences. Bulleted capability lists
  ("Per il tuo canale Amazon possiamo fare: …"). Headlines state a benefit plainly
  (*"Dashboard – veramente – utili"*).
- **Confident but human:** authoritative on data and method, warm in testimonials. Em-dashes and
  parentheticals add a spoken, candid rhythm (*"una panoramica (reale e utile)"*).
- **Casing:** the brand name is **always lowercase** — *mentor* — even at sentence start, usually
  with its terminal dot in the logo. Product name is **MarketForce** (camel caps). Headlines are
  **sentence case**, not Title Case. Eyebrows / small labels may be UPPERCASE with wide tracking.
- **Numbers are the hero:** revenue, growth %, margin, country count. Lead with the metric. Use
  tabular figures so columns align. Currency in € with European formatting (1.000,00 €).
- **No emoji.** None in brand or product surfaces. Status is communicated with color + icon, not 🎉.
- **Punctuation motif:** the **dot** after "mentor" is a brand signature — a full stop = a
  finished, no-nonsense statement. Echo it sparingly (the orange dot accent), never overuse it.

*Representative phrases:* "Siamo i partner…", "strategia, operatività, tecnologia",
"senza fumo", "veramente utili", "Parla con un Mentor", "Sprigiona la forza del Mercato".

---

## VISUAL FOUNDATIONS

The look: **stark, geometric, editorial monochrome punctuated by a single hot orange.**

- **Color:** near-total black & white. `#000000` for type and bold surfaces, `#FFFFFF` (or a faint
  neutral grey for app chrome) for grounds. **`#FF7237` orange is a single accent** — one shade, no
  tints, no darker/lighter variants. Used for CTAs, the logo dot, one positive data series, a single
  highlighted word. If orange fills more than ~10% of a frame, it's wrong. Hover/press states darken
  via brightness or ink — never a second orange. A disciplined neutral-grey ramp + muted analytical
  status colors (with a **light-grey "info"**) exist purely to make the MarketForce dashboard legible;
  they never compete with orange.
- **Typography:** **Poppins** throughout — geometric, even, friendly-but-serious. Display/headlines
  in **SemiBold (600)** with tight tracking (-0.02em). Body in Regular (400), **black and
  high-contrast** — grey is reserved for annotations/meta, not body copy. Eyebrows in SemiBold
  uppercase ink, wide tracking (0.14em). Numbers use tabular figures. Single typeface keeps the
  agency and the app visually one family.
- **Spacing & layout:** 4px base scale, generous whitespace on marketing surfaces (let black type
  breathe on white), denser but still airy in the app. 1200px max content width; strong left
  alignment; big type, lots of negative space, few elements per view.
- **Backgrounds:** flat solids — white, warm paper, or full-bleed **black** section blocks for
  contrast/drama. **No gradients, no textures, no busy patterns.** Photography (client maps, product)
  appears as clean, well-lit, mostly neutral imagery; logos of clients shown as quiet monochrome wall.
- **Corner radii:** a tight three-step scale — **4px (XS)** for inputs/chips, **8px (SM)** for
  cards/panels, and **pill (999px)** for buttons, badges, and segmented toggles. Nothing larger.
  The hexagonal mark is the only "sharp" geometry; everything else is gently rounded.
- **Cards:** white surface, hairline `#E4E4DF` border, and a single subtle `--shadow-xs` (or no
  shadow at all). Flat, not glassy — structure comes from borders, not elevation. KPI cards add a
  bold tabular number + a small delta badge. No left-border-accent cards.
- **Borders:** hairline 1px greys for structure (tables, inputs, dividers). Black borders only for
  emphasis (outline buttons, selected states).
- **Shadows:** **flat by default.** Elevation is carried by hairline borders, not drop shadows. The
  only shadow in normal use is a single hairline `--shadow-xs` on raised surfaces; the heavier sm/md/lg
  tokens exist for rare overlays (menus/modals) only. Focus is a soft orange halo (`--shadow-focus`).
- **Transparency / blur:** used sparingly — sticky headers may sit on a translucent white with a
  light backdrop-blur. Avoid heavy glassmorphism.
- **Motion:** restrained and quick. 150–220ms ease-out for hovers/entrances; fades and small
  translateY (4–8px) reveals. No bounces, no parallax theatrics. Numbers may count up on first load.
  Respect `prefers-reduced-motion`.
- **Hover states:** buttons darken (orange → `--orange-600`); links pick up orange + underline;
  cards lift one shadow step and the border darkens slightly.
- **Press / active:** darker still (`--orange-700` / black) and a 1px nudge or `scale(.98)`; never a
  color the component doesn't otherwise use.
- **Disabled:** reduced contrast — grey fill / grey text, no shadow, `not-allowed` cursor.

---

## ICONOGRAPHY

- **System:** Mentor's own materials are largely **typographic + monochrome** and don't ship a
  bespoke icon font. For UI (especially MarketForce) this system standardizes on **[Lucide](https://lucide.dev)**
  — a clean, geometric, outline set whose even **1.75–2px stroke** and rounded joins echo Poppins.
  Loaded from CDN (`lucide@latest`). **This is a documented substitution** — swap for the real app
  icon set if MarketForce ships one.
- **Style rules:** outline (not filled) by default, `currentColor` so icons inherit text color,
  20–24px in UI, 1.75px stroke. Filled/solid variants only for tiny status dots. Keep icons
  monochrome ink/grey; reserve orange for the one element that needs emphasis.
- **The mark as an icon:** the hexagon **"m."** is the brand's signature glyph — use it as the
  app favicon, sidebar collapse logo, loading state, and empty-state motif. `assets/mentor-mark-*.svg`.
- **Emoji / unicode:** **never** used as iconography. Arrows for deltas use Lucide
  (`arrow-up-right` / `arrow-down-right`) or simple ▲▼ in tabular contexts only.
- **Client / partner logos:** shown as a monochrome wall (the real brand logos live on the site;
  not redistributed here). Use neutral greyscale placeholders if you need stand-ins.

---

## Tokens at a glance

- **Colors:** `#000000` ink · `#FFFFFF` white · `#FF7237` orange (single accent).
  Full neutral ramp + semantic + data-viz in [`colors_and_type.css`](colors_and_type.css).
- **Type:** Poppins 300/400/500/600/700. Display 600 / tight, body 400, eyebrow 600 uppercase wide.
- **Radii:** 4 (XS) · 8 (SM) · pill — nothing larger. **Spacing:** 4px base. **Elevation:** flat;
  hairline XS shadow at most, structure via borders. **Eyebrows/labels:** ink, not orange.

---

## Index — what's in this system

| Path | What |
|---|---|
| `README.md` | This file — context, content + visual foundations, iconography, index. |
| `colors_and_type.css` | All design tokens: color, type scale, radii, shadow, spacing. |
| `SKILL.md` | Agent-Skill entry point (for use in Claude Code). |
| `assets/` | Logos (wordmark + hexagon mark) in black / white / orange / orange-dot variants. |
| `fonts/` | Font hosting note (Poppins via Google Fonts CDN). |
| `preview/` | Design-System tab cards — color, type, spacing, component & brand specimens. |
| `ui_kits/marketforce/` | **MarketForce** dashboard UI kit (KPI cards, tables, charts, sidebar, badges). |
| `ui_kits/website/` | **mentor agency** marketing-site UI kit (hero, nav, solution cards, testimonials, footer). |

### UI kits
- **`ui_kits/marketforce/`** — the analytics platform: command-center dashboard, KPI cards,
  data tables, status badges, charts, navigation sidebar. `index.html` is an interactive demo.
- **`ui_kits/website/`** — the agency marketing site: sticky nav, black hero, solution cards,
  client wall, testimonial cards, CTA blocks, footer. `index.html` is an interactive demo.
