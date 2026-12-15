# CNAPP Dashboard (React + Tailwind + Zustand)

Dynamic dashboard built from a JSON config (`src/data/dashboard.json`): categories, each with multiple widgets.

## Run locally
```bash
npm install
npm run dev      # http://localhost:5173
npm run build    # production build
```

## Features
- Dashboard generated from JSON (categories -> widgets)
- "+ Add Widget" (per category or toolbar) opens a drawer: tick/untick widgets, create a new widget (name + text), search across all widgets, Confirm/Cancel
- Cross icon on each widget removes it from its category
- Header search filters widgets on the dashboard
- Zustand store, persisted to localStorage; menu -> "Reset dashboard"
- Responsive: 1 / 2 / 3 columns, full-width drawer on mobile
