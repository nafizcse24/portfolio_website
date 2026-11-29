# Nafiz Iqbal — Personal Developer Portfolio

Personal developer portfolio for **Nafiz Iqbal** (CSE Student | Developer, GSTU), built with React, TypeScript, Vite, Tailwind CSS v4, Framer Motion, and Lucide React.

## Tech Stack

- **Framework:** React 19 + TypeScript
- **Build Tool:** Vite 8
- **Styling:** Tailwind CSS v4 (`@tailwindcss/vite`)
- **Animation:** Framer Motion
- **Icons:** Lucide React
- **Linting:** Oxlint
- **Deployment Target:** Vercel (via Git & GitHub)

## Design Direction

- **Style:** Clean, minimal, dark interface with restrained gradients, rounded cards, thin blue borders, and subtle glow accents
- **Theme Palette:** Dark Navy & Electric Blue
  - Background: `#050B16` | Secondary: `#081426`
  - Card: `#0D1B30` | Elevated Card: `#10223A`
  - Primary Blue: `#20A4FF` | Electric Blue: `#1677FF` | Cyan: `#42D5FF`
  - Text Primary: `#F5F7FC` | Secondary: `#A8B6CC` | Muted: `#71839D`

## Folder Structure

```text
Portfolio/
├── context.md
├── index.html
├── package.json
├── README.md
├── tsconfig.app.json
├── tsconfig.json
├── tsconfig.node.json
├── vite.config.ts
├── public/
│   └── favicon.svg
└── src/
    ├── App.tsx
    ├── main.tsx
    ├── assets/
    │   ├── icons/
    │   └── images/
    ├── components/
    ├── data/
    ├── hooks/
    ├── layouts/
    ├── sections/
    ├── styles/
    │   └── index.css
    └── types/
```

## Development Commands

```bash
npm install      # Install dependencies
npm run dev      # Start local Vite dev server
npm run build    # Run TypeScript project build (tsc -b) and Vite production bundle
npm run typecheck# Run TypeScript type check
npm run lint     # Run Oxlint checks
npm run preview  # Preview production build locally
```

## Phase Status

- **Phase 0 — Project Initialization:** Completed (environment audit, Vite + React + TS + Tailwind v4 setup, Framer Motion & Lucide React installation, folder architecture, Git initialization, and verification).
- **Phase 1+:** Pending user approval and phase assignment.
