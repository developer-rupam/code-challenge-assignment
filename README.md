# CNAPP Dashboard

A configurable cloud-security dashboard built with **React 19**, **Tailwind CSS 4**, **Zustand** and **Vite**. The dashboard is generated from a JSON file: categories contain widgets (donut charts, stacked bars, empty-state graphs, text), and users can add, remove, search and reset widgets. Changes persist across reloads.

## Table of contents
- [Features](#features)
- [Tech stack](#tech-stack)
- [Getting started](#getting-started)
- [Available scripts](#available-scripts)
- [Project structure](#project-structure)
- [Architecture](#architecture)
- [Configuring the dashboard (JSON schema)](#configuring-the-dashboard-json-schema)
- [Deployment](#deployment)

## Features
- **Data-driven layout**: categories and widgets come from `src/data/dashboard.json`.
- **Add Widget drawer**: opened from the toolbar or a category's "+ Add Widget" tile.
  - Tick or untick widgets per category tab.
  - Search across all categories.
  - Create a new text widget (name + text).
  - Changes apply only on **Confirm**; **Cancel** or a backdrop click discards them.
- **Remove widgets**: the cross icon on a card hides the widget. It can be re-added from the drawer.
- **Global search**: the header search filters visible widgets by name and text. Categories with no matches are hidden.
- **Persistence**: state is saved to `localStorage` (key `cnapp-dashboard-v1`). Use the "⋮" menu → **Reset dashboard** to restore the defaults.
- **Responsive**: 1, 2 or 3 grid columns by breakpoint, and a full-width drawer on mobile.
- **Dependency-free charts**: donut and bar charts are plain SVG/CSS.

## Tech stack
| Area | Choice |
| --- | --- |
| UI | React 19 |
| Styling | Tailwind CSS 4 (`@tailwindcss/vite`) |
| State | Zustand 5 with `persist` middleware |
| Build tool | Vite 8 |
| Linting | ESLint 10 (+ react-hooks, react-refresh) |

## Getting started

**Prerequisites:** Node.js 20.19+ (or 22+) and npm.

```bash
npm install
npm run dev        # http://localhost:5173
```

## Available scripts
| Command | Description |
| --- | --- |
| `npm run dev` | Start the Vite dev server with hot reload |
| `npm run build` | Create a production build in `dist/` |
| `npm run preview` | Serve the production build locally |
| `npm run lint` | Run ESLint |

## Project structure
```
.
├── index.html
├── vite.config.js
├── public/                      # Static assets (favicon, icons)
└── src/
    ├── main.jsx                 # Entry point: mounts <App />
    ├── App.jsx                  # Root: layout, search state, drawer state
    ├── index.css                # Tailwind import and theme tokens
    ├── components/
    │   ├── Header.jsx           # Header (breadcrumb, search) and Toolbar (title, actions)
    │   ├── Category.jsx         # Section: grid of widget cards + "Add Widget" tile
    │   ├── WidgetCard.jsx       # Single card; picks a renderer by widget type
    │   ├── Charts.jsx           # Donut, SegmentBar, EmptyGraph (SVG/CSS)
    │   └── AddWidgetDrawer.jsx  # Slide-over for selecting/creating widgets
    ├── store/
    │   └── useDashboardStore.js # Zustand store (persisted)
    └── data/
        └── dashboard.json       # Seed data: title, categories, widgets
```

## Architecture
- **State**: `useDashboardStore` holds `title` and `categories`, and exposes three actions:
  - `removeWidget(categoryId, widgetId)` sets `visible: false`.
  - `applyChanges(visibleIds, created)` appends new widgets and sets each widget's visibility from the drawer selection.
  - `reset()` restores the seed data.
- **UI-only state** (search text, drawer open/closed, dropdowns) stays in components with `useState`.
- **Widgets are never deleted**, only hidden. This is what lets the drawer list and re-add them.
- **Persistence**: Zustand's `persist` middleware writes to `localStorage`. If you change the shape of the stored state, bump the key suffix (`-v1` → `-v2`) so stale data isn't loaded.

## Configuring the dashboard (JSON schema)
Edit `src/data/dashboard.json`:

```jsonc
{
  "title": "CNAPP Dashboard",
  "categories": [
    {
      "id": "cspm",                    // unique id
      "tab": "CSPM",                   // label in the drawer tabs
      "name": "CSPM Executive Dashboard", // section heading
      "widgets": [
        {
          "id": "cloud-accounts",      // unique id
          "name": "Cloud Accounts",    // card title
          "type": "donut",             // "donut" | "bar" | "empty" | "text"
          "text": "Searchable text / caption",
          "visible": true,             // shown on the dashboard initially
          "data": {                    // donut and bar only
            "total": 2,
            "totalLabel": "Total",     // bar only
            "segments": [
              { "label": "Connected", "value": 2, "color": "#4f6df5" }
            ]
          }
        }
      ]
    }
  ]
}
```

Widget types:
- `donut`: ring chart with the total in the centre and a legend.
- `bar`: stacked horizontal bar with the total above it and a legend.
- `empty`: placeholder graph with `text` as the caption.
- `text` (or any widget missing `data`): plain text body.

> The `jsonc` block above uses comments for explanation only. The real file must be plain JSON.

## Deployment
The app is a static site with no backend. Build it and host the `dist/` folder anywhere.

**Vercel:** import the repo and use the Vite preset (build `npm run build`, output `dist`). If you deploy from a monorepo or subfolder, set the **Root Directory** to the folder containing `package.json`.

**Other hosts:** Netlify, GitHub Pages and similar work the same way. For GitHub Pages, set `base: '/<repo-name>/'` in `vite.config.js`.
