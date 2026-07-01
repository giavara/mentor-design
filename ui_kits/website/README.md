# mentor agency — Website UI Kit

High-fidelity recreation of the **mentor** marketing site (marketplace-mentor.com). Interactive,
responsive, single-page demo built with React (in-browser Babel) + the shared Mentor tokens.

## Run
Open `index.html`. Scroll the page; the solution section has working tabs (Amazon / Amazon Ads /
Marketplace). Nav, CTAs and links are cosmetic. Copy is the brand's own (Italian).

## Files
| File | What |
|---|---|
| `index.html` | Page shell — loads React, Lucide, tokens, modules. |
| `styles.css` | Layout + components (nav, hero, sections, cards, footer). |
| `data.jsx` | Site content (`window.SITE`) — nav, stats, solutions, testimonials, clients, MarketForce feats. |
| `components.jsx` | `Icon`, `Button`, `Nav`, `Hero`, `Footer`. |
| `sections.jsx` | `Stats`, `Solutions` (tabbed), `Testimonials`, `Clients`, `MFTeaser`, `CTA`. |
| `app.jsx` | Root `App` composing the page. |
| `assets/` | mentor wordmark + mark variants. |

## Design notes
- **Hero & key blocks are full-bleed black** for drama; body sections are white / faint grey.
- **One orange accent** — the signature dot in headlines, list checks, primary CTAs. Everything else
  is ink on white.
- **Pill buttons**: orange primary (darkens on hover via brightness), ink-outline ghost (inverts on
  hover; white outline on dark).
- **Black-outline boxes** for the stats strip; flat cards elsewhere; 8px radius; no drop shadows.
- **Type**: Poppins SemiBold display with tight tracking, sentence-case headlines, uppercase eyebrows.
- **Placeholders**: the international map and client logos are left as labelled placeholders — drop in
  the real brand assets (the site's own SVGs are not redistributed here).
