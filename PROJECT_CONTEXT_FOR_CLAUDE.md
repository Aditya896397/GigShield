# Gig Shield — project context for AI assistants

Use this document as system or project context when prompting Claude (or other models) about this codebase. It describes the **tech stack**, **folder layout**, **how the app is structured**, and **notable conventions**.

---

## 1. What this project is

- **Product:** **Gig Shield** — a marketing-style web app for **parametric income insurance** aimed at India **Q-commerce / gig delivery** workers (Blinkit, Zepto, Swiggy Instamart, etc.).
- **UI:** Bold editorial landing (dark hero, red accent `#E8180A`), **Login** / **Register** flows (UI only, no real auth backend in-repo), and a rich **Dashboard** mockup.
- **Origin:** Scaffolded for **Google AI Studio** (see `metadata.json`, `.env.example`, README link to AI Studio). The HTML `<title>` still says *“My Google AI Studio App”*.
- **Architecture:** **Single-page application (SPA)** — only a **static frontend** in this repo. There is **no Express server file**, **no API routes**, and **no database** in `src/`.

---

## 2. Repository layout (important)

On disk, the runnable app often lives in a **nested folder**:

```text
Downloads/gigsheild/          ← outer folder (may be Cursor workspace root)
└── gigsheild/                ← actual Node/Vite project (run npm here)
    ├── package.json
    ├── vite.config.ts
    ├── src/
    ├── index.html
    └── ...
```

Always run **`npm install` / `npm run dev`** from the **inner** `gigsheild` directory that contains `package.json`.

---

## 3. Tech stack (exact packages)

| Layer | Technology | Notes |
|--------|------------|--------|
| **Runtime** | **Node.js** | For dev tooling and `npm` scripts. |
| **Language** | **TypeScript** (~5.8) | `tsconfig.json`: `moduleResolution: "bundler"`, `jsx: "react-jsx"`, `paths`: `@/*` → project root. |
| **Module format** | **ES modules** | `"type": "module"` in `package.json`. |
| **UI library** | **React 19** | `react`, `react-dom`. Entry: `src/main.tsx` → `createRoot` + `StrictMode`. |
| **Bundler / dev server** | **Vite 6** | `vite`, `@vitejs/plugin-react`. |
| **CSS framework** | **Tailwind CSS v4** | Via **`@tailwindcss/vite`** plugin (not a classic `tailwind.config.js` workflow). |
| **PostCSS** | **autoprefixer** | Configured **inline in `vite.config.ts`** (`css.postcss.plugins`) so parent-folder `postcss.config.js` on the machine is **not** picked up. |
| **Class utilities** | **clsx** + **tailwind-merge** | `src/lib/utils.ts` exports `cn(...)` for merged Tailwind classes. |
| **Animation** | **Motion** v12 (`motion`) | Import from **`"motion/react"`** (not `framer-motion`). Used across landing, cards, loading screen. |
| **Icons** | **lucide-react** | Dashboard and shared UI. |
| **WebGL / shaders** | **ogl** | `src/components/LineWaves.tsx` — full-screen line animation behind hero (custom GLSL). |
| **Canvas particles** | Custom **2D canvas** | `src/components/ui/particles.tsx` (no Three.js). |

### Dependencies declared but **not used** in `src/` (as of this doc)

These appear to be **template / future-use** leftovers; **no imports** under `src/` were found:

- **`@google/genai`** — Gemini client (not wired in UI yet).
- **`express`**, **`dotenv`** — not used by the Vite app code in `src/`.

`vite.config.ts` still **defines** `process.env.GEMINI_API_KEY` from env for potential future use.

---

## 4. NPM scripts

| Script | Command |
|--------|---------|
| **dev** | `vite --port=3000 --host=0.0.0.0` — dev server on **port 3000**, LAN accessible. |
| **build** | `vite build` → output **`dist/`**. |
| **preview** | `vite preview` — serve production build. |
| **lint** | `tsc --noEmit` — typecheck only (no ESLint in package.json). |
| **clean** | `rm -rf dist` — Unix-style; on Windows may need manual `dist` delete. |

---

## 5. Build & tooling configuration

### `vite.config.ts`

- Plugins: **`react()`**, **`tailwindcss()`** (`@tailwindcss/vite`).
- **`css.postcss.plugins`**: `[autoprefixer()]` — avoids loading a stray **parent-directory** PostCSS config (e.g. under `Downloads/`) that expects `tailwindcss` as a PostCSS plugin.
- **`define`:** `process.env.GEMINI_API_KEY` ← `loadEnv` **`GEMINI_API_KEY`** from env files.
- **Alias:** `@` → project root (same as `tsconfig` paths).
- **Server:** `hmr` disabled when env **`DISABLE_HMR === 'true'`** (AI Studio / agent editing).

### `tsconfig.json`

- **`@/*`** maps to `./*` (project root).
- **`allowImportingTsExtensions: true`** — imports like `./App.tsx` are valid.

### `index.html`

- Single root: `<div id="root">`.
- Inline **`body`** style: dark background fallback `#080808`.
- Script entry: `/src/main.tsx`.

### Styling pipeline

- **`src/index.css`:** `@import "tailwindcss"`, **`@theme`** for fonts and marquee-related CSS variables, **`@layer base`** for `body` (`@apply` utilities).
- **Google Fonts** loaded via `@import` in `index.css` (Barlow, Barlow Condensed, Instrument Serif).

---

## 6. Application structure (routing & state)

**No React Router.** Navigation is **local React state** in `App.tsx`:

- State: `page: "home" | "login" | "register" | "dashboard"`.
- **Home:** Full landing (hero, marquee strip, about, how-it-works, testimonials, footer).
- **Login / Register:** Separate full-screen components (`Login.tsx`, `Register.tsx`).
- **Dashboard:** Large single file `Dashboard.tsx` (sidebar, mock stats, particles, dock, etc.).

**Loading experience:** `LoadingScreen.tsx` — full-screen overlay (`position: fixed`, high z-index), word animation + progress; calls `onComplete` after animation (with timeout fallback). App previously gated content opacity; now relies on overlay only (see git history if needed).

---

## 7. Source file map (`src/`)

| Path | Role |
|------|------|
| **`main.tsx`** | React mount, imports global `index.css`. |
| **`App.tsx`** | Page switcher, landing page composition, imports `LineWaves`, `GradientCard`, `LoadingScreen`. |
| **`Login.tsx`** | Phone + OTP UI (motion). |
| **`Register.tsx`** | Registration UI. |
| **`Dashboard.tsx`** | Post-login dashboard UI: `lucide-react` icons, `Particles`, `SpotlightCard`, `InteractiveHoverButton`, `Dock`, mock data. |
| **`components/LoadingScreen.tsx`** | Initial loading overlay. |
| **`components/LineWaves.tsx`** + **`LineWaves.css`** | WebGL (`ogl`) animated lines; used behind hero. |
| **`components/SpotlightCard.tsx`** + **`.css`** | Card with spotlight hover. |
| **`components/InteractiveHoverButton.tsx`** + **`.css`** | Button interaction. |
| **`components/Dock.tsx`** + **`Dock.css`** | macOS-style dock for dashboard. |
| **`components/ui/gradient-card.tsx`** | “How it works” step cards. |
| **`components/ui/marquee.tsx`** | Reusable marquee (uses `cn()`); may be unused on main landing (landing uses custom marquee CSS in `App.tsx`). |
| **`components/ui/bento-grid.tsx`** | Bento layout helper (check usage if refactoring). |
| **`components/ui/particles.tsx`** | 2D canvas particles (“use client” directive present — harmless in Vite). |
| **`lib/utils.ts`** | `cn()` helper. |

---

## 8. Design tokens (quick reference)

- **Primary red:** `#E8180A`
- **Page dark bg:** `#080808` (body / hero)
- **Typography:** Barlow / Barlow Condensed (UI), Instrument Serif (loading screen emphasis)
- **Patterns:** Mix of **Tailwind `className`** and **large inline `style={{}}` blocks** on the landing page.

---

## 9. Environment variables (`.env.example`)

- **`GEMINI_API_KEY`** — intended for Gemini API; injected in AI Studio; exposed to client as `process.env.GEMINI_API_KEY` via Vite `define` (treat as **public** if used in client bundles).
- **`APP_URL`** — documented for hosted deployment / callbacks; not necessarily read in Vite config in this snapshot.

**Git:** `.gitignore` ignores `.env*` except `.env.example`.

---

## 10. Assets

- **`public/`** — static files served at `/` (if present: favicons, etc.).
- Many images are **remote URLs** (e.g. Unsplash) in `App.tsx` / cards.

---

## 11. Things to watch when changing code

1. **Tailwind v4** — uses **`@tailwindcss/vite`** and `@import "tailwindcss"` in CSS; do not assume Tailwind v3 `tailwind.config.js` unless you add one.
2. **Motion** — package name is **`motion`**; import **`from "motion/react"`**.
3. **PostCSS** — prefer keeping PostCSS **in `vite.config.ts`** so Windows users with a global `Downloads/postcss.config.js` do not break the build.
4. **Embedded browsers** — avoid relying on **opacity: 0** on the only visible layer during loading; keep overlays explicit (`fixed` + z-index).
5. **WebGL** — `LineWaves` may fail on restricted environments; no error boundary in `main.tsx` by default.

---

## 12. Product copy / domain (for prompts)

- Parametric insurance, **automatic payouts**, **UPI**, zones (e.g. Koramangala), weather/AQI/bandh triggers — **marketing copy** on the site, not a live insurance backend.

---

## 13. Implemented UI features (where to find them)

Run the app from **`gigsheild/gigsheild`** (`npm run dev`). Scroll the landing page or use the **top nav**:

| Area | What to look for |
|------|-------------------|
| **Nav** | **Triggers** → scrolls to **#parametric-triggers**; **How it Works?** → **#how-it-works**; **About Us** → full About page; **Contact Us** → footer. |
| **Task 1 — Parametric triggers** | Section **“What Triggers Your Payout”** (after *How it Works*, before testimonials). |
| **Task 2 — About** | `src/AboutUs.tsx`, opened via **About Us** in the header. |
| **Task 3 — Footer** | Dark **#site-footer** at bottom of the home page. |
| **Tasks 4–7 — Images / Login / Register / Dashboard** | Updated `App.tsx` images, `Login.tsx` (demo OTP), `Register.tsx` (5-step wizard), `Dashboard.tsx` (Standard plan copy, payout table). |

**Visibility note:** Motion sections use **`initial={{ opacity: 1 }}`** so content stays visible even if scroll/viewport observers behave oddly in embedded browsers.

---

## 14. One-line summary for prompts

> **Gig Shield** is a **Vite 6 + React 19 + TypeScript** SPA using **Tailwind v4** (`@tailwindcss/vite`), **Motion** for animation, **ogl** WebGL hero lines, **lucide-react** icons, and **client-side `useState` “routing”** between a bold landing page, login/register screens, and a dashboard mockup; originally packaged for **Google AI Studio** with optional **Gemini** env wiring.

---

*Generated to align with the repository layout under `gigsheild/gigsheild`. Update this file when you add a router, backend, or Gemini integration.*
