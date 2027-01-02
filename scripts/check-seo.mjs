import { readdir, readFile, stat } from 'node:fs/promises';
import { extname, join, relative, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';

const __dirname = resolve(fileURLToPath(import.meta.url), '..');
const rootDir = resolve(__dirname, '..');
const distDir = join(rootDir, 'dist');
const publicDir = join(rootDir, 'public');
const srcDir = join(rootDir, 'src');

const errors = [];
const TEXT_EXTS = new Set(['.html', '.js', '.mjs', '.cjs', '.ts', '.tsx', '.css', '.json', '.xml', '.txt', '.md', '.webmanifest']);

const FORBIDDEN_PATTERNS = [
  { label: 'forbidden phrase "client gigs"', regex: /client\s+gigs/i },
  { label: 'forbidden phrase "recruiting"', regex: /\brecruiting\b/i },
  {
    label: 'forbidden Crystal-Heimdall GitHub URL',
    regex: /github\.com\/Crystal-Studio-Labs\/Crystal-Heimdall/i,
  },
  { label: 'forbidden ReactAurora / Aurora reference', regex: /\bReactAurora\b|\bAurora\b/ },
  { label: 'forbidden blur(130px) filter', regex: /blur\(\s*130px\s*\)/i },
  { label: 'non-founder member name', regex: /\b(Snehal|Pruthiraj|Subhankar)\b/i },
  { label: 'exact member count phrase', regex: /\b4\s+core\s+members\b/i },
];

async function walk(dir) {
  const out = [];
  let entries;
  try {
    entries = await readdir(dir, { withFileTypes: true });
  } catch {
    return out;
  }
  for (const entry of entries) {
    const full = join(dir, entry.name);
    if (entry.isDirectory()) {
      out.push(...(await walk(full)));
    } else if (entry.isFile()) {
      out.push(full);
    }
  }
  return out;
}

async function ensureFile(path, label) {
  try {
    const info = await stat(path);
    if (info.size <= 0) {
      errors.push(`${label} exists but is empty: ${relative(rootDir, path)}`);
    }
  } catch {
    errors.push(`Missing required ${label}: ${relative(rootDir, path)}`);
  }
}

async function checkHtmlFiles() {
  const allDist = await walk(distDir);
  const htmlFiles = allDist.filter((file) => extname(file) === '.html' && !file.endsWith('/404.html') && !file.endsWith('\\404.html'));
  if (htmlFiles.length === 0) {
    errors.push('No HTML files found in dist/. Did you run npm run build?');
    return;
  }

  const seenTitles = new Map();
  const seenDescs = new Map();

  for (const file of htmlFiles) {
    const rel = relative(rootDir, file);
    const html = await readFile(file, 'utf8');

    const titleMatch = html.match(/<title>([\s\S]*?)<\/title>/);
    const title = titleMatch ? titleMatch[1].trim() : '';
    if (!title) {
      errors.push(`Missing <title> in ${rel}`);
    } else if (seenTitles.has(title)) {
      errors.push(`Duplicate <title> "${title}" in ${rel} and ${seenTitles.get(title)}`);
    } else {
      seenTitles.set(title, rel);
    }

    const descMatch = html.match(/<meta\s+name="description"\s+content="([^"]*)"\s*\/?>/);
    const desc = descMatch ? descMatch[1].trim() : '';
    if (!desc) {
      errors.push(`Missing meta description in ${rel}`);
    } else if (seenDescs.has(desc)) {
      errors.push(`Duplicate meta description in ${rel} and ${seenDescs.get(desc)}`);
    } else {
      seenDescs.set(desc, rel);
    }

    if (!/<link\s+rel="canonical"\s+href="https:\/\/crystal-studio-labs\.github\.io/.test(html)) {
      errors.push(`Missing or non-canonical link in ${rel}`);
    }

    const jsonLdMatches = [...html.matchAll(/<script\s+type="application\/ld\+json">([\s\S]*?)<\/script>/g)];
    if (jsonLdMatches.length === 0) {
      errors.push(`Missing JSON-LD script in ${rel}`);
    }
    for (const [idx, match] of jsonLdMatches.entries()) {
      try {
        JSON.parse(match[1]);
      } catch (err) {
        errors.push(`Invalid JSON-LD block #${idx + 1} in ${rel}: ${err.message}`);
      }
    }
  }

  console.log(`[check-seo] Verified ${htmlFiles.length} HTML files (unique titles, descriptions, canonicals, JSON-LD).`);
}

async function checkManifestParity() {
  const manifest = JSON.parse(await readFile(join(srcDir, 'data', 'seo-manifest.json'), 'utf8'));
  const projectsTs = await readFile(join(srcDir, 'data', 'projects.ts'), 'utf8');
  const tsSlugs = [...projectsTs.matchAll(/slug:\s*'([^']+)'/g)].map((m) => m[1]).sort();
  const manifestSlugs = manifest.projects.map((p) => p.slug).sort();

  const missingInManifest = tsSlugs.filter((s) => !manifestSlugs.includes(s));
  const extraInManifest = manifestSlugs.filter((s) => !tsSlugs.includes(s));

  if (missingInManifest.length > 0) {
    errors.push(`Slugs in src/data/projects.ts missing from seo-manifest.json: ${missingInManifest.join(', ')}`);
  }
  if (extraInManifest.length > 0) {
    errors.push(`Slugs in seo-manifest.json missing from src/data/projects.ts: ${extraInManifest.join(', ')}`);
  }
}

async function checkStaticFiles() {
  const requiredAssets = [
    [join(publicDir, 'og-image.jpg'), 'public/og-image.jpg'],
    [join(publicDir, 'og-image.png'), 'public/og-image.png'],
    [join(publicDir, 'crystal-studio-labs-logo.png'), 'public/crystal-studio-labs-logo.png'],
    [join(publicDir, 'csl-mark-96.png'), 'public/csl-mark-96.png'],
    [join(publicDir, 'apple-touch-icon.png'), 'public/apple-touch-icon.png'],
    [join(publicDir, 'favicon.ico'), 'public/favicon.ico'],
    [join(publicDir, '404.html'), 'public/404.html'],
    [join(publicDir, 'robots.txt'), 'public/robots.txt'],
    [join(publicDir, 'site.webmanifest'), 'public/site.webmanifest'],
    [join(distDir, 'sitemap.xml'), 'dist/sitemap.xml'],
    [join(distDir, 'llms.txt'), 'dist/llms.txt'],
    [join(distDir, '404.html'), 'dist/404.html'],
    [join(distDir, 'og-image.jpg'), 'dist/og-image.jpg'],
    [join(distDir, 'og-image.png'), 'dist/og-image.png'],
    [join(distDir, 'csl-mark-96.png'), 'dist/csl-mark-96.png'],
  ];

  for (const [path, label] of requiredAssets) {
    await ensureFile(path, label);
  }

  const robots = await readFile(join(publicDir, 'robots.txt'), 'utf8');
  if (!robots.includes('Sitemap: https://crystal-studio-labs.github.io/sitemap.xml')) {
    errors.push('public/robots.txt missing Sitemap directive for sitemap.xml');
  }

  const sitemap = await readFile(join(distDir, 'sitemap.xml'), 'utf8');
  if (!sitemap.includes('<urlset') || sitemap.includes('#/')) {
    errors.push('dist/sitemap.xml is invalid or contains legacy #/ hash URLs');
  }

  const llms = await readFile(join(distDir, 'llms.txt'), 'utf8');
  if (!llms.startsWith('# Crystal Studio Labs') || !llms.includes('\n> ')) {
    errors.push('dist/llms.txt does not follow llmstxt.org H1 + blockquote structure');
  }

  const manifestRaw = await readFile(join(publicDir, 'site.webmanifest'), 'utf8');
  try {
    JSON.parse(manifestRaw);
  } catch (err) {
    errors.push(`Invalid public/site.webmanifest JSON: ${err.message}`);
  }
}

async function scanForbidden() {
  const dirs = [srcDir, publicDir, distDir];
  const files = [];
  for (const dir of dirs) {
    files.push(...(await walk(dir)));
  }

  const readmePath = join(rootDir, 'README.md');
  try {
    await stat(readmePath);
    files.push(readmePath);
  } catch {
    // ignore
  }

  let scanned = 0;
  for (const file of files) {
    if (!TEXT_EXTS.has(extname(file))) continue;
    const content = await readFile(file, 'utf8');
    scanned += 1;
    const rel = relative(rootDir, file);
    for (const rule of FORBIDDEN_PATTERNS) {
      if (rule.regex.test(content)) {
        errors.push(`Policy violation (${rule.label}) in ${rel}`);
      }
    }
  }
  console.log(`[check-seo] Scanned ${scanned} files for privacy, copy, and performance rules.`);
}

async function run() {
  await checkStaticFiles();
  await checkManifestParity();
  await checkHtmlFiles();
  await scanForbidden();

  if (errors.length > 0) {
    console.error(`[check-seo] FAILED with ${errors.length} error(s):`);
    for (const err of errors) {
      console.error(`  - ${err}`);
    }
    process.exit(1);
  }

  console.log('[check-seo] PASSED all SEO, asset, manifest, privacy, and copy checks.');
}

run().catch((err) => {
  console.error('[check-seo] Unexpected failure:', err);
  process.exit(1);
});
