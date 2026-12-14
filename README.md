# QubeGrid — Storefront Theme Customizer

Interactive theme customization studio for ecommerce storefronts built with Next.js App Router, React, TypeScript, and Tailwind CSS.

## Features

- **Split-pane theme studio**: Left customization sidebar with five tabs (`General`, `Header`, `Hero Section`, `Featured Products`, `Footer`) and a live storefront preview on the right.
- **Instant CSS variable theming**: Primary color, secondary color, and typography update the storefront dynamically via CSS custom properties (`--store-primary`, `--store-secondary`, `--store-primary-fg`, `--store-secondary-fg`, `--store-font`) with automatic contrast calculation.
- **Desktop and Mobile preview modes**: Smooth animated viewport switching between a desktop browser frame and a mobile device frame (including a collapsible mobile navigation drawer).
- **Undo / Redo history**: Reducer-backed history stack with toolbar buttons and keyboard shortcuts (`Ctrl/Cmd + Z`, `Ctrl/Cmd + Shift + Z`).
- **Drag-and-drop section ordering**: Reorder storefront sections directly from the sidebar via native HTML5 drag-and-drop or up/down controls.
- **Local image upload preview**: Paste an image URL or pick a local image file (`FileReader`) for instant logo and hero background previews without a backend upload API.
- **Schema-driven form renderer**: Reusable `DynamicFormRenderer` renders section controls from typed `FieldConfig` definitions.
- **Local persistence & discard confirmation**: Saves theme snapshots to `localStorage`, tracks unsaved changes, and prompts with a confirmation dialog before discarding edits or resetting to defaults.

## Getting Started

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

### Scripts

- `npm run dev` — Start the local development server
- `npm run build` — Create a production build
- `npm run start` — Serve the production build
- `npm run lint` — Run ESLint checks
- `npx tsc --noEmit` — Run strict TypeScript type-checking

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
    └── preview/            # PreviewCanvas and storefront sections (Header, Hero, FeaturedProducts, Footer)
```

### State Management

Theme state is managed locally using React's `useReducer` inside `useThemeHistory.ts` and shared across the editor and preview via `ThemeContext`:

- **History stack (`past`, `present`, `future`)**: Every field update or section reorder pushes a snapshot onto `past` (capped at 50 entries) and clears `future`, enabling predictable `UNDO` and `REDO` transitions without external state libraries.
- **Save & discard tracking**: `savedSnapshot` stores the last persisted configuration (hydrated from `localStorage` on mount). Comparing `present` against `savedSnapshot` drives the unsaved indicator, save button state, and the discard confirmation flow.
- **Dynamic styling**: `PreviewCanvas` computes CSS custom properties from `theme.general` via `buildStorefrontCssVars` and attaches them to the preview root, so color and font updates propagate immediately to all storefront sections without re-mounting.
