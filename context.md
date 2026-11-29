# Nafiz Portfolio — Context & Continuity Log

Single source of truth for project architecture, design identity, decisions, verification results, and phase progression.

## Current Project Status

- **Project:** Nafiz Personal Developer Portfolio
- **Owner:** Nafiz Iqbal (`CSE Student | Developer`, GSTU)
- **Current Phase:** Phase 6 — Animation & Responsive Optimization (**Completed**, awaiting user approval)
- **Next Phase:** Phase 7 — Deployment & Final Content Population (pending explicit user assignment)
- **Repository State:** Local Git initialized on branch `main`; no commits created yet (`git init -b main`); remote not yet configured.

## Project Purpose & Content Rules

Personal developer portfolio showcasing Nafiz Iqbal's profile, skills, placeholder projects, placeholder achievements, and contact links.
- Hero title: `"Hi, I'm Nafiz."`
- Hero subtitle: `"I build things for the web and beyond."`
- Hero description: `"Turning ideas into real solutions — with code, creativity and a curious mind."`
- About heading: `"A Passionate Developer & Lifelong Learner."`
- Projects and achievements must remain placeholders until real information is supplied by the owner (no invented project names, descriptions, URLs, screenshots, awards, rankings, certificates, or contact details).

## Core Technology Stack

- **UI Library:** React `^19.3.1` (`react-dom ^19.3.1`)
- **Language:** TypeScript `~7.0.2` (strict mode enabled)
- **Build Tool:** Vite `^8.4.0` (`@vitejs/plugin-react ^6.3.0`)
- **Styling:** Tailwind CSS v4 (`tailwindcss ^4.3.5`, `@tailwindcss/vite ^4.3.5`)
- **Animation:** Framer Motion `^14.14.0`
- **Icons:** Lucide React `^1.83.0`
- **Linter:** Oxlint `^1.94.0`
- **Target Hosting:** Vercel via Git & GitHub

## Design Direction

- **Style:** Clean, minimal, dark interface with spacious layout, restrained gradients, thin blue borders, subtle blue glow, rounded cards, and accessible reduced-motion support.
- **Theme Tokens (`src/styles/tokens.css` via Tailwind `@theme`):**
  - `--color-bg-primary`: `#050b16`
  - `--color-bg-secondary`: `#081426`
  - `--color-bg-card`: `#0d1b30`
  - `--color-bg-elevated`: `#10223a`
  - `--color-accent-primary`: `#20a4ff`
  - `--color-accent-electric`: `#1677ff`
  - `--color-accent-cyan`: `#42d5ff`
  - `--color-text-primary`: `#f5f7fc`
  - `--color-text-secondary`: `#a8b6cc`
  - `--color-text-muted`: `#71839d`

## Folder Structure

```text
Portfolio/
├── .gitignore
├── .oxlintrc.json
├── README.md
├── context.md
├── index.html
├── package-lock.json
├── package.json
├── public/
│   └── favicon.svg
├── tsconfig.app.json
├── tsconfig.json
├── tsconfig.node.json
├── vite.config.ts
└── src/
    ├── App.tsx
    ├── main.tsx
    ├── assets/
    │   ├── icons/
    │   └── images/
    │       └── hero-portrait-placeholder.svg
    ├── components/
    │   ├── Container.tsx
    │   ├── GlassCard.tsx
    │   ├── IconButton.tsx
    │   ├── InteractiveControl.tsx
    │   ├── PrimaryButton.tsx
    │   ├── SecondaryButton.tsx
    │   ├── SectionHeading.tsx
    │   ├── SectionWrapper.tsx
    │   ├── SkillIcon.tsx
    │   ├── SocialIcon.tsx
    │   ├── buttonConfig.ts
    │   ├── cn.ts
    │   └── index.ts
    ├── data/
    │   ├── achievements.ts
    │   ├── hero.ts
    │   ├── profile.ts
    │   ├── projects.ts
    │   ├── site.ts
    │   ├── skills.ts
    │   └── socials.ts
    ├── hooks/
    │   ├── useActiveSection.ts
    │   └── useScrolled.ts
    ├── layouts/
    │   ├── Footer.tsx
    │   ├── MainLayout.tsx
    │   └── Navbar.tsx
    ├── sections/
    │   ├── AboutSection.tsx
    │   ├── AchievementsSection.tsx
    │   ├── ContactSection.tsx
    │   ├── HeroSection.tsx
    │   ├── ProjectsSection.tsx
    │   └── SkillsSection.tsx
    ├── styles/
    │   ├── index.css
    │   ├── motion.ts
    │   └── tokens.css
    └── types/
        └── portfolio.ts
```

## Development Commands

- `npm install` — Install project dependencies
- `npm run dev` — Start Vite development server
- `npm run build` — Run TypeScript project build (`tsc -b`) and Vite production build
- `npm run typecheck` — Run `tsc -b` type checking
- `npm run lint` — Run Oxlint checks
- `npm run preview` — Preview built `dist/` bundle locally

---

## Development Log

### 2026-11-29 — Phase 0: Project Initialization

#### Completed Tasks
1. **Environment Audit:** Verified `macOS 27.2.1` (`Build 26B131`), `arm64` architecture, `Node.js v24.21.0`, `npm 11.19.0`, `git 2.55.0`, and working directory `/Users/mdnafiziqbal/mac_stroage/Portfolio` (initially empty).
2. **Project Setup:** Scaffolded Vite `react-ts` project (`create-vite v9.4.0`), installed `tailwindcss`, `@tailwindcss/vite`, `framer-motion`, and `lucide-react`, and initialized an independent Git repository inside `/Users/mdnafiziqbal/mac_stroage/Portfolio` on branch `main`.
3. **Folder Structure:** Created `src/assets/images`, `src/assets/icons`, `src/components`, `src/sections`, `src/data`, `src/hooks`, `src/styles`, `src/layouts`, and `src/types` (tracked via `.gitkeep` placeholders where currently empty), and removed unused Vite template assets (`src/App.css`, `src/index.css`, `src/assets/hero.png`, `src/assets/react.svg`, `src/assets/vite.svg`, `public/icons.svg`).
4. **Configuration:**
   - Configured `@tailwindcss/vite` and `@/*` -> `./src/*` path alias in `vite.config.ts`.
   - Enabled `"strict": true` and `"paths": { "@/*": ["./src/*"] }` in `tsconfig.app.json`.
   - Configured `src/styles/index.css` with Tailwind CSS v4 `@import "tailwindcss";`, `@theme` design tokens, `color-scheme: dark`, and opt-in smooth scrolling under `@media (prefers-reduced-motion: no-preference)`.
   - Wrapped `src/App.tsx` placeholder in Framer Motion `<MotionConfig reducedMotion="user">` without building portfolio UI.
   - Updated `index.html` metadata (`color-scheme`, `theme-color`, title) and expanded `.gitignore` for `.env*`, `.vercel`, `coverage`, and `*.tsbuildinfo`.
5. **Documentation:** Authored `README.md` and `context.md`.
6. **Verification:** Ran full install, typecheck, lint, build, and dev-server HTTP check; stopped dev server cleanly afterward.

#### New & Modified Files
- Created: `context.md`, `package.json`, `package-lock.json`, `tsconfig.json`, `tsconfig.app.json`, `tsconfig.node.json`, `vite.config.ts`, `index.html`, `.gitignore`, `.oxlintrc.json`, `README.md`, `public/favicon.svg`, `src/main.tsx`, `src/App.tsx`, `src/styles/index.css`, and `.gitkeep` markers in `src/assets/images`, `src/assets/icons`, `src/components`, `src/sections`, `src/data`, `src/hooks`, `src/layouts`, and `src/types`.
- Removed starter boilerplate: `src/App.css`, `src/index.css`, `src/assets/hero.png`, `src/assets/react.svg`, `src/assets/vite.svg`, `public/icons.svg`.

#### Dependencies Changed
- Added `dependencies`: `@tailwindcss/vite@^4.3.5`, `framer-motion@^14.14.0`, `lucide-react@^1.83.0`, `react@^19.3.1`, `react-dom@^19.3.1`, `tailwindcss@^4.3.5`.
- Added `devDependencies`: `@types/node@^26.6.6`, `@types/react@^19.3.0`, `@types/react-dom@^19.3.0`, `@vitejs/plugin-react@^6.3.0`, `oxlint@^1.94.0`, `typescript@~7.0.2`, `vite@^8.4.0`.

#### Design & Technical Decisions
- **Independent Git Repository:** Parent directory `/Users/mdnafiziqbal` already contained a `.git` directory; initialized a dedicated `.git` repository inside `/Users/mdnafiziqbal/mac_stroage/Portfolio` (`git init -b main`) so portfolio version control remains isolated.
- **Centralized Styles Entry:** Placed global Tailwind v4 CSS entry at `src/styles/index.css` instead of `src/index.css` to match the Phase 0 architecture cleanly.
- **CSS & Reduced Motion Discipline:** Used Tailwind CSS v4 `@layer base` without global `*` resets or global `animation-duration` overrides; combined `prefers-reduced-motion: no-preference` in CSS with Framer Motion `<MotionConfig reducedMotion="user">`.
- **Oxlint Retained:** Kept Vite's default `oxlint` setup from `create-vite` rather than adding extra ESLint packages unnecessarily.

#### Commands & Test Results
- `sw_vers && uname -m && node -v && npm -v && git --version` -> `macOS 27.2.1`, `arm64`, `v24.21.0`, `11.19.0`, `git 2.55.0` (Exit 0)
- `npm install` -> Audited 57 packages, 0 vulnerabilities; npm printed an informational warning that optional `fsevents@2.3.3` has install scripts not covered by `allowScripts` (Exit 0)
- `npm run typecheck` (`tsc -b`) -> Passed with 0 errors (Exit 0)
- `npm run lint` (`oxlint`) -> `Found 0 warnings and 0 errors. Finished in 11ms on 3 files with 116 rules` (Exit 0)
- `npm run build` (`tsc -b && vite build`) -> Succeeded in `110ms`; 444 modules transformed; output `dist/index.html` (`0.58 kB`), `dist/assets/index-BWfbbi_k.css` (`7.06 kB`), `dist/assets/index-DUz5vRbv.js` (`220.35 kB`) (Exit 0)
- `node -e "import('lucide-react').then(m => console.log('lucide-react OK:', typeof m.ArrowRight))"` -> `lucide-react OK: object` (Exit 0)
- `npm run dev -- --port 5173 --strictPort` + `curl -sI http://localhost:5173/` -> `VITE v8.4.0 ready in 127 ms`, `HTTP/1.1 200 OK`; terminated cleanly and verified port `5173` free (`lsof -i :5173`) (Exit 0)

#### Known Bugs & Limitations
- No portfolio UI, typography font imports, layout shell, or data files exist yet (intentionally deferred per Phase 0 constraint).
- `npm install` displays a non-blocking `fsevents@2.3.3` `allowScripts` npm 11 notice on macOS.
- No initial Git commit or remote repository (`origin`) has been created yet.
- Open clarification before UI phases: confirm whether Achievements cards should remain generic placeholders (per Global Instructions Section D) or use the sample entries seen in the reference mockup, and whether the top-right theme toggle should be omitted (dark-only per Section B) or functional.

#### Pending Tasks
- Await user approval of Phase 0 and explicit assignment of Phase 1.
- Create initial Git commit when appropriate.
- Build typography/design system, centralized data files, reusable components, and portfolio sections in subsequent phases as assigned.

---

### 2026-11-29 — Phase 1: Design System & Foundation

#### Completed Tasks
1. **Design Tokens (`src/styles/tokens.css`):** Centralized Tailwind v4 `@theme` and `:root` design tokens for background/card/accent/text palette, semantic border colors (`--border-subtle`, `--border-default`, `--border-hover`, `--border-strong`), glass surface colors, restrained shadows and ambient glows, border radii (`--radius-sm` through `--radius-pill`), spacing/container metrics (`--container-narrow`, `--container-max`, `--container-wide`, `--space-gutter`, `--space-section-*`), fluid typography scale, transition timing/easing, and breakpoints (`sm: 40rem`, `md: 48rem`, `lg: 64rem`, `xl: 80rem`, `2xl: 96rem`).
2. **Typography (`index.html`, `src/styles/tokens.css`, `src/styles/index.css`):** Loaded `Inter` (`400`–`800`) via Google Fonts (`display=swap`) with system UI fallbacks and defined responsive fluid scale classes (`.type-display`, `.type-h1`, `.type-h2`, `.type-h3`, `.type-body`, `.type-small`, `.type-nav`, `.type-button`) using `rem` + `clamp()` (`max <= 2.5 * min` for WCAG 1.4.4 zoom compliance), unitless `line-height`, `text-wrap: balance` on headings, and `text-wrap: pretty` on body copy.
3. **Global Styles (`src/styles/index.css`):** Configured dark `color-scheme`, subtle top radial background glow, `overflow-x: clip`, text legibility rendering, selection styling, opt-in smooth scroll under `prefers-reduced-motion: no-preference`, `:focus-visible` cyan outlines with `forced-colors: active` fallback, `.visually-hidden` skip-link utility, `.surface-glass` / `.surface-glass-interactive`, `.ambient-glow`, and shared button state classes (`.btn-base`, `.btn-primary`, `.btn-secondary`, `.btn-icon-outline`, `.btn-icon-subtle`).
4. **Reusable Components (`src/components/`):**
   - `Container`: Responsive centered width wrapper (`narrow` `56rem`, `default` `75rem`, `wide` `82.5rem`) with responsive inline gutter.
   - `SectionWrapper`: Semantic `<section>` with spacing (`none` | `sm` | `default` | `lg`), surface tint, horizontal overflow clipping (`overflow-x-clip`), optional restrained ambient glow, and embedded `Container`.
   - `SectionHeading`: Semantic heading (`h1` | `h2` | `h3`) with signature eyebrow accent rule or icon, optional `eyebrowAccent` highlight, optional action slot, and balanced max-width description. Renders the eyebrow inside the `<HeadingTag>` automatically when `title` is omitted to avoid fake headings.
   - `PrimaryButton`, `SecondaryButton`, `IconButton`: Accessible polymorphic controls built over shared `InteractiveControl` (`<button>` or `<a href>`), preserving keyboard focusability on `aria-disabled` links, automatically adding `rel="noopener noreferrer"` for `target="_blank"`, enforcing `min-block-size` target sizes (`>= 36px` / `44px` default) without fixed heights, and requiring `aria-label` on `IconButton`.
   - `GlassCard`: Semantic card (`article` default | `div` | `li` | `section`) with `default` | `elevated` | `subtle` variants, restrained `backdrop-blur`, thin blue borders, and optional non-layout-shifting hover elevation.
5. **Verification Canvas (`src/App.tsx`):** Replaced Phase 0 placeholder with a temporary foundation verification page exercising the typography scale, color tokens, and all reusable components without implementing any portfolio sections.

#### New & Modified Files
- Created: `src/styles/tokens.css`, `src/components/cn.ts`, `src/components/buttonConfig.ts`, `src/components/InteractiveControl.tsx`, `src/components/Container.tsx`, `src/components/SectionWrapper.tsx`, `src/components/SectionHeading.tsx`, `src/components/GlassCard.tsx`, `src/components/PrimaryButton.tsx`, `src/components/SecondaryButton.tsx`, `src/components/IconButton.tsx`, `src/components/index.ts`.
- Modified: `index.html`, `src/styles/index.css`, `src/App.tsx`.
- Removed: `src/components/.gitkeep`.

#### Dependencies Changed
- None (0 packages added or removed; `Inter` loaded via `<link>` in `index.html`).

#### Design & Technical Decisions
- **WCAG AA Primary CTA Contrast:** `#F5F7FC` on raw `#1677FF` measures `3.83:1`, below WCAG AA `4.5:1` for normal text. Defined CTA gradient stops `--color-accent-cta-start: #146be6` (`4.58:1` with `#F5F7FC`) and `--color-accent-cta-end: #0f5ce0` (`5.40:1` with `#F5F7FC`) while keeping `#20A4FF`/`#42D5FF` for borders, glow, and text accents.
- **Note on Muted Text Contrast:** `#71839D` passes WCAG AA on `#050B16` (`5.10:1`) and is `4.47:1` on `#0D1B30`, so `#A8B6CC` (`text-secondary`) should be preferred for body/captions inside cards while `#71839D` is reserved for large/non-card/accent-adjacent metadata on primary dark backgrounds.
- **Polymorphic Control Type Safety:** Used `DistributiveOmit` in `InteractiveControl.tsx` so `IconButton` preserves strict `<button>` vs `<a>` discriminated union props.
- **Fast Refresh Lint Compliance:** Separated non-component `BUTTON_SIZE_CLASSES` into `src/components/buttonConfig.ts` and `cn` into `src/components/cn.ts` to keep `react/only-export-components` clean.

#### Commands & Test Results
- `npm run typecheck` (`tsc -b`) -> Passed with `0` errors (Exit 0).
- `npm run lint` (`oxlint`) -> `Found 0 warnings and 0 errors. Finished in 21ms on 14 files with 116 rules` (Exit 0).
- `npm run build` (`tsc -b && vite build`) -> Succeeded in `236ms`; 2609 modules transformed; output `dist/index.html` (`0.86 kB`), `dist/assets/index-BMAjj_pL.css` (`24.31 kB`), `dist/assets/index-DpzP8hH-.js` (`232.39 kB`) (Exit 0).
- Compiled CSS verification (`dist/assets/index-BMAjj_pL.css`) -> Verified all palette tokens, fluid `--text-*` variables, `.type-*` classes, `.surface-glass`, `.btn-*` classes, `.visually-hidden`, `@supports (in oklab)`, `prefers-reduced-motion`, `forced-colors`, and `overflow-x:clip` are present (`Missing tokens/classes: NONE`).
- `npm run dev -- --port 5173 --strictPort` -> Started (`VITE v8.4.0 ready in 120 ms`) and terminated cleanly (`PORT_5173_FREE`).
- Live Chrome DevTools browser inspection -> Blocked because Chrome remote debugging (`DevToolsActivePort`) is not active on the host; visual rendering, computed font loading, and interactive click state in Chrome remain to be verified once remote debugging is enabled.

#### Known Bugs & Limitations
- Live browser rendering and multi-viewport visual/scrollWidth inspection could not be executed via Chrome DevTools MCP because Google Chrome remote debugging is currently disabled on the host (`ENOENT DevToolsActivePort`).
- `src/App.tsx` currently holds the Phase 1 Design System verification view rather than the portfolio layout/sections (deferred to upcoming phases).
- Unresolved content clarification from Phase 0 remains open: confirm whether Achievements cards stay strict placeholders per Section D and whether the navbar theme toggle should be omitted or functional.

#### Pending Tasks
- Await user approval of Phase 1 and explicit assignment of the next phase.
- Implement centralized data files (`src/data/`), shared TypeScript models (`src/types/`), page layout (`src/layouts/`), and portfolio sections (`src/sections/`) in subsequent phases.
- Verify live rendered views in Chrome across Mobile, Tablet, Laptop, and Desktop viewports when Chrome remote debugging is enabled.

---

### 2026-11-29 — Phase 2: Navigation & Hero Section

#### Completed Tasks
1. **Centralized Configuration & Types (`src/types/portfolio.ts`, `src/data/site.ts`, `src/data/hero.ts`):**
   - Added typed models (`SectionId`, `NavItem`, `SocialLink`, `HeroContent`).
   - Centralized brand (`"Nafiz."`), six navigation items (`Home`, `About`, `Projects`, `Skills`, `Achievements`, `Contact`), and social links (`GitHub`, `LinkedIn`) with `href: null` placeholders so no URLs are invented.
   - Centralized all approved Hero copy, CTA targets (`#projects`, `#contact`), scroll hint (`#about`), and portrait placeholder reference.
2. **Scroll & Active Section Hooks (`src/hooks/useScrolled.ts`, `src/hooks/useActiveSection.ts`):**
   - `useScrolled(16)` detects scroll offset for sticky navbar blur/border elevation.
   - `useActiveSection` tracks section visibility via `IntersectionObserver` plus top/bottom scroll boundary fallbacks.
3. **Navbar & Layout Shell (`src/layouts/Navbar.tsx`, `src/layouts/MainLayout.tsx`, `src/components/SocialIcon.tsx`):**
   - Built sticky `<header>` with `"Nafiz."` brand mark on left, glass pill navigation in center (`md:flex`), and GitHub/LinkedIn `IconButton`s on right (disabled with descriptive labels until URLs are supplied in `src/data/site.ts`).
   - Added `aria-current="location"` active indicator with Framer Motion `layoutId` underline bar (`>= 3:1` contrast, not color-only).
   - Implemented accessible mobile menu (`< md`) with `aria-expanded`/`aria-controls`, close on section selection, close on `Escape` (restoring focus to toggle), close on outside pointer click, and auto-close on resize above `48rem`.
   - Added `scroll-padding-top: 5.5rem` in `src/styles/index.css` so sticky header does not cover anchored section headings.
4. **Hero Section & Portrait Placeholder (`src/sections/HeroSection.tsx`, `src/assets/images/hero-portrait-placeholder.svg`):**
   - Built responsive two-column desktop grid (`lg:grid-cols-12`, stacking cleanly on tablet/mobile).
   - Left column: `"CSE Student • Developer"` badge, `"Hi, I'm Nafiz."` display heading (`Nafiz.` styled with cyan-to-electric-blue gradient text), `"I build things for the web and beyond."` subtitle, description, `"Explore My Work"` -> `#projects`, and `"Let's Connect"` -> `#contact`.
   - Right column: replaceable local SVG portrait placeholder (`src/assets/images/hero-portrait-placeholder.svg`) inside an `aspect-[4/5]` frame with circular electric-blue glow, decorative orbital SVG rings, dark edge/bottom vignette, and `onError` React fallback (`Portrait Placeholder`).
   - Bottom center: subtle animated scroll indicator pill linking smoothly to `#about`.
5. **App Anchor Wiring (`src/App.tsx`):** Connected `MainLayout`, `Navbar`, `HeroSection`, and lightweight section anchor placeholders (`about`, `projects`, `skills`, `achievements`, `contact`) so all 6 navigation links, CTAs, and scroll-spy states function cleanly before Phase 3/4 sections are built.

#### New & Modified Files
- Created: `src/types/portfolio.ts`, `src/data/site.ts`, `src/data/hero.ts`, `src/assets/images/hero-portrait-placeholder.svg`, `src/hooks/useScrolled.ts`, `src/hooks/useActiveSection.ts`, `src/components/SocialIcon.tsx`, `src/layouts/Navbar.tsx`, `src/layouts/MainLayout.tsx`, `src/sections/HeroSection.tsx`.
- Modified: `src/styles/index.css`, `src/App.tsx`.
- Removed: `.gitkeep` placeholders in `src/assets/images`, `src/data`, `src/hooks`, `src/layouts`, `src/sections`, `src/types`.

#### Dependencies Changed
- None (removed dependency on deprecated Lucide brand icons by adding `SocialIcon.tsx`; `Menu`, `X`, `ArrowRight`, `Mail`, `User` from `lucide-react@^1.83.0`).

#### Design & Technical Decisions
- **Custom Social Brand SVGs (`src/components/SocialIcon.tsx`):** Verified `lucide-react@1.83.0` does not export `Github` or `Linkedin`; implemented clean `aria-hidden="true"` inline SVGs instead.
- **No Fake Social URLs or Theme Toggle:** Social icons remain disabled in `Navbar` until the owner adds real URLs in `src/data/site.ts`. Omitted the optional theme toggle to stay strictly aligned with the Dark Navy + Electric Blue identity rather than shipping a non-functional or off-brand switch.
- **Easy Portrait Replacement:** Swapping the portrait requires only updating the image import in `src/data/hero.ts` without modifying `HeroSection.tsx` layout or vignette styling.

#### Commands & Test Results
- `npm run typecheck` (`tsc -b`) -> Passed with `0` errors (Exit 0).
- `npm run lint` (`oxlint`) -> `Found 0 warnings and 0 errors. Finished in 22ms on 23 files with 116 rules` (Exit 0).
- `npm run build` (`tsc -b && vite build`) -> Succeeded in `300ms`; `2618` modules transformed; output `dist/index.html` (`0.86 kB`), `dist/assets/index-DMCK02_q.css` (`38.65 kB`), `dist/assets/index-BCn4cj9h.js` (`389.46 kB`) (Exit 0).
- Bundle content verification (`dist/assets/index-BCn4cj9h.js`) -> Confirmed all 6 section hrefs, Hero copy, `aria-current`, inlined SVG portrait data URI, `Portrait Placeholder` fallback text, and absence of `github.com`/`linkedin.com` URLs (`Missing bundle strings: NONE`).
- `npm run dev -- --port 5173 --strictPort` + `curl -sI http://localhost:5173/` -> Served `HTTP/1.1 200 OK`; terminated cleanly (`PORT_5173_FREE`).

#### Known Bugs & Limitations
- Automated live browser interaction/layout testing via Chrome DevTools MCP was not re-run (Chrome remote debugging remains off on host unless enabled via `chrome://inspect/#remote-debugging`); interactive scroll-spy, mobile drawer transitions, and responsive breakpoints should be visually inspected in browser (`npm run dev`).
- `about`, `projects`, `skills`, `achievements`, and `contact` currently render minimal anchor placeholders in `src/App.tsx` until Phases 3–4 are assigned.
- Social profile buttons (`GitHub`, `LinkedIn`) are intentionally disabled placeholders until owner supplies URLs in `src/data/site.ts`.

#### Pending Tasks
- Await user approval of Phase 2 and explicit assignment of the next phase (About, Skills, Projects, Achievements, Contact, Footer).
- Obtain owner's real social URLs and portrait photo when ready to replace placeholders.

---

### 2026-11-29 — Phase 3: About & Skills

#### Completed Tasks
1. **Profile & Skills Types and Centralized Data (`src/types/portfolio.ts`, `src/data/profile.ts`, `src/data/skills.ts`):**
   - Added `InfoCardIconId`, `ProfileInfoCard`, `ProfileContent`, `SkillIconId`, `SkillItem`, and `SkillsSectionContent` TypeScript interfaces.
   - Created `src/data/profile.ts` with `"About Me"` eyebrow, `"A Passionate Developer & Lifelong Learner."` heading, owner bio, `"Know More About Me"` CTA (`#skills`), and the 4 compact personal info cards (`CSE Student — GSTU`, `Developer — C++ | Web`, `Bangladesh`, `Tech Enthusiast`).
   - Created `src/data/skills.ts` with `"My Skills"` heading and the 9 initial skills (`C++`, `Java`, `JavaScript`, `React`, `Node.js`, `MongoDB`, `Python`, `Linux`, `Git & GitHub`), data-driven with zero fake proficiency percentages.
2. **About Section (`src/sections/AboutSection.tsx`):**
   - Built responsive two-column layout (`lg:grid-cols-12`) pairing the intro copy + `"Know More About Me"` `SecondaryButton` on the left with a 2x2 grid of compact interactive `GlassCard`s (`role="list"`) on the right.
   - Mapped info card icons cleanly using Lucide React (`GraduationCap`, `Code2`, `MapPin`, `Heart`).
3. **Skills Section & Tech Icons (`src/components/SkillIcon.tsx`, `src/sections/SkillsSection.tsx`):**
   - Created `SkillIcon.tsx` with crisp inline `24x24` `aria-hidden="true"` vector icons for all 9 initial technologies plus a Lucide `Code2` fallback (`'code'`) so newly added skills never show broken icons.
   - Built `SkillsSection.tsx` generating interactive `GlassCard` items from `SKILLS_CONTENT.items` in a responsive grid (`grid-cols-1 min-[400px]:grid-cols-2 md:grid-cols-3`) with restrained blue borders, subtle gradient fill, and hover glow.
4. **App Integration (`src/App.tsx`):**
   - Replaced the `about` and `skills` anchor placeholders with `<AboutSection onNavigate={setActiveSection} />` and `<SkillsSection />` in `Hero -> About -> Skills -> Projects -> Achievements -> Contact` order while leaving `Navbar`, `HeroSection`, and `MainLayout` untouched.

#### New & Modified Files
- Created: `src/data/profile.ts`, `src/data/skills.ts`, `src/components/SkillIcon.tsx`, `src/sections/AboutSection.tsx`, `src/sections/SkillsSection.tsx`.
- Modified: `src/types/portfolio.ts`, `src/App.tsx`.

#### Dependencies Changed
- None (used existing `lucide-react@^1.83.0`, `framer-motion@^14.14.0`, and inline SVG vectors).

#### Design & Technical Decisions
- **Local Vector Skill Icons (`src/components/SkillIcon.tsx`):** Used self-contained `24x24` SVGs with a Lucide `Code2` fallback instead of external CDN icon URLs so icons render reliably offline with consistent sizing and zero broken-image risk.
- **Data-Driven Grid (`src/data/skills.ts`):** Rendered all skill cards dynamically from `SKILLS_CONTENT.items`; adding, editing, or removing skills only requires editing the array in `src/data/skills.ts`.
- **CTA Target for About Button:** Linked `"Know More About Me"` smoothly to `#skills` rather than inventing unverified personal details in an expanded bio.

#### Commands & Test Results
- `npm run typecheck` (`tsc -b`) -> Passed with `0` errors (Exit 0).
- `npm run lint` (`oxlint`) -> `Found 0 warnings and 0 errors. Finished in 22ms on 28 files with 116 rules` (Exit 0).
- `npm run build` (`tsc -b && vite build`) -> Succeeded in `325ms`; `2623` modules transformed; output `dist/index.html` (`0.86 kB`), `dist/assets/index-BJ9BHWUo.css` (`41.30 kB`), `dist/assets/index-BDnvQjzJ.js` (`398.92 kB`) (Exit 0).
- Bundle & CSS check (`dist/assets/`) -> Confirmed all About copy, 4 info cards, `"Know More About Me"`, and all 9 skill names are present (`Missing JS strings: NONE`), verified responsive grid rules compiled, and confirmed zero malformed gradient tokens.
- `npm run dev -- --port 5173 --strictPort` + `curl -sI http://localhost:5173/` -> Served `HTTP/1.1 200 OK`; terminated cleanly (`PORT_5173_FREE`).

#### Known Bugs & Limitations
- Automated live Chrome DevTools visual/viewport testing remains blocked while Chrome remote debugging is disabled on the host; visual spacing and responsive breakpoints can be reviewed directly via `npm run dev`.
- `projects`, `achievements`, and `contact` remain anchor placeholders in `src/App.tsx` until subsequent phases.

#### Pending Tasks
- Await user approval of Phase 3 and explicit assignment of the next phase (Projects, Achievements, Contact, Footer).

---

### 2026-11-29 — Phase 4: Projects & Achievements

#### Completed Tasks
1. **Types & Centralized Data (`src/types/portfolio.ts`, `src/data/projects.ts`, `src/data/achievements.ts`):**
   - Added `ProjectStatus`, `ProjectItem`, `ProjectsSectionContent`, `AchievementIconId`, `AchievementStatus`, `AchievementItem`, and `AchievementsSectionContent`.
   - Created `src/data/projects.ts` with `"My Projects"`, `"View All Projects"` (`viewAllHref: null` placeholder), and 4 placeholder project entries (`status: 'placeholder'`).
   - Created `src/data/achievements.ts` with `"Achievements"` and 4 placeholder entries (`Achievement Placeholder` x3 and `More Achievements — Coming Soon`).
   - Zero fabricated project names, descriptions, URLs, technologies, awards, rankings, certificates, or dates.
2. **Projects Section (`src/sections/ProjectsSection.tsx`):**
   - Built `"My Projects"` section with `"View All Projects"` action placeholder in the header (`<a>` when `viewAllHref` is populated; non-navigating `aria-disabled="true"` label while `null`).
   - Rendered 4 equal-height dark navy `GlassCard` placeholders (`grid-cols-1 sm:grid-cols-2 lg:grid-cols-4`) displaying a framed Lucide `Image` icon, `"Project Screenshot"`, and `"Coming Soon"`.
   - Implemented full rendering support for future non-placeholder projects (`thumbnail` with `onError` fallback, `title`, `description`, `technologies` pills, `liveUrl`, and `githubUrl`).
3. **Achievements Section (`src/sections/AchievementsSection.tsx`):**
   - Built `"Achievements"` section (`Trophy` icon header) with 4 responsive cards (`grid-cols-1 sm:grid-cols-2 lg:grid-cols-4`) rendering `Trophy`/`Award`/`Sparkles` icons and placeholder labels.
   - Implemented full rendering support for future verified achievements (optional `certificateImage` with `onError` fallback, `title`, optional `description`, and optional `date` with `Calendar` icon).
4. **App Integration (`src/App.tsx`):**
   - Replaced the `projects` and `achievements` anchor placeholders with `<ProjectsSection />` and `<AchievementsSection />`, keeping `HeroSection`, `AboutSection`, `SkillsSection`, and the remaining `contact` placeholder intact.

#### Placeholder Replacement Instructions
- **Replacing a Project (`src/data/projects.ts`):**
  1. Change `status` from `'placeholder'` to `'completed'` (or `'in-progress'`).
  2. Provide `title`, `description`, and any optional fields (`thumbnail`, `thumbnailAlt`, `technologies`, `liveUrl`, `githubUrl`).
  3. Set `viewAllHref` to a GitHub repositories or projects archive URL when ready.
- **Replacing an Achievement (`src/data/achievements.ts`):**
  1. Change `status` from `'placeholder'` to `'published'`.
  2. Set `title`, `description`, `icon` (`'trophy' | 'award' | 'sparkles'`), and optional `date`, `certificateImage`, `certificateAlt`.

#### New & Modified Files
- Created: `src/data/projects.ts`, `src/data/achievements.ts`, `src/sections/ProjectsSection.tsx`, `src/sections/AchievementsSection.tsx`.
- Modified: `src/types/portfolio.ts`, `src/App.tsx`.

#### Dependencies Changed
- None (used existing `lucide-react@^1.83.0` and `framer-motion@^14.14.0`).

#### Design & Technical Decisions
- **Intentional Placeholder Presentation:** Styled project and achievement placeholders with framed icons, gradient surfaces, and `"Coming Soon"` labels so they read as deliberate upcoming slots rather than missing/broken images.
- **Zero-Refactor Data Replacement:** Separating `'placeholder'` vs `'completed'`/`'published'` states inside `ProjectCard` and `AchievementCard` lets the owner drop in real content strictly in `src/data/` without touching layout components.

#### Commands & Test Results
- `npm run typecheck` (`tsc -b`) -> Passed with `0` errors (Exit 0).
- `npm run lint` (`oxlint`) -> `Found 0 warnings and 0 errors. Finished in 25ms on 32 files with 116 rules` (Exit 0).
- `npm run build` (`tsc -b && vite build`) -> Succeeded in `300ms`; `2627` modules transformed; output `dist/index.html` (`0.86 kB`), `dist/assets/index-CQty30eT.css` (`44.83 kB`), `dist/assets/index-BITldkEx.js` (`408.62 kB`) (Exit 0).
- Bundle & CSS check (`dist/assets/`) -> Confirmed all 4 project placeholder IDs, 4 achievement entries, `"View All Projects"`, `"Project Screenshot"`, `"Coming Soon"`, `"Achievement Placeholder"`, `"More Achievements — Coming Soon"`, responsive 4-col CSS grid rule, and absence of fabricated award strings (`ICPC`, `3.297`, `VC's Award`).
- `./node_modules/.bin/vite --port 5173 --strictPort` + `curl -sI http://localhost:5173/` -> Served `HTTP/1.1 200 OK`; terminated cleanly (`PORT_5173_FREE`).

#### Known Bugs & Limitations
- Live Chrome DevTools visual/viewport testing remains unavailable until Chrome remote debugging is enabled on the host.
- `contact` and `Footer` remain to be implemented in Phase 5.

#### Pending Tasks
- Await user approval of Phase 4 and explicit assignment of Phase 5 (Contact & Footer).

---

### 2026-11-29 — Phase 5: Contact & Footer

#### Completed Tasks
1. **Centralized Social & Contact Configuration (`src/data/socials.ts`, `src/types/portfolio.ts`, `src/data/site.ts`):**
   - Added `SocialId`, `ContactConfig`, `ContactSectionContent`, and `FooterContent` TypeScript interfaces and updated `SocialLink` with `isExternal`.
   - Created `src/data/socials.ts` holding `CONTACT_CONFIG` (`email`, `emailSubject`, `github`, `linkedin`, `otherSocials`), `CONTACT_CONTENT`, `normalizeExternalHref`, `buildMailtoHref`, `getMailtoHref`, `getNavbarSocialLinks`, and `getContactSocialLinks`.
   - Left `email`, `github`, `linkedin` as empty strings (`''`) and `otherSocials` as `[]` so zero contact info or URLs are invented; missing/empty values resolve to `null` and automatically disable corresponding actions.
   - Consolidated `Navbar` social links onto `src/data/socials.ts` (removing duplicate `SOCIAL_LINKS` from `src/data/site.ts`) and added `FOOTER_CONTENT` to `src/data/site.ts`.
2. **Shared Social Icon Group (`src/components/SocialIcon.tsx`):**
   - Extended `SocialIcon` to support `'email'` (Lucide `Mail`) and `'website'` (Lucide `Globe`) alongside `'github'` and `'linkedin'` inline SVGs.
   - Added `SocialLinksGroup` component shared by both `Navbar` and `ContactSection` to eliminate duplicated link-rendering logic and enforce consistent external (`target="_blank"` + `rel="noopener noreferrer"`) vs mailto vs disabled button handling.
3. **Contact Section (`src/sections/ContactSection.tsx`):**
   - Built `"Let's Talk"` section with `"Have a project in mind or just want to say hi?"`, `"Feel free to reach out. I'd love to connect!"`, `"Contact Me"` `PrimaryButton` (driven by `getMailtoHref()`, disabled until `email` is configured), and `SocialLinksGroup` (`GitHub`, `LinkedIn`, `Email`, plus optional `otherSocials`). No fake contact form added.
4. **Footer & Layout Integration (`src/layouts/Footer.tsx`, `src/layouts/MainLayout.tsx`, `src/App.tsx`):**
   - Built responsive `<footer>` with subtle blue gradient hairline, soft atmospheric bottom glow, `"© 2026 Nafiz Iqbal. All rights reserved."` on the left, and `"Code • Learn • Grow"` with blue accent dots on the right.
   - Integrated `<Footer />` into `MainLayout.tsx` (`flex-col min-h-dvh`) and wired `<ContactSection />` into `App.tsx`, completing all 8 website sections (`Navbar`, `Hero`, `About`, `Skills`, `Projects`, `Achievements`, `Contact`, `Footer`).

#### Configuration Fields (`src/data/socials.ts`)
- `CONTACT_CONFIG.email`: Owner email string (`''` disables `"Contact Me"` and Email icon; valid email enables `mailto:<email>?subject=...`).
- `CONTACT_CONFIG.emailSubject`: Default mailto subject (`'Portfolio Inquiry'`).
- `CONTACT_CONFIG.github`: GitHub profile URL (`https://...`).
- `CONTACT_CONFIG.linkedin`: LinkedIn profile URL (`https://...`).
- `CONTACT_CONFIG.otherSocials`: Array of additional `{ id: 'website', label, href }` entries rendered in Contact.

#### New & Modified Files
- Created: `src/data/socials.ts`, `src/sections/ContactSection.tsx`, `src/layouts/Footer.tsx`.
- Modified: `src/types/portfolio.ts`, `src/data/site.ts`, `src/components/SocialIcon.tsx`, `src/layouts/Navbar.tsx`, `src/layouts/MainLayout.tsx`, `src/App.tsx`.

#### Dependencies Changed
- None (used existing `lucide-react@^1.83.0` and `framer-motion@^14.14.0`).

#### Design & Technical Decisions
- **Single Source of Truth for Socials:** Moved social link state out of `src/data/site.ts` into `src/data/socials.ts` and shared `SocialLinksGroup` between `Navbar` and `ContactSection` so configuring a URL once updates the whole site.
- **Safe Link Sanitization:** `normalizeExternalHref` restricts external URLs to `http://` or `https://` (blocking `javascript:` or malformed values), and `buildMailtoHref` requires a non-empty email containing `@`.

#### Commands & Test Results
- `npm run typecheck` (`tsc -b`) -> Passed with `0` errors (Exit 0).
- `npm run lint` (`oxlint`) -> `Found 0 warnings and 0 errors. Finished in 26ms on 35 files with 116 rules` (Exit 0).
- `npm run build` (`tsc -b && vite build`) -> Succeeded in `286ms`; `2630` modules transformed; output `dist/index.html` (`0.86 kB`), `dist/assets/index-DRTE1WR5.css` (`46.94 kB`), `dist/assets/index-gcLCVSqr.js` (`412.42 kB`) (Exit 0).
- Bundle content & zero-fabrication check (`dist/assets/index-gcLCVSqr.js`) -> Confirmed Contact and Footer copy present (`Missing bundle strings: NONE`) and zero invented URLs/emails (`Zero invented URLs/emails: true`).
- Helper logic verification (`node` assertions) -> Passed 6/6 cases for empty, unsafe protocol, valid `https://`, invalid email, and valid `mailto:` with encoded subject.
- `./node_modules/.bin/vite --port 5173 --strictPort` + `curl -sI http://localhost:5173/` -> Served `HTTP/1.1 200 OK`; terminated cleanly (`PORT_5173_FREE`).

#### Known Bugs & Limitations
- Contact `"Contact Me"` and `GitHub` / `LinkedIn` / `Email` buttons remain intentionally disabled placeholders until the owner supplies real values in `src/data/socials.ts`.
- Live Chrome DevTools multi-viewport browser testing remains unavailable until Chrome remote debugging is enabled on the host.

#### Pending Tasks
- Await user approval of Phase 5 and explicit assignment of any final polish, review, or content-population phase.
- Populate real owner content when provided (`src/data/socials.ts`, `src/data/projects.ts`, `src/data/achievements.ts`, and hero portrait).

---

### 2026-11-29 — Phase 6: Animation & Responsive Optimization

#### Completed Tasks
1. **Centralized Framer Motion Layer (`src/styles/motion.ts`):**
   - Extracted shared animation constants and variants (`EASE_STANDARD`, `SECTION_VIEWPORT`, `HERO_STAGGER_CONTAINER`, `HERO_STAGGER_ITEM`, `REVEAL_CONTAINER`, `REVEAL_ITEM`) using compositor-only `opacity` and `y` transforms.
   - Updated `HeroSection.tsx` with staggered text/CTA entrance (`badge` -> `h1` -> `subtitle` -> `description` -> CTA buttons) and a gentle `6s` vertical float on the portrait frame.
   - Updated `AboutSection.tsx`, `SkillsSection.tsx`, `ProjectsSection.tsx`, and `AchievementsSection.tsx` with staggered `motion.ul` + `motion.li` card reveals (`0.06s` stagger) while preserving valid `<ul> -> <li>` semantics (`GlassCard as="div"` or `as="article"` inside `motion.li`).
2. **Reduced Motion & Accessibility Audit (`HeroSection.tsx`, `Navbar.tsx`, `index.css`):**
   - Added `useReducedMotion()` guards in `HeroSection.tsx` so infinite portrait float and scroll-indicator dot animations stop completely when `prefers-reduced-motion: reduce` is enabled (complementing `<MotionConfig reducedMotion="user">`).
   - Added `forced-colors:bg-none forced-colors:text-[CanvasText]` on the `"Nafiz."` gradient heading span in `HeroSection.tsx` so Windows High Contrast / Forced Colors Mode keeps the name visible.
   - Raised mobile drawer `"Social Profiles"` label contrast in `Navbar.tsx` from `text-text-muted` to `text-text-secondary`.
3. **Responsive & Navigation Polish (`Navbar.tsx`, `HeroSection.tsx`, `useActiveSection.ts`):**
   - Tightened tablet (`768px` `md:`) pill padding (`md:px-2.5 lg:px-3.5`, `md:gap-0.5 lg:gap-1`) in `Navbar.tsx` so the 6-link pill maintains comfortable horizontal spacing at `768px` while expanding at `1024px+`.
   - Adjusted mobile portrait max-width (`max-w-[18.5rem] sm:max-w-[22.5rem] lg:max-w-[26rem]`) with `overflow-x-clip` containment on `SectionWrapper` and `html`/`body` to prevent horizontal overflow from `320px` through `1920px`.
   - Upgraded `useActiveSection.ts` to maintain a persistent `Map<SectionId, number>` of intersecting ratios and guard against redundant `setActiveId` updates during fast scrolling.
4. **Performance Check:**
   - Verified Hero portrait uses `decoding="async"` + `fetchPriority="high"`, below-the-fold project/achievement images use `loading="lazy"` + `decoding="async"`, `useScrolled` only updates state when crossing `16px`, and zero extra dependencies were added.

#### New & Modified Files
- Created: `src/styles/motion.ts`.
- Modified: `src/hooks/useActiveSection.ts`, `src/layouts/Navbar.tsx`, `src/sections/HeroSection.tsx`, `src/sections/AboutSection.tsx`, `src/sections/SkillsSection.tsx`, `src/sections/ProjectsSection.tsx`, `src/sections/AchievementsSection.tsx`, `src/sections/ContactSection.tsx`.

#### Dependencies Changed
- None.

#### Commands & Test Results
- `npm run typecheck` (`tsc -b`) -> Passed with `0` errors (Exit 0).
- `npm run lint` (`oxlint`) -> `Found 0 warnings and 0 errors. Finished in 26ms on 36 files with 116 rules` (Exit 0).
- `npm run build` (`tsc -b && vite build`) -> Succeeded in `290ms`; `2631` modules transformed; output `dist/index.html` (`0.86 kB`), `dist/assets/index-DQrGA-nJ.css` (`47.36 kB`), `dist/assets/index-Ce6Q9pAw.js` (`413.14 kB`) (Exit 0).
- Compiled CSS & bundle verification (`dist/assets/`) -> Confirmed `.px-2.5`, `.lg:px-3.5`, `forced-colors`, `prefers-reduced-motion`, `overflow-x:clip`, and zero invented URLs or award strings.
- `node ./node_modules/vite/bin/vite.js --port 5173 --strictPort` + `curl -sI http://localhost:5173/` -> Served `HTTP/1.1 200 OK`; terminated cleanly (`PORT_5173_FREE`).

#### Known Bugs & Limitations
- Automated headless/Chrome DevTools visual testing across the 9 viewport widths (`320px`–`1920px`) could not be run from CLI because no headless browser CLI (`playwright`/`chromium`) is installed and Chrome remote debugging (`DevToolsActivePort`) is inactive on the host.
- Content placeholders remain active until the owner supplies social URLs, email, projects, achievements, and portrait photo.

#### Pending Tasks
- Await user approval of Phase 6 and explicit assignment of the next phase (e.g., Git/GitHub/Vercel deployment or owner content population).
- Visually inspect the rendered site across target widths (`320px`–`1920px`) in Chrome via `npm run dev`.
