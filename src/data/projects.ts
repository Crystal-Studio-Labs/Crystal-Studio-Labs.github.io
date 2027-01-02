export type Maturity = 'Released' | 'Active Dev' | 'Lab R&D';

export type ProjectCategory =
  | 'Web & Apps'
  | 'Developer Tools'
  | 'AI / ML'
  | 'Monitoring'
  | 'Linux & Systems'
  | 'Full-Stack & Ops'
  | 'Security';

export type ProjectTier = 'flagship' | 'catalog';

export interface Project {
  slug: string;
  title: string;
  tagline: string;
  tier: ProjectTier;
  bentoSpan?: 4 | 6 | 8;
  maturity: Maturity;
  category: ProjectCategory;
  summary: string;
  overview: string;
  highlights: string[];
  architecture: string[];
  stack: string[];
  platforms: string[];
  license: string;
  version?: string;
  stars?: number;
  liveUrl?: string;
  docsUrl?: string;
  githubUrl?: string;
  storeUrl?: string;
  storeLabel?: string;
  installCmd?: string;
  externalNote?: string;
  websiteOnly?: boolean;
  companionNote?: string;
}

export const FLAGSHIP_PROJECTS: Project[] = [
  {
    slug: 'inkmd',
    title: 'InkMD',
    tagline: 'Local-first Markdown IDE across web, desktop, and mobile.',
    tier: 'flagship',
    bentoSpan: 8,
    maturity: 'Released',
    category: 'Developer Tools',
    summary:
      'Write, preview, and organize technical Markdown with CodeMirror 6, KaTeX math, Mermaid diagrams, and optional Google Drive sync — shipped for Web PWA, Linux, Windows, and Android.',
    overview:
      'InkMD combines a responsive React 19 web editor with native Flutter packaging so notes stay local-first without locking documents into a proprietary database. It supports math typesetting, live diagram rendering, and scoped Google Drive sync via the drive.file permission.',
    highlights: [
      'CodeMirror 6 editing experience with instant split preview',
      'Built-in KaTeX mathematical typesetting and Mermaid diagram rendering',
      'Optional scoped Google Drive sync (drive.file) with local-first storage',
      'Packaged across Web PWA, Linux (.run / .AppImage / .deb / .tar.gz), Windows, and Android',
    ],
    architecture: [
      'React 19 + TypeScript 5.8 + Vite 6 + Tailwind v4 frontend editor',
      'Flutter 3 + Dart shell for cross-platform desktop and mobile distribution',
      'Dedicated privacy, terms, and DMCA policy pages served alongside the app',
    ],
    stack: ['React 19', 'TypeScript', 'CodeMirror 6', 'Flutter 3', 'KaTeX', 'Mermaid'],
    platforms: ['Web PWA', 'Linux', 'Windows', 'Android'],
    license: 'PolyForm Noncommercial 1.0.0',
    version: '1.0.5',
    stars: 1,
    liveUrl: 'https://ink-md.vercel.app/',
    githubUrl: 'https://github.com/Crystal-Studio-Labs/InkMD',
    storeUrl: 'https://crystalstudiolabs.itch.io/inkmd',
    storeLabel: 'itch.io',
  },
  {
    slug: 'uniroll',
    title: 'UniRoll',
    tagline: 'Zero-build offline PWA for fast roll-call attendance and PDF exports.',
    tier: 'flagship',
    bentoSpan: 4,
    maturity: 'Released',
    category: 'Web & Apps',
    summary:
      'A lightweight, installable attendance utility built in vanilla JavaScript with offline caching, adaptive themes, and instant jsPDF/image report generation.',
    overview:
      'UniRoll removes build-step bloat to stay fast on entry-level phones and poor campus networks. Roll-call sessions persist locally in the browser, work offline via a service worker, and export cleanly to PDF or PNG summaries.',
    highlights: [
      'Zero-build vanilla JavaScript architecture (UMD) with 30/30 Node tests passing',
      'Offline-ready PWA service worker caching with White, Black, and Auto themes',
      'One-tap PDF and image attendance reports via html2canvas and jsPDF',
    ],
    architecture: [
      'Modular UMD vanilla JS state and rendering engine with zero bundler requirement',
      'Offline PWA cache layer (uniroll-pwa-v6) plus local browser persistence',
      'Automated Node test runner verifying attendance calculations and export flows',
    ],
    stack: ['Vanilla JS', 'HTML5', 'CSS3', 'PWA', 'jsPDF', 'html2canvas'],
    platforms: ['Web PWA'],
    license: 'MIT',
    version: '1.0.0',
    stars: 1,
    liveUrl: 'https://uniroll.vercel.app/',
    githubUrl: 'https://github.com/Crystal-Studio-Labs/UniRoll',
  },
  {
    slug: 'crystal-heimdall',
    title: 'Crystal Heimdall',
    tagline: 'Production uptime monitoring with signed probes and live telemetry.',
    tier: 'flagship',
    bentoSpan: 6,
    maturity: 'Active Dev',
    category: 'Monitoring',
    summary:
      'Real-time service health monitoring featuring SSE streaming telemetry, HMAC-SHA256 bidirectional probes, W3C Web Push notifications, and TOTP 2FA.',
    overview:
      'Crystal Heimdall serves as the studio live status and uptime monitoring platform. Built for low memory overhead and verified against smoke and penetration test checklists, it streams live health state changes straight to the browser without heavy polling.',
    highlights: [
      'Bidirectional health checks authenticated with HMAC-SHA256 signatures',
      'Real-time Server-Sent Events (SSE) telemetry dashboard',
      'RFC 8292 W3C Web Push alerting and TOTP two-factor authentication',
      'Code-split React frontend (~259 KB initial load) verified with smoke and pentest suites',
    ],
    architecture: [
      'TypeScript 5.7 + React 18 + Vite 6 + Tailwind 3 web dashboard',
      'Express backend backed by Turso (LibSQL) for compact durable storage',
      'Signed probe workers with Web Push delivery and TOTP-protected admin access',
    ],
    stack: ['TypeScript', 'React 18', 'Express', 'Turso (LibSQL)', 'SSE', 'Web Push'],
    platforms: ['Web'],
    license: 'MIT',
    stars: 1,
    liveUrl: 'https://crystal-heimdall.vercel.app',
    websiteOnly: true,
    companionNote: 'Listed as a live web platform; source links are intentionally omitted on this portal.',
  },
  {
    slug: 'gitcraft',
    title: 'GitCraft',
    tagline: 'Interactive studio for GitHub profile READMEs and edge SVG cards.',
    tier: 'flagship',
    bentoSpan: 6,
    maturity: 'Active Dev',
    category: 'Developer Tools',
    summary:
      'Compose, preview, and publish GitHub profile READMEs backed by an edge SVG card engine, NextAuth publish flow, and optional BYOK or local Ollama AI assistance.',
    overview:
      'GitCraft turns profile documentation into a structured visual workflow. Users can assemble sections, render dynamic SVG cards from a validated library of 9,120 SVGs, draft copy via their own API key or local Ollama instance, and publish directly with NextAuth.',
    highlights: [
      'Edge SVG rendering engine spanning 9,120 validated SVG assets',
      'Direct GitHub publish flow powered by NextAuth (public_repo scope)',
      'Optional BYOK cloud LLM or local Ollama AI drafting without vendor lock-in',
      'Docker packaging for reproducible self-hosting',
    ],
    architecture: [
      'Next.js 14 + React 18 + TypeScript 5.3 + Tailwind 3.4 application shell',
      'Framer Motion interactive builder with real-time Markdown preview',
      'Stateless edge SVG API endpoints with strict input sanitization',
    ],
    stack: ['Next.js 14', 'TypeScript', 'Tailwind CSS', 'NextAuth', 'Ollama', 'Docker'],
    platforms: ['Web', 'Docker'],
    license: 'MIT',
    stars: 1,
    liveUrl: 'https://gitcraft-labs.vercel.app',
    githubUrl: 'https://github.com/Crystal-Studio-Labs/GitCraft',
  },
  {
    slug: 'menuforge',
    title: 'MenuForge',
    tagline: 'Linux desktop launcher generator tuned for Wayland and gaming stacks.',
    tier: 'flagship',
    bentoSpan: 6,
    maturity: 'Released',
    category: 'Linux & Systems',
    summary:
      'A fast Bash/Shell TUI utility that creates clean Linux .desktop entries pre-wired for GameMode, MangoHud, Gamescope, NVIDIA Prime, and Rofi on Wayland.',
    overview:
      'MenuForge eliminates hand-editing repetitive .desktop files on Linux desktops. Designed around real tiling window manager and hybrid-GPU setups, it wraps launch flags for gaming and creative tools behind a concise interactive shell workflow.',
    highlights: [
      'Highest-starred public repository from Crystal Studio Labs (★8)',
      'Interactive Bash/Shell TUI generating spec-compliant .desktop launchers',
      'Built-in profiles for GameMode, MangoHud, Gamescope, and NVIDIA Prime offload',
      'First-class Rofi and Wayland launcher compatibility',
    ],
    architecture: [
      'Portable Bash / Shell TUI with zero heavy runtime dependencies',
      'Deterministic .desktop entry templating with safe quoting',
      'Documentation site published on GitHub Pages',
    ],
    stack: ['Bash', 'Shell TUI', 'Linux', 'Wayland', 'Gamescope', 'Rofi'],
    platforms: ['Linux'],
    license: 'MIT',
    version: '1.2.0',
    stars: 8,
    docsUrl: 'https://crystal-studio-labs.github.io/MenuForge/',
    githubUrl: 'https://github.com/Crystal-Studio-Labs/MenuForge',
  },
  {
    slug: 'campus-relay',
    title: 'Campus Relay',
    tagline: 'Offline-first campus operations platform with RBAC and QR gate passes.',
    tier: 'flagship',
    bentoSpan: 6,
    maturity: 'Lab R&D',
    category: 'Full-Stack & Ops',
    summary:
      'Full-stack operations PWA built with FastAPI, PostgreSQL/Supabase, React, IndexedDB outbox syncing, HMAC-signed QR gate passes, and 8-role RBAC.',
    overview:
      'Built as a BPUT Hackathon 2026 (PS07) engineering project, Campus Relay handles multi-role campus approvals and gate verification reliably even when mobile connectivity drops, queuing mutations locally in IndexedDB until the network returns.',
    highlights: [
      '8-role RBAC approval workflow covering students, staff, and security desks',
      'HMAC-signed QR gate passes verifiable without plaintext tampering',
      'IndexedDB offline outbox queuing mutations across spotty connections',
      'Dockerized FastAPI + PostgreSQL/Supabase stack with Alembic migrations',
    ],
    architecture: [
      'Python 3.12 + FastAPI + SQLAlchemy + Alembic backend API',
      'React 18 + TypeScript + Vite PWA client with offline outbox synchronization',
      'PostgreSQL / Supabase relational schema with role-scoped endpoints',
    ],
    stack: ['Python 3.12', 'FastAPI', 'PostgreSQL', 'React 18', 'IndexedDB', 'Docker'],
    platforms: ['Web PWA', 'Docker'],
    license: 'MIT',
    stars: 1,
    liveUrl: 'https://campus-relay-project.vercel.app/',
    githubUrl: 'https://github.com/Crystal-Studio-Labs/Campus-Relay',
  },
];

export const CATALOG_PROJECTS: Project[] = [
  {
    slug: 'crystalsystem-js',
    title: 'crystalsystem.js',
    tagline: 'Zero-dependency Node.js resource monitor with alerts, CLI, and HTTP API.',
    tier: 'catalog',
    maturity: 'Released',
    category: 'Developer Tools',
    summary:
      'Lightweight system telemetry package tracking CPU, RAM, disk, network, and battery metrics with configurable thresholds, CLI output, and an embedded HTTP API.',
    overview:
      'Published on npm under the @crystal-studio-labs scope, crystalsystem.js provides straightforward host diagnostics for Node.js services and home-lab dashboards without pulling in a deep dependency tree.',
    highlights: [
      'Zero runtime npm dependencies',
      'CPU, memory, disk, network, and battery collectors out of the box',
      'Threshold alerts plus both CLI and HTTP API modes',
    ],
    architecture: [
      'Pure Node.js module reading OS telemetry directly',
      'Scoped npm release (@crystal-studio-labs/crystalsystem.js)',
      'Companion usage repository with runnable integration samples',
    ],
    stack: ['Node.js', 'JavaScript', 'CLI', 'HTTP API'],
    platforms: ['Linux', 'Windows', 'macOS'],
    license: 'MIT',
    version: '1.0.0',
    stars: 1,
    docsUrl: 'https://www.npmjs.com/package/@crystal-studio-labs/crystalsystem.js',
    githubUrl: 'https://github.com/Crystal-Studio-Labs/crystalsystem.js',
    installCmd: 'npm install @crystal-studio-labs/crystalsystem.js',
    companionNote: 'Companion examples repository: github.com/Crystal-Studio-Labs/crystalsystemjs-examples',
  },
  {
    slug: 'argus',
    title: 'Argus',
    tagline: '3-stage AI pull request reviewer GitHub Action with Mermaid topology.',
    tier: 'catalog',
    maturity: 'Released',
    category: 'Developer Tools',
    summary:
      'GitHub Marketplace Action orchestrating Atlas, Athena, and Hermes review passes across Gemini, OpenAI, Groq, OpenRouter, or NVIDIA NIM.',
    overview:
      'Argus automates structured pull request feedback directly in GitHub Actions. Its three-stage pipeline maps changed architecture as Mermaid topology before reviewing correctness, security, and maintainability with the provider you bring.',
    highlights: [
      'Three-stage review pipeline (Atlas, Athena, Hermes)',
      'Provider-agnostic LLM support: Gemini, OpenAI, Groq, OpenRouter, NVIDIA NIM',
      'Automatic Mermaid architecture topology comments on pull requests',
      'Listed directly on the GitHub Actions Marketplace',
    ],
    architecture: [
      'Node.js >=20 GitHub Action built on @actions/core',
      'Multi-provider adapter layer supporting @google/genai and openai-compatible endpoints',
      'Structured PR diff parser and Mermaid diagram generator',
    ],
    stack: ['Node.js', 'GitHub Actions', 'Gemini', 'OpenAI', 'Mermaid'],
    platforms: ['GitHub Actions'],
    license: 'MIT',
    version: '1.0.0',
    docsUrl: 'https://crystal-studio-labs.github.io/Argus/',
    githubUrl: 'https://github.com/Crystal-Studio-Labs/Argus',
    storeUrl: 'https://github.com/marketplace/actions/argus-ai-code-reviewer',
    storeLabel: 'GitHub Marketplace',
  },
  {
    slug: 'krishisetu-ai',
    title: 'KrishiSetu AI',
    tagline: 'Offline-first multilingual crop disease diagnostics powered by TensorFlow.js.',
    tier: 'catalog',
    maturity: 'Lab R&D',
    category: 'AI / ML',
    summary:
      'Progressive Web App classifying 28 crop diseases on-device with MobileNetV3, OPFS model caching, Web Speech API (Odia, Hindi, English), and Gemini.',
    overview:
      'Developed for Build with AI: Code for Communities (2nd Edition, Track 4), KrishiSetu AI puts practical plant diagnostics in farmers’ hands even on intermittent rural connections by running TensorFlow.js inference locally in the browser.',
    highlights: [
      'On-device TensorFlow.js 4.x / Keras 3 MobileNetV3 covering 28 crop diseases',
      'OPFS persistent caching so models stay ready offline',
      'Voice guidance in Odia, Hindi, and English via Web Speech API',
      'Optional Gemini-powered contextual remediation advice',
    ],
    architecture: [
      'React 18 + Vite PWA client with Origin Private File System caching',
      'Separate ML model training and export repository maintained under Crystal Studio Labs',
      'Browser-native Web Speech synthesis and recognition interfaces',
    ],
    stack: ['React 18', 'TensorFlow.js', 'Keras 3', 'OPFS', 'Web Speech API', 'Gemini'],
    platforms: ['Web PWA'],
    license: 'MIT',
    stars: 2,
    liveUrl: 'https://krishi-setu-ai-seven.vercel.app/',
    githubUrl: 'https://github.com/SahooShuvranshu/KrishiSetu-AI',
    externalNote:
      'Web app repository is hosted under the founder’s personal GitHub (SahooShuvranshu/KrishiSetu-AI); the companion ML model repository lives under Crystal Studio Labs at https://github.com/Crystal-Studio-Labs/KrishiSetu-ML-Model.',
  },
  {
    slug: 'orion-net',
    title: 'Orion-Net',
    tagline: 'Encrypted ephemeral chat room relay server over Python WebSockets.',
    tier: 'catalog',
    maturity: 'Lab R&D',
    category: 'Security',
    summary:
      'Stateless WebSocket relay server pairing RSA key exchange with Fernet encryption for ephemeral encrypted chat rooms.',
    overview:
      'Orion-Net explores minimal-footprint encrypted messaging infrastructure without persistent chat logs. Designed as the server component of the Orion suite, it pairs cleanly with the Orion-Deck terminal client.',
    highlights: [
      'RSA key exchange combined with Fernet symmetric payload encryption',
      'Ephemeral room lifecycle without persistent message storage',
      'Ready for container or Render deployment (render.yaml)',
    ],
    architecture: [
      'Python 3.10+ asynchronous WebSocket server',
      'Cryptographic primitives implemented with standard RSA + Fernet tooling',
      'Companion TUI protocol compatible with Orion-Deck',
    ],
    stack: ['Python 3.10+', 'WebSockets', 'RSA', 'Fernet', 'Render'],
    platforms: ['Linux', 'Windows', 'macOS'],
    license: 'MIT',
    stars: 2,
    githubUrl: 'https://github.com/Crystal-Studio-Labs/Orion-Net',
    companionNote: 'Pairs with the Orion-Deck terminal client.',
  },
  {
    slug: 'orion-deck',
    title: 'Orion-Deck',
    tagline: 'Terminal UI client for encrypted ephemeral Orion-Net rooms.',
    tier: 'catalog',
    maturity: 'Lab R&D',
    category: 'Security',
    summary:
      'Keyboard-driven Python terminal client connecting to Orion-Net relay servers with end-to-end RSA and Fernet encryption.',
    overview:
      'Orion-Deck brings lightweight encrypted chat into the terminal workflow, serving as the reference client for testing Orion-Net rooms, key negotiation, and session teardown.',
    highlights: [
      'Clean terminal UI focused on fast keyboard interaction',
      'End-to-end RSA handshake and Fernet encryption with Orion-Net',
      'Minimal Python runtime dependencies',
    ],
    architecture: [
      'Python 3.10+ WebSocket client with local key lifecycle handling',
      'Stateless session design aligned with Orion-Net ephemeral rooms',
    ],
    stack: ['Python 3.10+', 'WebSockets', 'RSA', 'Fernet', 'TUI'],
    platforms: ['Linux', 'Windows', 'macOS'],
    license: 'MIT',
    stars: 1,
    githubUrl: 'https://github.com/Crystal-Studio-Labs/Orion-Deck',
    companionNote: 'Requires a running Orion-Net relay server.',
  },
  {
    slug: 'crystal-auth',
    title: 'crystal-auth',
    tagline: 'Modular Node.js auth toolkit with MFA, OAuth 2.0, and Redis sessions.',
    tier: 'catalog',
    maturity: 'Active Dev',
    category: 'Security',
    summary:
      'TypeScript authentication package combining Express middleware, bcrypt, JWT, Redis sessions, TOTP MFA, OAuth 2.0, Zod validation, and an admin console.',
    overview:
      'crystal-auth packages recurring authentication patterns into a configurable toolkit supporting MongoDB, Supabase, or SQLite backends. The repository LICENSE file specifies MIT.',
    highlights: [
      'bcrypt password hashing, JWT tokens, and Redis-backed sessions (ioredis)',
      'Built-in TOTP MFA, OAuth 2.0 integration, and Zod schema validation',
      'Adapter support across MongoDB, Supabase, and SQLite with an admin console',
    ],
    architecture: [
      'TypeScript + Express modular middleware architecture',
      'Pluggable persistence adapters with Redis session caching',
      'Published to npm as crystal-auth (v1.0.1)',
    ],
    stack: ['TypeScript', 'Express', 'Redis', 'JWT', 'TOTP MFA', 'OAuth 2.0'],
    platforms: ['Node.js'],
    license: 'MIT',
    version: '1.0.1',
    docsUrl: 'https://www.npmjs.com/package/crystal-auth',
    githubUrl: 'https://github.com/Crystal-Studio-Labs/crystal-auth',
    installCmd: 'npm install crystal-auth',
    companionNote: 'Repository LICENSE file specifies MIT; package metadata alignment from ISC is pending.',
  },
  {
    slug: 'crystal-scrims-manager',
    title: 'Crystal Scrims Manager',
    tagline: 'Discord bot and dashboard prototype for organizing scrims and tournaments.',
    tier: 'catalog',
    maturity: 'Lab R&D',
    category: 'Full-Stack & Ops',
    summary:
      'TypeScript tournament management prototype pairing a Discord.js v14 bot, Drizzle ORM, Canvas scorecards, and a React 18 / Vite dashboard.',
    overview:
      'Built to streamline slot registration, match scoring, and leaderboard generation inside Discord communities, Crystal Scrims Manager pairs automated bot commands with a companion browser dashboard.',
    highlights: [
      'Discord.js v14 command workflows for team registration and match ops',
      'Automated Canvas API scorecard and leaderboard image generation',
      'Drizzle ORM schema targeting Turso/SQLite and PostgreSQL',
    ],
    architecture: [
      'TypeScript monorepo-style bot backend + React 18 / Vite dashboard',
      'Drizzle ORM database layer with portable SQLite/Postgres support',
    ],
    stack: ['TypeScript', 'Discord.js', 'Drizzle ORM', 'Canvas API', 'React 18'],
    platforms: ['Web', 'Discord'],
    license: 'MIT',
    githubUrl: 'https://github.com/Crystal-Studio-Labs/Crystal-Scrims-Manager',
  },
  {
    slug: 'crystal-uptime',
    title: 'Crystal Uptime',
    tagline: 'Legacy Discord-integrated uptime monitor (predecessor to Crystal Heimdall).',
    tier: 'catalog',
    maturity: 'Lab R&D',
    category: 'Monitoring',
    summary:
      'Earlier open-source uptime monitoring bot and Vite dashboard built with Node.js, Discord.js v14, Express, Knex, SQLite, and MongoDB.',
    overview:
      'Crystal Uptime was the studio’s first generation monitoring tool combining Discord alerts with a lightweight web panel. Its architectural lessons directly informed the newer Crystal Heimdall platform.',
    highlights: [
      'Automated HTTP endpoint checks with Discord.js v14 notifications',
      'Knex persistence supporting better-sqlite3 and MongoDB',
      'Historical precursor retained for reference alongside Crystal Heimdall',
    ],
    architecture: [
      'Node.js + Express backend with scheduled health checks',
      'Vite web UI displaying basic endpoint history and status',
    ],
    stack: ['Node.js', 'Discord.js', 'Express', 'Knex', 'SQLite', 'Vite'],
    platforms: ['Web', 'Discord'],
    license: 'MIT',
    githubUrl: 'https://github.com/Crystal-Studio-Labs/Crystal-Uptime',
    companionNote: 'Legacy predecessor to Crystal Heimdall.',
  },
];

export const ALL_PROJECTS: Project[] = [...FLAGSHIP_PROJECTS, ...CATALOG_PROJECTS];

export const MATURITY_OPTIONS: Maturity[] = ['Released', 'Active Dev', 'Lab R&D'];

export const CATEGORY_OPTIONS: ProjectCategory[] = [
  'Web & Apps',
  'Developer Tools',
  'AI / ML',
  'Monitoring',
  'Linux & Systems',
  'Full-Stack & Ops',
  'Security',
];

export function getProjectBySlug(slug: string): Project | undefined {
  return ALL_PROJECTS.find((project) => project.slug === slug);
}
