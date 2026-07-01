# MarketForce — UI Kit

High-fidelity recreation of **MarketForce**, mentor's multi-channel sales monitoring & analytics
platform. Interactive click-through demo built with React (in-browser Babel) + the shared Mentor
tokens (`../../colors_and_type.css`).

> ⚠️ Reconstruction: the live app was not directly accessible during build. Screens are inferred
> from the marketing-site teaser ("Dashboard veramente utili", catalogue/inventory control,
> command-center) and the brief. Share real screens/codebase for pixel-exact parity. Sections with
> no source data are left intentionally empty (see `Placeholder`).

## Run
Open `index.html`. Click sidebar items to switch views; Dashboard and Inventario/Cataloghi are
built out, others show an empty-state. Marketplace chips, date-range segmented control, search and
notifications are cosmetic.

## Files
| File | What |
|---|---|
| `index.html` | App shell — loads React, Lucide, tokens, and all modules. |
| `styles.css` | Kit-specific layout (shell, sidebar, topbar, cards, table, charts). |
| `data.jsx` | Mock data (`window.MF_DATA`) — KPIs, sales series, channels, products, alerts, nav. |
| `components.jsx` | `Icon`, `Badge`, `Sidebar`, `Topbar`, `KpiCard`. |
| `charts.jsx` | Hand-built SVG `SalesChart`, `ChannelBars`, `Donut` (no chart lib). |
| `views.jsx` | `DashboardView`, `InventoryView`, `Placeholder`, `ProductsTable`, `MarketplaceChips`. |
| `app.jsx` | Root `App` — nav + range state, view routing. |
| `assets/` | mentor mark variants used in the chrome. |

## Design notes
- **Chrome:** black sidebar (white-hex mark + reversed wordmark), translucent blurred topbar.
- **Surfaces:** white cards with a **1px black outline**, flat (no drop shadow), 8px radius.
- **Color:** monochrome + orange accent only; status via muted semantic + grey "info". Charts lead
  with brand orange, then quiet analytical hues.
- **Numbers:** tabular figures, European formatting (1.284.500). Icons: Lucide, black, 1.85 stroke.
- **Components are modular** — import any `.jsx` and compose; data is fully separated in `data.jsx`.
