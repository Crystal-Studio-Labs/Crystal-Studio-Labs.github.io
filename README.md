<div align="center">

<img src="public/crystal-studio-labs-logo.png" alt="Crystal Studio Labs Logo" width="110" height="110"/>

# Crystal Studio Labs

### Official Web Platform & Open-Source Catalog

<p align="center">
  <b>AI/ML. Systems. Developer Tools.</b><br/>
  A hybrid engineering studio (1–5 employees) pairing private commissioned systems with open-source releases.<br/>
  <i>Built with Vite 6, React 19, TypeScript, and an obsidian dark-mode design system.</i>
</p>

<p align="center">
  <a href="https://github.com/Crystal-Studio-Labs/Crystal-Studio-Labs.github.io/actions/workflows/deploy.yml">
    <img src="https://img.shields.io/github/actions/workflow/status/Crystal-Studio-Labs/Crystal-Studio-Labs.github.io/deploy.yml?style=for-the-badge&label=DEPLOY&logo=githubactions&logoColor=white" alt="Deploy Status"/>
  </a>
  <img src="https://img.shields.io/badge/LICENSE-MIT-2ea44f?style=for-the-badge&logo=opensourceinitiative&logoColor=white" alt="License"/>
  <a href="https://crystal-studio-labs.github.io">
    <img src="https://img.shields.io/badge/STATUS-LIVE-success?style=for-the-badge&logo=githubpages&logoColor=white" alt="Live"/>
  </a>
</p>

<p align="center">
  <img src="https://img.shields.io/badge/REACT-19-61DAFB?style=for-the-badge&logo=react&logoColor=black" alt="React 19"/>
  <img src="https://img.shields.io/badge/TYPESCRIPT-5.x-3178C6?style=for-the-badge&logo=typescript&logoColor=white" alt="TypeScript"/>
  <img src="https://img.shields.io/badge/VITE-6-646CFF?style=for-the-badge&logo=vite&logoColor=white" alt="Vite 6"/>
  <img src="https://img.shields.io/badge/FRAMER_MOTION-0055FF?style=for-the-badge&logo=framer&logoColor=white" alt="Framer Motion"/>
</p>

<a href="https://crystal-studio-labs.github.io">
  <img src="https://img.shields.io/badge/LAUNCH_PLATFORM-CRYSTAL_STUDIO_LABS-050507?style=for-the-badge&logoColor=white" alt="Launch Crystal Studio Labs"/>
</a>

</div>

<div align="center">
  <img src="https://count.getloli.com/@CrystalStudioLabs?name=CrystalStudioLabs&theme=3d-num&padding=7&offset=0&align=top&scale=1&pixelated=1&darkmode=auto" alt="Crystal Studio Labs Visitor Counter" />
</div>

---

## Overview

**Crystal Studio Labs** ([crystal-studio-labs.github.io](https://crystal-studio-labs.github.io)) is the studio's official web platform and open-source catalog, engineered with a restrained **Apple-style dark obsidian** design system (`#050507` canvas, `#0c0c10` / `#141418` / `#1c1c22` surface ladder, subtle `blur(14px) saturate(150%)` frosted chrome restricted to sticky navigation and dialogs with `prefers-reduced-transparency` fallbacks, zero animated blur filters, and zero background canvas loops).

<div align="center">
  <img src="public/og-image.png" alt="Crystal Studio Labs Banner" style="border-radius: 12px; width: 100%; margin: 16px 0;"/>
</div>

---

## Architecture & Routing

| Layer | Implementation |
| :--- | :--- |
| **Routing** | `BrowserRouter` with clean absolute URLs (`/`, `/projects`, `/projects/:slug`, `/engineering`, `/lab`, `/about`, `/connect`, `/security`). Legacy `/#/connect` links redirect cleanly. |
| **GitHub Pages SPA Fallback** | `public/404.html` (`rafgraph/spa-github-pages`, `pathSegmentsToKeep = 0`) paired with the query-path decoder in `index.html`. |
| **Code Splitting & Motion** | Route-level `React.lazy` + `Suspense`, `LazyMotion` (`domAnimation`) with tree-shaken `m.*` primitives, `MotionConfig reducedMotion="user"`, and `viewport={{ once: true, amount: 'some' }}`. |
| **SEO / AEO / GEO Prerendering** | `scripts/prerender-routes.mjs` emits per-route `dist/**/index.html` with unique `<title>`, descriptions, canonical/OG/Twitter meta, `SoftwareApplication` JSON-LD on project pages, plus `sitemap.xml` and `llms.txt`. |
| **Quality Gate** | `npm run verify` runs `tsc --noEmit`, `tsc -b && vite build && node scripts/prerender-routes.mjs`, and `scripts/check-seo.mjs`. |

---

## Pages & Featured Catalog

| **Routes** | **Interactive Features** | **Featured Projects** |
| :--- | :--- | :--- |
| **`/` (`HomePage`)**: Hero, asymmetric flagship bento grid, `crystalsystem.js` strip, delivery workflow, and studio FAQ (`FAQPage` mirror). | **Command Palette (`⌘K` / `Ctrl+K`)**: Focus-trapped modal searching routes, all projects, and quick studio actions. | **[InkMD](https://github.com/Crystal-Studio-Labs/InkMD)** (`v1.0.5`, PolyForm Noncommercial 1.0.0) • **[UniRoll](https://github.com/Crystal-Studio-Labs/UniRoll)** (`v1.0.0`, MIT) |
| **`/projects` & `/projects/:slug`**: Live search, `aria-pressed` maturity/category filters, flagship bento + OSS ledger, and full detail views. | **Brief Builder (`/connect`)**: Scope + timeline selectors, optional notes, live preview, `mailto:`, and clipboard copy with `aria-live="polite"`. | **[Crystal Heimdall](https://crystal-heimdall.vercel.app)** (Live monitoring & status) • **[GitCraft](https://gitcraft-labs.vercel.app)** (`MIT`) |
| **`/engineering` · `/lab` · `/about` · `/security`**: Disciplines, active R&D prototypes, founder profile, policies, and licensing summary. | **Crystal Core**: 5-click easter egg on the navbar logo mark with cleanup-safe toast notification. | **[MenuForge](https://github.com/Crystal-Studio-Labs/MenuForge)** (`v1.2.0`) • **[Campus Relay](https://github.com/Crystal-Studio-Labs/Campus-Relay)** (`Lab R&D`) |

---

## Quick Start & Verification

```bash
git clone https://github.com/Crystal-Studio-Labs/Crystal-Studio-Labs.github.io.git
cd Crystal-Studio-Labs.github.io
npm install
npm run dev        # Start local dev server
npm run typecheck  # TypeScript check (tsc --noEmit)
npm run build      # Compile bundle + prerender routes, sitemap.xml & llms.txt
npm run check:seo  # Verify metadata, JSON-LD, privacy & copy rules
npm run verify     # Run typecheck, build, and check:seo together
npm run preview    # Preview production build
```

---

## Deployment

Pushes to `main` trigger `.github/workflows/deploy.yml`, which builds the Vite bundle, generates per-route HTML, `sitemap.xml`, and `llms.txt`, and deploys to GitHub Pages via `actions/deploy-pages`.

---

## License

MIT — © Crystal Studio Labs (individual projects may carry distinct licenses such as InkMD under **PolyForm Noncommercial 1.0.0**; verify each project detail page).
