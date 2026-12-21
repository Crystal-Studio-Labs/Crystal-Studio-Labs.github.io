# Crystal Studio Labs

[![Deploy to GitHub Pages](https://github.com/Crystal-Studio-Labs/Crystal-Studio-Labs.github.io/actions/workflows/deploy.yml/badge.svg)](https://github.com/Crystal-Studio-Labs/Crystal-Studio-Labs.github.io/actions/workflows/deploy.yml)
[![React 19](https://img.shields.io/badge/React-19-61DAFB?logo=react&logoColor=black)](https://react.dev)
[![TypeScript](https://img.shields.io/badge/TypeScript-5.x-3178C6?logo=typescript&logoColor=white)](https://www.typescriptlang.org)
[![Vite](https://img.shields.io/badge/Vite-6-646CFF?logo=vite&logoColor=white)](https://vite.dev)

The official web platform for **Crystal Studio Labs** ([crystal-studio-labs.github.io](https://crystal-studio-labs.github.io)) — built with a **Black & White Apple Liquid Glass** aesthetic (`#030407` obsidian canvas, frosted `backdrop-filter: blur(34px)` glass cards, specular rim highlights, and `#60a5fa` / `#a855f7` accents).

---

## Architecture & Pages

- **`/` (`HomePage.tsx`)**: Hero, animated `StudioCarousel`, 4-step delivery & invoicing workflow, and studio pillars.
- **`/projects` (`ProjectsPage.tsx`)**: Hybrid Private Repositories + Open-Source Releases, featuring **InkMD**, **GitCraft**, and **UniRoll**.
- **`/experiments` (`ExperimentsPage.tsx`)**: Queued experiment slots across AI/ML, Cybersecurity, Web & DevOps, Cloud, and Linux Utilities.
- **`/about` (`AboutPage.tsx`)**: Founder profile for **Shuvransu Sekhar Sahoo** ([GitHub](https://github.com/SahooShuvranshu) • [LinkedIn](https://www.linkedin.com/in/shuvransu-sekhar-sahoo/) • [Portfolio](https://sahooshuvranshu.is-a.dev)).
- **`/connect` (`ConnectPage.tsx`)**: Interactive Consulting & Invoice scope/timeline selector generating a pre-filled `mailto:connect.crystalstudio@gmail.com` brief.
- **Studio Command Palette**: `⌘K` / `Ctrl+K` quick navigation + 5-click Crystal Core unlock on the navbar logo.

---

## Quick Start

```bash
git clone https://github.com/Crystal-Studio-Labs/Crystal-Studio-Labs.github.io.git
cd Crystal-Studio-Labs.github.io
npm install
npm run dev
```

### Build & Preview

```bash
npm run build
npm run preview
```

---

## Deployment

Pushes to `main` automatically trigger `.github/workflows/deploy.yml`, which builds the Vite bundle and deploys to GitHub Pages via `actions/deploy-pages`.

---

## License

MIT — © Crystal Studio Labs
