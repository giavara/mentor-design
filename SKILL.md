---
name: mentor-design
description: Use this skill to generate well-branded interfaces and assets for mentor (marketplace consulting agency + the MarketForce analytics platform), either for production or throwaway prototypes/mocks/etc. Contains essential design guidelines, colors, type, fonts, assets, and UI kit components for prototyping.
user-invocable: true
---

Read the `README.md` file within this skill, and explore the other available files.

If creating visual artifacts (slides, mocks, throwaway prototypes, etc), copy assets out and create
static HTML files for the user to view. If working on production code, you can copy assets and read
the rules here to become an expert in designing with this brand.

If the user invokes this skill without any other guidance, ask them what they want to build or
design, ask some questions, and act as an expert designer who outputs HTML artifacts _or_ production
code, depending on the need.

## Quick reference
- **Tokens & type:** `colors_and_type.css` — import it; fonts self-host from `fonts/` (Poppins).
- **Logos & mark:** `assets/` — wordmark + hexagon mark in black / white / orange-dot variants.
  The hexagon is **only ever black or white**; the dot is **always orange**.
- **Foundations:** see README — black/white + a single orange accent (#FF7237), pill buttons,
  flat borderless/black-line boxes, 4/8/pill radii, near-flat elevation, Poppins, Lucide icons.
- **UI kits:** `ui_kits/marketforce/` (analytics dashboard) and `ui_kits/website/` (agency site) —
  open each `index.html`; components are modular `.jsx` you can lift and recompose.
- **Design-system cards:** `preview/` holds small specimen cards for every token/component.

## Non-negotiables
- Orange is an accent only — never a large fill, never a second shade. Hover/press darken via
  brightness or ink, not a new orange.
- Text is black and high-contrast; grey is for annotations/meta only.
- Brand name is lowercase `mentor`; product is `MarketForce`. No emoji. Tone: concrete, pragmatic,
  "senza fumo" (no smoke and mirrors).
