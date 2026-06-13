/**
 * Homepage hub — links all 3 config generators.
 */

import { getSharedStyles, getSharedHead, getSharedNav, getSharedFooter, getRelatedTools } from './shared.js';

const TITLE = 'DevTools — Free Config File Generators: .gitignore, Dockerfile & .htaccess';
const DESC = 'Free, in-browser config file generators for developers: build a combined .gitignore from 550+ templates, an optimized multi-stage Dockerfile, and a production .htaccess with HTTPS, gzip & caching. No signup, nothing uploaded.';

export function getHomePage() {
  const tools = [
    { href: '/gitignore-generator', icon: '&#128193;', name: '.gitignore Generator', kw: 'gitignore generator',
      desc: 'Pick languages, frameworks, editors and OS &mdash; instantly build a combined .gitignore from 550+ official GitHub templates. De-duplicated and section-labelled.' },
    { href: '/dockerfile-generator', icon: '&#128011;', name: 'Dockerfile Generator', kw: 'dockerfile generator',
      desc: 'Generate a production-ready, multi-stage Dockerfile for Node, Python, Go, Rust, Java, PHP, .NET or static sites &mdash; small image, layer caching, non-root user.' },
    { href: '/htaccess-generator', icon: '&#9881;', name: '.htaccess Generator', kw: 'htaccess generator',
      desc: 'Toggle Apache rules: force HTTPS, www/non-www redirects, gzip compression, browser caching, security headers, hotlink protection and custom error pages.' },
  ];

  return `<!DOCTYPE html>
<html lang="en">
<head>
${getSharedHead(TITLE, DESC, '/')}
<script type="application/ld+json">
{"@context":"https://schema.org","@type":"WebSite","name":"DevTools by hjLabs.in","alternateName":["devtools.hjlabs.in","config file generators"],"url":"https://devtools.hjlabs.in/","description":"Free in-browser config file generators: .gitignore, Dockerfile and .htaccess.","publisher":{"@type":"Organization","name":"hjLabs.in","url":"https://hjlabs.in"}}
</script>
<script type="application/ld+json">
{"@context":"https://schema.org","@type":"Organization","name":"hjLabs.in","url":"https://hjlabs.in","logo":"https://og.hjlabs.in/api/favicon-preview?type=gradient&letter=h&color1=%2306b6d4&color2=%233b82f6&size=512","sameAs":["https://github.com/hemangjoshi37a","https://www.linkedin.com/in/hemang-joshi-046746aa","https://www.youtube.com/@HemangJoshi","https://twitter.com/hemangjoshi37a"]}
</script>
<script type="application/ld+json">
{"@context":"https://schema.org","@type":"ItemList","itemListElement":[
  {"@type":"ListItem","position":1,"name":".gitignore Generator","url":"https://devtools.hjlabs.in/gitignore-generator"},
  {"@type":"ListItem","position":2,"name":"Dockerfile Generator","url":"https://devtools.hjlabs.in/dockerfile-generator"},
  {"@type":"ListItem","position":3,"name":".htaccess Generator","url":"https://devtools.hjlabs.in/htaccess-generator"}
]}
</script>
<script type="application/ld+json">
{"@context":"https://schema.org","@type":"BreadcrumbList","itemListElement":[{"@type":"ListItem","position":1,"name":"DevTools","item":"https://devtools.hjlabs.in/"}]}
</script>
<script type="application/ld+json">
{"@context":"https://schema.org","@type":"FAQPage","mainEntity":[
  {"@type":"Question","name":"What is devtools.hjlabs.in?","acceptedAnswer":{"@type":"Answer","text":"It's a free hub of config-file generators for developers: a .gitignore generator, a Dockerfile generator, and a .htaccess generator. Each runs 100% in your browser with no signup, and produces a clean, copy-ready file."}},
  {"@type":"Question","name":"Are these tools free?","acceptedAnswer":{"@type":"Answer","text":"Yes, completely free with no signup, no watermarks and no limits. They run entirely client-side, so your input never leaves your browser."}},
  {"@type":"Question","name":"Do the generators upload my data?","acceptedAnswer":{"@type":"Answer","text":"No. All generation happens in your browser using bundled templates and JavaScript. Nothing you type or select is sent to any server."}}
]}
</script>
${getSharedStyles()}
<style>
.tools-grid{display:grid;grid-template-columns:repeat(auto-fit,minmax(280px,1fr));gap:20px;max-width:1100px;margin:10px auto 0;padding:0 24px;position:relative;z-index:1}
.tool-card{padding:28px 26px;display:flex;flex-direction:column;transition:all .25s;color:var(--text)}
.tool-card:hover{transform:translateY(-4px);border-color:var(--border-accent);text-decoration:none}
.tool-card .ic{font-size:34px;margin-bottom:14px}
.tool-card h3{font-size:1.2rem;font-weight:800;margin-bottom:8px}
.tool-card p{font-size:13.5px;color:var(--text-dim);line-height:1.65;flex:1}
.tool-card .go{margin-top:16px;font-weight:700;font-size:13px;color:var(--accent)}
.tool-card .chip{align-self:flex-start;font-size:10px;font-weight:700;color:var(--accent);letter-spacing:1px;text-transform:uppercase;margin-bottom:10px;background:rgba(6,182,212,0.1);border:1px solid var(--border-accent);padding:3px 9px;border-radius:99px}
</style>
</head>
<body>
<div class="bg-grid"></div>
<div class="orb o1"></div>
<div class="orb o2"></div>
<div class="orb o3"></div>

${getSharedNav('/')}

<section class="hero">
  <div class="hero-badge"><span class="dot"></span> 100% in-browser &middot; no signup &middot; nothing uploaded</div>
  <h1><span class="grad">Config File Generators</span><br>for Developers</h1>
  <p class="subtitle">A free hub of the config files every project needs &mdash; a <strong>.gitignore generator</strong>, a <strong>Dockerfile generator</strong>, and an <strong>.htaccess generator</strong>. Pick your stack, toggle options, copy the result. Everything runs client-side on Cloudflare's global edge.</p>
  <div class="hero-stats">
    <div class="hero-stat">&#128193; <strong>550+</strong> gitignore templates</div>
    <div class="hero-stat">&#128011; <strong>8</strong> Docker stacks</div>
    <div class="hero-stat">&#9881; <strong>15+</strong> htaccess rules</div>
    <div class="hero-stat">&#128176; <strong>100% free</strong></div>
  </div>
</section>

<div class="tools-grid">
  ${tools.map(t => `<a href="${t.href}" class="tool-card glass">
    <span class="chip">${t.kw}</span>
    <div class="ic">${t.icon}</div>
    <h3>${t.name}</h3>
    <p>${t.desc}</p>
    <span class="go">Open generator &rarr;</span>
  </a>`).join('')}
</div>

<article class="article">
  <h2>Stop copy-pasting config files from old projects</h2>
  <p>Every new repository starts with the same chores: write a <strong>.gitignore</strong> so build artifacts and secrets stay out of Git, write a <strong>Dockerfile</strong> so the app builds into a clean container, and &mdash; if you're on Apache &mdash; write an <strong>.htaccess</strong> for HTTPS, redirects, compression and caching. Getting each one right from memory is error-prone. These three free generators do it for you, correctly, in seconds, and entirely in your browser.</p>

  <h3>1. The .gitignore generator</h3>
  <p>Select any combination of languages (Node, Python, Go, Rust, Java, PHP and more), frameworks (React, Next.js, Django, Laravel, Flutter&hellip;), editors (VS Code, JetBrains, Vim) and operating systems. The <a href="/gitignore-generator">.gitignore generator</a> merges the matching official GitHub templates into one file, removes duplicate rules, and labels each section &mdash; ready to drop into your repo root.</p>

  <h3>2. The Dockerfile generator</h3>
  <p>Pick your runtime and version, set the port, and the <a href="/dockerfile-generator">Dockerfile generator</a> writes an optimized, <strong>multi-stage</strong> Dockerfile: a builder stage compiles your app and a minimal final stage ships only the artifact, with smart layer caching and a non-root user baked in. A matching <code>.dockerignore</code> is included.</p>

  <h3>3. The .htaccess generator</h3>
  <p>Toggle the rules you need and the <a href="/htaccess-generator">.htaccess generator</a> produces a clean, commented Apache config: force HTTPS, redirect www/non-www, enable gzip and browser caching, add security headers, block hotlinking, and set custom error pages. Built live, with your domain filled in.</p>

  <h2>Why client-side?</h2>
  <p>Because config files often reference internal details &mdash; your domain, your stack, your structure &mdash; none of that should be sent to a third-party server just to generate a text file. All three tools run 100% in your browser using bundled data and JavaScript. There's no signup, no tracking of your inputs, and they keep working even offline once the page has loaded. They're hosted on Cloudflare's global edge for instant load anywhere.</p>

  <h2>More free developer tools from hjLabs.in</h2>
  <p>This hub is part of a family of free, privacy-first developer utilities: <a href="https://fmt.hjlabs.in" target="_blank" rel="noopener">fmt.hjlabs.in</a> (JSON formatter, JWT decoder, Base64, regex tester and 11 more), <a href="https://calc.hjlabs.in" target="_blank" rel="noopener">calc.hjlabs.in</a> (developer calculators &mdash; color, unit, hash, number-base), <a href="https://time.hjlabs.in" target="_blank" rel="noopener">time.hjlabs.in</a> (timestamp, timezone &amp; cron expression tools), <a href="https://og.hjlabs.in" target="_blank" rel="noopener">og.hjlabs.in</a> (favicon &amp; Open Graph image generator), <a href="https://pixel.hjlabs.in" target="_blank" rel="noopener">pixel.hjlabs.in</a> (image-to-C++ for Arduino/ESP32), and <a href="https://enhance.hjlabs.in" target="_blank" rel="noopener">enhance.hjlabs.in</a> (AI image enhancer). For marketing teams there are <a href="https://seo.hjlabs.in" target="_blank" rel="noopener">SEO tools</a>, a <a href="https://schema.hjlabs.in" target="_blank" rel="noopener">Schema.org generator</a> and <a href="https://aitools.hjlabs.in" target="_blank" rel="noopener">AI web tools</a>. Building for the Indian market? <a href="https://compliance.hjlabs.in" target="_blank" rel="noopener">compliance.hjlabs.in</a> generates a DPDPA-compliant privacy policy free.</p>
</article>

<section class="section">
  <div class="section-title"><h2>Frequently Asked <span class="grad">Questions</span></h2></div>
</section>
<div class="faq-list">
  <div class="faq-item glass" onclick="this.classList.toggle('open')"><div class="faq-q">What is devtools.hjlabs.in? <span class="chev">+</span></div><div class="faq-a">A free hub of config-file generators: a .gitignore generator, a Dockerfile generator and a .htaccess generator. Each runs 100% in your browser and produces a clean, copy-ready file.</div></div>
  <div class="faq-item glass" onclick="this.classList.toggle('open')"><div class="faq-q">Are these tools free? <span class="chev">+</span></div><div class="faq-a">Yes &mdash; completely free, no signup, no watermarks, no limits. They run entirely client-side.</div></div>
  <div class="faq-item glass" onclick="this.classList.toggle('open')"><div class="faq-q">Do the generators upload my data? <span class="chev">+</span></div><div class="faq-a">No. All generation happens in your browser with bundled templates. Nothing you type or select is sent to any server.</div></div>
</div>

${getRelatedTools()}
${getSharedFooter()}
</body>
</html>`;
}
