# QubeGrid | Storefront Theme Customizer

Interactive theme customization interface for ecommerce storefronts built with Next.js App Router, React, TypeScript, and Tailwind CSS.

**Live Demo:** https://qubegrid-lilac.vercel.app

## Features

- **Split-pane theme studio**: Left vertical icon rail (`General`, `Header`, `Hero`, `Products`, `Footer`, `Layout`) paired with an inspector panel and a full-bleed live storefront preview.
- **Click-to-edit interactive canvas**: Hover or click any section directly in the preview to select its editor tab, reorder it up/down, or toggle visibility.
- **Instant CSS variable theming**: Primary color, secondary color, and Google Fonts update the storefront dynamically via CSS custom properties (`--store-primary`, `--store-secondary`, `--store-primary-fg`, `--store-secondary-fg`, `--store-font`) with automatic contrast calculation.
- **Desktop, Tablet, and Mobile preview modes**: Smooth animated transitions across full-width desktop, 768px tablet, and 390px mobile viewports (including a collapsible mobile navigation drawer).
- **Drag-and-drop section ordering**: Dedicated `Layout` panel to drag-and-drop storefront sections and toggle visibility.
- **Undo / Redo history**: Reducer-backed history stack with toolbar controls and keyboard shortcuts (`Ctrl/Cmd + Z`, `Ctrl/Cmd + Shift + Z`).
- **Local image upload preview**: Paste an image URL or pick a local image file (`FileReader`) for instant logo and hero background previews without an upload API.
- **Schema-driven form renderer**: Reusable `DynamicFormRenderer` renders section controls from typed `FieldConfig` definitions.
- **Local persistence & discard confirmation**: Saves snapshots to `localStorage`, tracks unsaved edits, and confirms before discarding changes or resetting defaults.

## Quick Setup (Clone & Run)

If you use an AI coding agent (Antigravity, Claude Code, Codex, Cursor, Windsurf, etc.), you can install the `clone-and-run` skill to clone, install dependencies, and start this repository automatically:

```bash
npx skills add sakibnjr/sakibnjr-ai-skills --skill clone-and-run
```

Then ask your agent:

> Clone and run `https://github.com/sakibnjr/QubeGrid.git`

Or run it manually:

```bash
git clone https://github.com/sakibnjr/QubeGrid.git
cd QubeGrid
npm install
npm run dev
```

## Architecture & State Management

### Folder Structure

```text
src/app/
├── layout.tsx              # Server layout loading Google Fonts via next/font
├── page.tsx                # Server entry point mounting the client studio
├── globals.css             # Studio design tokens & storefront scope styles
├── _types/                 # Shared TypeScript interfaces and field schema unions
├── _constants/             # Default theme config, mock product catalog, tab form schemas
├── _lib/                   # CSS variable builder, contrast helper, safe localStorage I/O
├── _hooks/                 # useThemeHistory reducer hook & ThemeContext provider
├── _ui/                    # Reusable primitives (Button, Input, Select, Switch, ConfirmDialog)
└── _components/
    ├── form/               # DynamicFormRenderer and field widgets (Color, Image, Nav, Social, Products)
    ├── studio/             # ThemeStudio shell, StudioToolbar, CustomizationSidebar, SectionOrderList
    └── preview/            # PreviewCanvas, EditableSection, and storefront sections
```

### State Management

Theme state is managed locally with React's `useReducer` inside `useThemeHistory.ts` and shared across the editor and preview through `ThemeContext`:

- **History stack (`past`, `present`, `future`)**: Every field update or section reorder pushes a snapshot onto `past` (capped at 50 entries) and clears `future`, enabling predictable `UNDO` and `REDO` transitions without external state libraries.
- **Save & discard tracking**: `savedSnapshot` holds the last persisted configuration (hydrated from `localStorage` on mount). Comparing `present` against `savedSnapshot` drives the unsaved indicator, save state, and discard confirmation dialog.
- **Dynamic styling**: `PreviewCanvas` computes CSS custom properties from `theme.general` via `buildStorefrontCssVars` and attaches them to the preview root so color and font changes apply immediately across all storefront sections.
