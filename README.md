# App Graph Builder

A small responsive React UI for building and inspecting an application graph.

## Setup

```bash
npm install
npm run dev
```

## Scripts

```bash
npm run build
npm run preview
npm run lint
npm run typecheck
```

## Key Decisions

- ReactFlow (`@xyflow/react`) owns graph interaction state for node dragging, selection, deletion, zoom, pan, and fit view.
- TanStack Query fetches mock app and graph data with simulated latency and cached results.
- Zustand stores only non-server UI state: selected app, selected node, mobile panel state, and inspector tab.
- The right panel becomes an off-canvas drawer on small screens while the same panel content is reused.
- shadcn-style UI primitives are implemented locally so the app stays small and easy to review.

## Known Limitations

- Mock API data is in-memory and resets on refresh.
- Inspector edits update the active ReactFlow graph state, not a backend.
- The simulated API error toggle is global and intended only to demonstrate query error states.
"# frontendTask" 
"# frontendTask" 
