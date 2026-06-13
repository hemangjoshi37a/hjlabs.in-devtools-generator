/**
 * hjLabs.in DevTools — Main Worker Entry Point
 *
 * Config file generators hub for developers.
 *
 *   /                       -> Hub homepage (links all generators)
 *   /gitignore-generator    -> .gitignore generator
 *   /dockerfile-generator   -> Dockerfile generator
 *   /htaccess-generator     -> .htaccess generator
 *   /sitemap.xml            -> Sitemap (indexable, no X-Robots-Tag)
 *   /robots.txt             -> Robots
 *   /llms.txt               -> LLM discovery file
 *
 * All generation is 100% client-side. No APIs, no rate limiting on page
 * routes (Googlebot must crawl freely). Self-contained — no external deps.
 */

import { getHomePage } from './pages/home.js';
import { getGitignorePage } from './pages/gitignore.js';
import { getDockerfilePage } from './pages/dockerfile.js';
import { getHtaccessPage } from './pages/htaccess.js';
import { getSharedStyles, getSharedHead, getSharedNav, getSharedFooter } from './pages/shared.js';

const BASE = 'https://devtools.hjlabs.in';

const SECURITY_HEADERS = {
  'X-Content-Type-Options': 'nosniff',
  'X-Frame-Options': 'SAMEORIGIN',
  'Referrer-Policy': 'strict-origin-when-cross-origin',
  'Permissions-Policy': 'geolocation=(), microphone=(), camera=()',
};

export default {
  async fetch(request) {
    const url = new URL(request.url);
    const path = url.pathname.replace(/\/$/, '') || '/';

    // Only GET/HEAD — no write endpoints exist.
    if (request.method !== 'GET' && request.method !== 'HEAD') {
      return new Response('Method Not Allowed', {
        status: 405,
        headers: { 'Content-Type': 'text/plain; charset=utf-8', 'Allow': 'GET, HEAD' },
      });
    }

    switch (path) {
      case '/':
        return html(getHomePage());
      case '/gitignore-generator':
        return html(getGitignorePage());
      case '/dockerfile-generator':
        return html(getDockerfilePage());
      case '/htaccess-generator':
        return html(getHtaccessPage());

      case '/sitemap.xml':
        return new Response(getSitemap(), {
          headers: {
            'Content-Type': 'application/xml; charset=utf-8',
            'Cache-Control': 'public, max-age=3600',
          },
        });

      case '/hjlabs2026sept09abc4567def8901234567890fedcba.txt':
        return new Response('hjlabs2026sept09abc4567def8901234567890fedcba', {
          headers: { 'Content-Type': 'text/plain; charset=utf-8', 'Cache-Control': 'public, max-age=31536000, immutable' },
        });
      case '/robots.txt':
        return new Response(
          `User-agent: *\nAllow: /\n\nUser-agent: Googlebot\nAllow: /\n\nSitemap: ${BASE}/sitemap.xml\n`,
          { headers: { 'Content-Type': 'text/plain; charset=utf-8', 'Cache-Control': 'public, max-age=3600' } }
        );

      case '/llms.txt':
        return new Response(getLlmsTxt(), {
          headers: { 'Content-Type': 'text/markdown; charset=utf-8', 'Cache-Control': 'public, max-age=86400' },
        });

      default:
        return html(get404Page(), 404);
    }
  },
};

function html(body, status = 200) {
  return new Response(body, {
    status,
    headers: {
      'Content-Type': 'text/html;charset=UTF-8',
      'Cache-Control': 'public, max-age=3600',
      ...SECURITY_HEADERS,
    },
  });
}

function getSitemap() {
  const lastmod = new Date().toISOString().split('T')[0];
  const pages = [
    { loc: '/', priority: '1.0', changefreq: 'weekly' },
    { loc: '/gitignore-generator', priority: '0.9', changefreq: 'weekly' },
    { loc: '/dockerfile-generator', priority: '0.9', changefreq: 'weekly' },
    { loc: '/htaccess-generator', priority: '0.9', changefreq: 'weekly' },
  ];
  return `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${pages.map(p => `  <url>
    <loc>${BASE}${p.loc}</loc>
    <lastmod>${lastmod}</lastmod>
    <changefreq>${p.changefreq}</changefreq>
    <priority>${p.priority}</priority>
  </url>`).join('\n')}
</urlset>`;
}

function getLlmsTxt() {
  return `# devtools.hjlabs.in - Config File Generators for Developers

> Free in-browser generators for the config files every project needs: a .gitignore generator, a Dockerfile generator, and a .htaccess generator. No signup, nothing uploaded - all generation runs client-side in JavaScript.

Built for developers and DevOps engineers. Each tool produces a clean, copy-ready file you can paste straight into your repository or server.

## Primary tools
- [.gitignore Generator](${BASE}/gitignore-generator): Pick languages, frameworks, editors and OS; get a combined .gitignore from 550+ official github/gitignore templates, de-duplicated with section headers.
- [Dockerfile Generator](${BASE}/dockerfile-generator): Pick a stack (Node, Python, Go, Rust, Java, PHP, .NET, static); get an optimized multi-stage Dockerfile with layer caching, a non-root user, and a matching .dockerignore.
- [.htaccess Generator](${BASE}/htaccess-generator): Toggle Apache rules - force HTTPS, www/non-www redirects, gzip compression, browser caching, security headers, hotlink protection, custom error pages, password protection.

## Sister tools
- [JSON Formatter & 14 dev tools](https://fmt.hjlabs.in)
- [Developer Calculators](https://calc.hjlabs.in)
- [Time, Timezone & Cron Tools](https://time.hjlabs.in)
- [Favicon & OG Image Generator](https://og.hjlabs.in)
- [AI Image Enhancer](https://enhance.hjlabs.in)
- [DPDPA Privacy Policy Generator](https://compliance.hjlabs.in)
- [Image to C++ for Arduino](https://pixel.hjlabs.in)
- [SEO Tools](https://seo.hjlabs.in)
- [Schema.org Generator](https://schema.hjlabs.in)
- [AI Web Tools](https://aitools.hjlabs.in)
`;
}

function get404Page() {
  return `<!DOCTYPE html><html lang="en"><head>
${getSharedHead('Page Not Found - DevTools', 'Page not found.', '/404')}
${getSharedStyles()}
</head><body>
<div class="bg-grid"></div>
<div class="orb o1"></div>
<div class="orb o2"></div>
<div class="orb o3"></div>
${getSharedNav()}
<main style="max-width:700px;margin:100px auto;text-align:center;padding:40px 20px;position:relative;z-index:1">
  <h1 style="font-size:5rem;font-weight:900;background:linear-gradient(135deg,#67e8f9 0%,#93c5fd 50%,#7dd3fc 100%);-webkit-background-clip:text;-webkit-text-fill-color:transparent;margin-bottom:12px">404</h1>
  <p style="color:var(--text-dim);margin:20px 0;font-size:15px">The page you are looking for does not exist.</p>
  <div style="display:flex;gap:12px;justify-content:center;margin-top:24px;flex-wrap:wrap">
    <a href="/" class="btn btn-primary">Back to Home</a>
    <a href="/gitignore-generator" class="btn btn-ghost">.gitignore Generator</a>
  </div>
</main>
${getSharedFooter()}
</body></html>`;
}
