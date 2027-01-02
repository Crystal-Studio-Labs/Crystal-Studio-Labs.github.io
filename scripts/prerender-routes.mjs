import { mkdir, readFile, writeFile } from 'node:fs/promises';
import { dirname, join, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';

const __dirname = dirname(fileURLToPath(import.meta.url));
const rootDir = resolve(__dirname, '..');
const distDir = join(rootDir, 'dist');
const publicDir = join(rootDir, 'public');
const manifestPath = join(rootDir, 'src', 'data', 'seo-manifest.json');

function escapeHtml(value) {
  return String(value)
    .replaceAll('&', '&amp;')
    .replaceAll('<', '&lt;')
    .replaceAll('>', '&gt;')
    .replaceAll('"', '&quot;')
    .replaceAll("'", '&#39;');
}

function escapeXml(value) {
  return String(value)
    .replaceAll('&', '&amp;')
    .replaceAll('<', '&lt;')
    .replaceAll('>', '&gt;')
    .replaceAll('"', '&quot;')
    .replaceAll("'", '&apos;');
}

function replaceMeta(template, { title, description, canonical, extraJsonLd }) {
  const safeTitle = escapeHtml(title);
  const safeDesc = escapeHtml(description);
  const safeUrl = escapeHtml(canonical);

  let html = template;
  html = html.replace(/<title>[\s\S]*?<\/title>/, `<title>${safeTitle}</title>`);
  html = html.replace(
    /<meta\s+name="description"\s+content="[^"]*"\s*\/>/,
    `<meta name="description" content="${safeDesc}" />`
  );
  html = html.replace(
    /<link\s+rel="canonical"\s+href="[^"]*"\s*\/>/,
    `<link rel="canonical" href="${safeUrl}" />`
  );
  html = html.replace(
    /<meta\s+property="og:url"\s+content="[^"]*"\s*\/>/,
    `<meta property="og:url" content="${safeUrl}" />`
  );
  html = html.replace(
    /<meta\s+property="og:title"\s+content="[^"]*"\s*\/>/,
    `<meta property="og:title" content="${safeTitle}" />`
  );
  html = html.replace(
    /<meta\s+property="og:description"\s+content="[^"]*"\s*\/>/,
    `<meta property="og:description" content="${safeDesc}" />`
  );
  html = html.replace(
    /<meta\s+name="twitter:url"\s+content="[^"]*"\s*\/>/,
    `<meta name="twitter:url" content="${safeUrl}" />`
  );
  html = html.replace(
    /<meta\s+name="twitter:title"\s+content="[^"]*"\s*\/>/,
    `<meta name="twitter:title" content="${safeTitle}" />`
  );
  html = html.replace(
    /<meta\s+name="twitter:description"\s+content="[^"]*"\s*\/>/,
    `<meta name="twitter:description" content="${safeDesc}" />`
  );

  html = html.replace(
    /(<script\s+type="application\/ld\+json">)([\s\S]*?)(<\/script>)/,
    (full, open, body, close) => {
      try {
        const parsed = JSON.parse(body);
        if (Array.isArray(parsed['@graph'])) {
          parsed['@graph'] = parsed['@graph'].filter((item) => item?.['@type'] !== 'FAQPage');
          return `${open}\n${JSON.stringify(parsed, null, 2)}\n    ${close}`;
        }
      } catch {
        return full;
      }
      return full;
    }
  );

  if (extraJsonLd) {
    const ldScript = `    <script type="application/ld+json">\n${JSON.stringify(extraJsonLd, null, 2)}\n    </script>\n  </head>`;
    html = html.replace(/\s*<\/head>/, `\n${ldScript}`);
  }

  return html;
}

function buildSitemapXml(siteUrl, urls) {
  const lastmod = new Date().toISOString().slice(0, 10);
  const entries = urls
    .map(
      ({ loc, priority }) => `  <url>
    <loc>${escapeXml(loc)}</loc>
    <lastmod>${lastmod}</lastmod>
    <priority>${priority}</priority>
  </url>`
    )
    .join('\n');

  return `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${entries}
</urlset>
`;
}

function buildLlmsTxt(manifest) {
  const { site, routes, projects } = manifest;
  const routeLines = Object.values(routes)
    .filter((route) => route.path !== '/')
    .map((route) => {
      const url = `${site.url}${route.path}`;
      const label = route.title.split(' — ')[0];
      return `- [${label}](${url}): ${route.description}`;
    })
    .join('\n');

  const projectLines = projects
    .map((project) => {
      const url = `${site.url}/projects/${project.slug}`;
      return `- [${project.title}](${url}): ${project.description}`;
    })
    .join('\n');

  return `# ${site.name}

> ${site.name} is a ${site.teamSize.replace(/employees$/, 'employee')} hybrid engineering studio in ${site.location}, delivering commissioned engineering and consulting builds alongside open-source developer tools, cross-platform apps, AI/ML prototypes, security utilities, and Linux software.

Base URL: ${site.url}
Contact: ${site.email}
GitHub: https://github.com/Crystal-Studio-Labs
LinkedIn: https://www.linkedin.com/company/crystal-studio-labs/
Status: https://crystal-heimdall.vercel.app

## Studio Pages

- [Home](${site.url}/): Studio overview, flagship products bento grid, open-source ecosystem highlights, delivery process, and FAQ.
${routeLines}

## Software & Open-Source Projects

${projectLines}

## Governance & Policies

- [Security Policy](https://github.com/Crystal-Studio-Labs/.github/blob/main/SECURITY.md): Responsible vulnerability disclosure and reporting procedure.
- [Contributing Guide](https://github.com/Crystal-Studio-Labs/.github/blob/main/CONTRIBUTING.md): Guidelines for collaborating on public repositories.
- [Code of Conduct](https://github.com/Crystal-Studio-Labs/.github/blob/main/CODE_OF_CONDUCT.md): Expected standards across Crystal Studio Labs public spaces.

## Optional

- [Sitemap](${site.url}/sitemap.xml): Complete XML index of canonical studio routes and project pages.
- [Discord Community](https://discord.gg/EdbUJHNv9J): Public community and updates channel.
- [InkMD on itch.io](https://crystalstudiolabs.itch.io/inkmd): Distribution page for InkMD desktop and mobile builds.
`;
}

async function run() {
  const manifestRaw = await readFile(manifestPath, 'utf8');
  const manifest = JSON.parse(manifestRaw);
  const templatePath = join(distDir, 'index.html');
  const template = await readFile(templatePath, 'utf8');

  const siteUrl = manifest.site.url.replace(/\/$/, '');
  const sitemapUrls = [];

  for (const route of Object.values(manifest.routes)) {
    const isHome = route.path === '/';
    const canonical = isHome ? `${siteUrl}/` : `${siteUrl}${route.path}`;
    sitemapUrls.push({ loc: canonical, priority: isHome ? '1.0' : '0.8' });

    if (isHome) {
      continue;
    }

    const outPath = join(distDir, route.path.replace(/^\//, ''), 'index.html');
    await mkdir(dirname(outPath), { recursive: true });
    const rendered = replaceMeta(template, {
      title: route.title,
      description: route.description,
      canonical,
    });
    await writeFile(outPath, rendered, 'utf8');
  }

  for (const project of manifest.projects) {
    const canonical = `${siteUrl}/projects/${project.slug}`;
    sitemapUrls.push({ loc: canonical, priority: '0.7' });

    const jsonLd = {
      '@context': 'https://schema.org',
      '@type': 'SoftwareApplication',
      name: project.title,
      description: project.description,
      url: canonical,
      applicationCategory: project.category,
      operatingSystem: project.operatingSystem,
      license: project.license,
      ...(project.version ? { softwareVersion: project.version } : {}),
      offers: {
        '@type': 'Offer',
        price: '0',
        priceCurrency: 'USD',
      },
      publisher: {
        '@type': 'Organization',
        '@id': `${siteUrl}/#organization`,
        name: manifest.site.name,
      },
    };

    const outPath = join(distDir, 'projects', project.slug, 'index.html');
    await mkdir(dirname(outPath), { recursive: true });
    const rendered = replaceMeta(template, {
      title: `${project.title} — ${manifest.site.name}`,
      description: project.description,
      canonical,
      extraJsonLd: jsonLd,
    });
    await writeFile(outPath, rendered, 'utf8');
  }

  const sitemapXml = buildSitemapXml(siteUrl, sitemapUrls);
  const llmsTxt = buildLlmsTxt(manifest);

  await writeFile(join(distDir, 'sitemap.xml'), sitemapXml, 'utf8');
  await writeFile(join(publicDir, 'sitemap.xml'), sitemapXml, 'utf8');
  await writeFile(join(distDir, 'llms.txt'), llmsTxt, 'utf8');
  await writeFile(join(publicDir, 'llms.txt'), llmsTxt, 'utf8');

  console.log(
    `[prerender-routes] Generated ${Object.keys(manifest.routes).length - 1} route pages, ` +
      `${manifest.projects.length} project pages, sitemap.xml (${sitemapUrls.length} URLs), and llms.txt.`
  );
}

run().catch((err) => {
  console.error('[prerender-routes] Failed:', err);
  process.exit(1);
});
