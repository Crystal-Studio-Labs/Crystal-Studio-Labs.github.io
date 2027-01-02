import manifest from './seo-manifest.json';

export interface NavRoute {
  path: string;
  label: string;
}

export interface Discipline {
  id: string;
  title: string;
  summary: string;
  capabilities: string[];
  projectSlugs: string[];
}

export interface DeliveryStep {
  step: string;
  title: string;
  summary: string;
}

export interface Principle {
  id: string;
  title: string;
  description: string;
  icon: 'terminal' | 'layers' | 'shield' | 'users';
}

export interface LabTrack {
  id: string;
  title: string;
  status: string;
  summary: string;
  relatedSlugs: string[];
}

export interface FaqItem {
  question: string;
  answer: string;
}

export interface ServiceScope {
  id: string;
  label: string;
  summary: string;
}

export interface RouteMeta {
  path: string;
  title: string;
  description: string;
}

export const STUDIO = {
  name: 'Crystal Studio Labs',
  shortName: 'CSL',
  url: 'https://crystal-studio-labs.github.io',
  email: 'connect.crystalstudio@gmail.com',
  teamSize: '1–5 employees',
  location: 'Bhubaneswar, Odisha, India',
  copyrightStart: 2026,
  links: {
    github: 'https://github.com/Crystal-Studio-Labs',
    linkedin: 'https://www.linkedin.com/company/crystal-studio-labs/',
    discord: 'https://discord.gg/EdbUJHNv9J',
    itch: 'https://crystalstudiolabs.itch.io/inkmd',
    status: 'https://crystal-heimdall.vercel.app',
    securityDoc: 'https://github.com/Crystal-Studio-Labs/.github/blob/main/SECURITY.md',
    contributingDoc: 'https://github.com/Crystal-Studio-Labs/.github/blob/main/CONTRIBUTING.md',
    codeOfConductDoc: 'https://github.com/Crystal-Studio-Labs/.github/blob/main/CODE_OF_CONDUCT.md',
  },
  founder: {
    name: 'Shuvransu Sekhar Sahoo',
    role: 'Founder · AI/ML Student & Systems Builder',
    github: 'https://github.com/SahooShuvranshu',
    linkedin: 'https://www.linkedin.com/in/shuvransu-sekhar-sahoo/',
    portfolio: 'https://sahooshuvranshu.is-a.dev',
    avatar: 'https://github.com/SahooShuvranshu.png',
  },
} as const;

export const NAV_ROUTES: NavRoute[] = [
  { path: '/', label: 'Studio' },
  { path: '/projects', label: 'Projects' },
  { path: '/open-source', label: 'Open Source' },
  { path: '/engineering', label: 'Engineering' },
  { path: '/lab', label: 'Lab' },
  { path: '/about', label: 'About' },
];

export const DISCIPLINES: Discipline[] = [
  {
    id: 'ai-ml',
    title: 'AI/ML & Automated Review',
    summary:
      'On-device browser inference and multi-provider LLM GitHub Actions grounded in real shipped repositories.',
    capabilities: [
      'TensorFlow.js MobileNetV3 edge inference & OPFS caching',
      'Multilingual Web Speech UX (Odia, Hindi, English)',
      '3-stage AI code review GitHub Action (Gemini / OpenAI / Groq)',
      'BYOK & local Ollama integration in web studios',
    ],
    projectSlugs: ['krishisetu-ai', 'argus', 'gitcraft'],
  },
  {
    id: 'web-apps',
    title: 'Web & Cross-Platform Apps',
    summary:
      'Local-first React, TypeScript, Next.js, Vanilla JS PWAs, and Flutter 3 apps engineered for offline resilience.',
    capabilities: [
      'React 19 + Vite + CodeMirror 6 + KaTeX / Mermaid workspaces',
      'Flutter 3 packaging (Linux, Windows, Android)',
      'Zero-build offline PWAs with IndexedDB / localStorage sync',
      'Next.js 14 + Edge SVG generation engines',
    ],
    projectSlugs: ['inkmd', 'uniroll', 'gitcraft', 'campus-relay'],
  },
  {
    id: 'security-cloud',
    title: 'Security, Auth & Monitoring',
    summary:
      'Authentication SDKs, encrypted ephemeral relays, synthetic uptime probes, and signed health-check pipelines.',
    capabilities: [
      'Express SDK with bcrypt, JWT, Redis, TOTP MFA & OAuth 2.0',
      'HMAC-SHA256 signed bidirectional health checks & W3C Web Push',
      'Turso (LibSQL) + SSE live status & incident timelines',
      'Python WebSockets with RSA + Fernet encryption',
    ],
    projectSlugs: ['crystal-heimdall', 'crystal-auth', 'orion-net', 'orion-deck'],
  },
  {
    id: 'linux-systems',
    title: 'Linux & Systems Tooling',
    summary:
      'Shell TUIs and zero-dependency Node.js system monitors built for everyday Linux and developer workflows.',
    capabilities: [
      'Bash / Shell TUI generating Linux .desktop entries',
      'GameMode, MangoHud, Gamescope & NVIDIA Prime flags',
      'Zero-dependency Node.js CPU/RAM/Disk/Network/Battery monitor',
      'CLI + HTTP alert endpoint & reference examples',
    ],
    projectSlugs: ['menuforge', 'crystalsystem-js'],
  },
];

export const DELIVERY_STEPS: DeliveryStep[] = [
  {
    step: '01',
    title: 'Discovery & Scope',
    summary:
      'Align on technical goals, constraints, ownership boundaries, deliverables, and milestone schedule before writing code.',
  },
  {
    step: '02',
    title: 'Architecture & Prototype',
    summary:
      'Map data flows, authentication boundaries, stack trade-offs, and a working vertical slice for early verification.',
  },
  {
    step: '03',
    title: 'Engineering & QA',
    summary:
      'Iterative builds inside an isolated private repository with type checks, smoke tests, accessibility review, and status updates.',
  },
  {
    step: '04',
    title: 'Deployment & Handoff',
    summary:
      'Production rollout, clear operational documentation, formal milestone invoicing, and full repository ownership transfer.',
  },
];

export const PRINCIPLES: Principle[] = [
  {
    id: 'linux-first',
    title: 'Linux-First Craft',
    description:
      'Tooling is shaped by real terminal, Wayland, and server environments — lean dependencies, predictable configs, and crisp exits.',
    icon: 'terminal',
  },
  {
    id: 'restraint',
    title: 'Restraint Over Noise',
    description:
      'Ship smaller, faster software with clear interfaces instead of stacking unnecessary abstractions or decorative bloat.',
    icon: 'layers',
  },
  {
    id: 'isolation',
    title: 'Clear Boundaries',
    description:
      'Commissioned engineering stays strictly isolated in private repositories; public tools document their exact licenses and status honestly.',
    icon: 'shield',
  },
  {
    id: 'small-team',
    title: '1–5 Employees',
    description:
      'A focused, accountable studio working directly from architecture through deployment — zero agency hand-off layers.',
    icon: 'users',
  },
];

export const LAB_TRACKS: LabTrack[] = [
  {
    id: 'encrypted-relay',
    title: 'Encrypted Ephemeral Networking',
    status: 'Lab R&D',
    summary:
      'Python WebSocket relay server and TUI client pairing RSA key exchange with Fernet encryption for ephemeral chat rooms.',
    relatedSlugs: ['orion-net', 'orion-deck'],
  },
  {
    id: 'edge-ai',
    title: 'Offline Edge AI',
    status: 'Lab R&D',
    summary:
      'Browser-based MobileNetV3 classification (28 crop diseases) with OPFS caching and Odia, Hindi, and English voice interaction.',
    relatedSlugs: ['krishisetu-ai'],
  },
  {
    id: 'ops-platforms',
    title: 'Operations & Tournament Systems',
    status: 'Lab R&D',
    summary:
      'FastAPI/PostgreSQL campus RBAC platform with offline IndexedDB outbox sync and a Discord.js + Drizzle tournament prototype.',
    relatedSlugs: ['campus-relay', 'crystal-scrims-manager'],
  },
];

export const FAQ_ITEMS: FaqItem[] = manifest.faq;

export const SERVICE_SCOPES: ServiceScope[] = [
  {
    id: 'commissioned-build',
    label: 'Commissioned Software Build',
    summary: 'End-to-end web, PWA, or cross-platform application built to specification.',
  },
  {
    id: 'ai-ml-prototype',
    label: 'AI/ML & Data Engineering',
    summary: 'Model integration, browser inference, evaluation pipelines, or structured LLM tooling.',
  },
  {
    id: 'security-cloud-consulting',
    label: 'Security, Cloud & DevOps Consulting',
    summary: 'Auth hardening, CI/CD automation, uptime monitoring, or deployment architecture.',
  },
  {
    id: 'linux-tooling',
    label: 'Linux & Developer Tooling',
    summary: 'Custom CLIs, TUIs, GitHub Actions, or Node.js system utilities.',
  },
];

export const TIMELINES: string[] = [
  'Flexible / Discovery',
  '2–4 Weeks',
  '1–2 Months',
  'Quarterly Retainer',
];

export const ROUTE_META: Record<string, RouteMeta> = manifest.routes;
