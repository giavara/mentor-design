# Fonts

**Mentor uses [Poppins](https://fonts.google.com/specimen/Poppins)** (SIL Open Font License) for
everything — agency and MarketForce alike. It is the **specified brand typeface**, not a substitution.

Poppins is **self-hosted** from this folder. `colors_and_type.css` declares `@font-face` rules for
the weights in use — Light 300, Regular 400, Medium 500, SemiBold 600, Bold 700 (+ italics) — all
pointing at the `.ttf` files here. No CDN dependency; the system works fully offline.

The full upright + italic axis (Thin → Black) is included in this folder for any heavier/lighter
display needs; add matching `@font-face` rules if you reach for them.

> For production you may convert to `.woff2` for smaller payloads, keeping the same `@font-face`
> family name (`Poppins`) and weights.
