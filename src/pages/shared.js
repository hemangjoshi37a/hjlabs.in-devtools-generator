/**
 * Shared components: head, styles, nav, footer — Enterprise Glassmorphism UI
 * Cyan/Blue developer theme for devtools.hjlabs.in
 */

const KEYWORDS = 'gitignore generator, dockerfile generator, htaccess generator, create gitignore file, generate dockerfile, htaccess redirect generator, gitignore template, multi-stage dockerfile, htaccess rules generator, config file generator';

export function getSharedHead(title, description, canonical = '', keywords = KEYWORDS) {
  return `<meta charset="UTF-8">
<meta name="viewport" content="width=device-width, initial-scale=1.0">
<title>${title}</title>
<meta name="description" content="${description}">
<meta name="keywords" content="${keywords}">
<meta name="author" content="hjLabs.in">
<meta name="robots" content="index, follow">
<link rel="canonical" href="https://devtools.hjlabs.in${canonical}">
<meta property="og:title" content="${title}">
<meta property="og:description" content="${description}">
<meta property="og:url" content="https://devtools.hjlabs.in${canonical}">
<meta property="og:type" content="website">
<meta property="og:site_name" content="DevTools by hjLabs.in">
<meta property="og:image" content="https://og.hjlabs.in/api/og?title=DevTools&subtitle=Config+File+Generators&color1=%2306b6d4&color2=%233b82f6">
<meta name="twitter:card" content="summary_large_image">
<meta name="twitter:title" content="${title}">
<meta name="twitter:description" content="${description}">
<meta name="twitter:image" content="https://og.hjlabs.in/api/og?title=DevTools&subtitle=Config+File+Generators&color1=%2306b6d4&color2=%233b82f6">
<link rel="icon" type="image/svg+xml" href="data:image/svg+xml,<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 100 100'><rect width='100' height='100' rx='20' fill='%2306b6d4'/><text x='50' y='70' font-size='52' text-anchor='middle' font-family='Arial' font-weight='900' fill='%23041016'>&lt;/&gt;</text></svg>">
<link rel="preconnect" href="https://fonts.googleapis.com">
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>`;
}

export function getSharedStyles() {
  return `<style>
@import url('https://fonts.googleapis.com/css2?family=Inter:wght@300;400;500;600;700;800;900&family=JetBrains+Mono:wght@400;500;600&display=swap');

*,*::before,*::after{margin:0;padding:0;box-sizing:border-box}

:root{
  --bg:#050810;
  --bg-deep:#03060c;
  --surface:rgba(12,20,32,0.6);
  --surface-hover:rgba(18,28,44,0.7);
  --glass:rgba(255,255,255,0.03);
  --glass-hover:rgba(255,255,255,0.05);
  --border:rgba(255,255,255,0.08);
  --border-strong:rgba(255,255,255,0.15);
  --border-accent:rgba(6,182,212,0.4);
  --text:#ecfeff;
  --text-dim:#94a3b8;
  --text-muted:#64748b;
  --accent:#06b6d4;
  --accent-2:#3b82f6;
  --accent-3:#0ea5e9;
  --accent-glow:rgba(6,182,212,0.2);
  --success:#10b981;
  --warning:#f59e0b;
  --error:#ef4444;
  --grad:linear-gradient(135deg,#06b6d4 0%,#3b82f6 50%,#0ea5e9 100%);
  --grad-text:linear-gradient(135deg,#67e8f9 0%,#93c5fd 50%,#7dd3fc 100%);
  --r-sm:8px;
  --r-md:14px;
  --r-lg:20px;
  --shadow-card:0 8px 32px rgba(0,0,0,0.4);
  --shadow-glow:0 4px 24px rgba(6,182,212,0.3);
  --code-bg:rgba(3,8,18,0.7);
}

html{scroll-behavior:smooth}
body{
  font-family:'Inter',-apple-system,BlinkMacSystemFont,sans-serif;
  background:var(--bg);
  color:var(--text);
  line-height:1.5;
  -webkit-font-smoothing:antialiased;
  min-height:100vh;
  position:relative;
  overflow-x:hidden;
}
a{color:var(--accent);text-decoration:none;transition:color .2s}
a:hover{color:#67e8f9}

/* Background effects */
.bg-grid{position:fixed;inset:0;background-image:linear-gradient(rgba(6,182,212,0.05) 1px,transparent 1px),linear-gradient(90deg,rgba(6,182,212,0.05) 1px,transparent 1px);background-size:60px 60px;mask-image:radial-gradient(ellipse at center,black 30%,transparent 80%);-webkit-mask-image:radial-gradient(ellipse at center,black 30%,transparent 80%);pointer-events:none;z-index:0}
.orb{position:fixed;border-radius:50%;filter:blur(100px);pointer-events:none;z-index:0}
.orb.o1{width:500px;height:500px;background:radial-gradient(#06b6d4,transparent 70%);top:-150px;right:-100px;opacity:0.2;animation:float1 20s ease-in-out infinite}
.orb.o2{width:400px;height:400px;background:radial-gradient(#3b82f6,transparent 70%);bottom:-100px;left:-100px;opacity:0.18;animation:float2 25s ease-in-out infinite}
.orb.o3{width:350px;height:350px;background:radial-gradient(#0ea5e9,transparent 70%);top:40%;left:30%;opacity:0.14;animation:float3 18s ease-in-out infinite}
@keyframes float1{0%,100%{transform:translate(0,0) scale(1)}50%{transform:translate(-80px,80px) scale(1.1)}}
@keyframes float2{0%,100%{transform:translate(0,0) scale(1)}50%{transform:translate(60px,-60px) scale(0.9)}}
@keyframes float3{0%,100%{transform:translate(0,0) scale(1)}33%{transform:translate(-40px,-60px) scale(1.15)}66%{transform:translate(50px,30px) scale(0.95)}}

/* Glass */
.glass{
  background:var(--surface);
  backdrop-filter:blur(24px) saturate(180%);
  -webkit-backdrop-filter:blur(24px) saturate(180%);
  border:1px solid var(--border);
  border-radius:var(--r-lg);
  box-shadow:var(--shadow-card);
  position:relative;
  overflow:hidden;
}
.glass::before{content:'';position:absolute;inset:0;border-radius:var(--r-lg);padding:1px;background:linear-gradient(135deg,rgba(255,255,255,0.1),transparent 40%);-webkit-mask:linear-gradient(#fff 0 0) content-box,linear-gradient(#fff 0 0);-webkit-mask-composite:xor;mask-composite:exclude;pointer-events:none}

/* Navigation */
nav.topnav{position:sticky;top:0;z-index:100;background:rgba(5,8,16,0.75);backdrop-filter:blur(24px) saturate(180%);-webkit-backdrop-filter:blur(24px) saturate(180%);border-bottom:1px solid var(--border);padding:0 24px;height:64px;display:flex;align-items:center;justify-content:space-between}
.brand{font-weight:800;font-size:1.05rem;display:flex;align-items:center;gap:10px;color:var(--text)}
.brand .logo-box{width:32px;height:32px;border-radius:8px;background:var(--grad);display:flex;align-items:center;justify-content:center;font-size:13px;font-weight:900;color:#041016;box-shadow:0 4px 16px rgba(6,182,212,0.4)}
.brand span{background:var(--grad-text);-webkit-background-clip:text;-webkit-text-fill-color:transparent}
.nav-links{display:flex;gap:6px;align-items:center}
.nav-links a{padding:8px 14px;border-radius:10px;color:var(--text-dim);font-size:0.88rem;font-weight:500;transition:all .15s}
.nav-links a:hover{color:var(--text);background:var(--glass)}
.nav-links a.active{color:var(--text);background:var(--glass)}
.nav-cta{padding:8px 18px!important;background:var(--grad)!important;color:#041016!important;font-weight:800;border-radius:10px;box-shadow:0 4px 16px rgba(6,182,212,0.3)}

/* Hero */
.hero{text-align:center;padding:60px 24px 30px;position:relative;z-index:1;max-width:960px;margin:0 auto}
.hero-badge{display:inline-flex;align-items:center;gap:8px;padding:6px 14px;border-radius:99px;background:var(--glass);border:1px solid var(--border-strong);font-size:0.78rem;font-weight:600;color:var(--text-dim);margin-bottom:22px}
.hero-badge .dot{width:6px;height:6px;background:var(--success);border-radius:50%;box-shadow:0 0 10px var(--success);animation:pulse 2s infinite}
@keyframes pulse{0%,100%{opacity:1}50%{opacity:0.4}}
.hero h1{font-size:clamp(2rem,5vw,3.6rem);font-weight:900;line-height:1.1;letter-spacing:-0.035em;margin-bottom:16px}
.hero h1 .grad{background:var(--grad-text);-webkit-background-clip:text;-webkit-text-fill-color:transparent}
.hero p.subtitle{font-size:clamp(0.98rem,1.5vw,1.15rem);color:var(--text-dim);max-width:680px;margin:0 auto 26px;line-height:1.6}
.hero-stats{display:inline-flex;gap:24px;padding:14px 28px;background:var(--glass);backdrop-filter:blur(20px);border:1px solid var(--border-strong);border-radius:99px;font-size:0.85rem;flex-wrap:wrap;justify-content:center}
.hero-stat{display:flex;align-items:center;gap:6px;color:var(--text-dim)}
.hero-stat strong{color:var(--text);font-weight:700}
.hero-cta{display:flex;gap:12px;justify-content:center;flex-wrap:wrap;margin-top:26px}

/* Buttons */
.btn{display:inline-flex;align-items:center;justify-content:center;gap:8px;padding:11px 22px;border-radius:var(--r-sm);font-weight:700;font-size:14px;border:none;cursor:pointer;transition:all .2s;font-family:inherit;text-decoration:none}
.btn-primary{background:var(--grad);color:#041016;box-shadow:0 4px 20px rgba(6,182,212,0.35)}
.btn-primary:hover{transform:translateY(-2px);box-shadow:0 6px 28px rgba(6,182,212,0.55);text-decoration:none}
.btn-primary:disabled{opacity:0.5;cursor:not-allowed;transform:none!important;box-shadow:none!important}
.btn-ghost{background:var(--glass);color:var(--text);border:1px solid var(--border)}
.btn-ghost:hover{border-color:var(--border-strong);background:var(--glass-hover);text-decoration:none}
.btn-sm{padding:7px 14px;font-size:12px}
.btn-lg{padding:14px 28px;font-size:15px}
.btn-full{width:100%}

/* Code blocks */
code{background:var(--code-bg);padding:2px 6px;border-radius:4px;font-size:0.85em;font-family:'JetBrains Mono','SF Mono',Consolas,monospace;color:#67e8f9;border:1px solid var(--border)}
pre{background:var(--code-bg);border:1px solid var(--border);border-radius:var(--r-md);padding:18px;overflow-x:auto;font-size:0.82rem;line-height:1.6;font-family:'JetBrains Mono','SF Mono',Consolas,monospace}
pre code{background:none;padding:0;color:#bae6fd;border:none;font-size:inherit}
.tok-k{color:#93c5fd}
.tok-t{color:#67e8f9}
.tok-s{color:#86efac}
.tok-c{color:#64748b;font-style:italic}
.tok-n{color:#7dd3fc}
.tok-f{color:#a5f3fc}

/* SEO Footer */
footer.seo{padding:50px 24px 30px;margin-top:40px;border-top:1px solid var(--border);position:relative;z-index:1;max-width:1000px;margin-left:auto;margin-right:auto}
footer.seo h2{font-size:1.25rem;font-weight:800;margin-bottom:10px;background:var(--grad-text);-webkit-background-clip:text;-webkit-text-fill-color:transparent;display:inline-block}
footer.seo p{color:var(--text-dim);font-size:13px;line-height:1.8;margin-bottom:10px}
footer.seo strong{color:var(--text)}
.seo-keywords{display:flex;flex-wrap:wrap;gap:6px;margin-top:14px}
.seo-keywords span{font-size:11px;padding:4px 10px;background:var(--glass);border:1px solid var(--border);border-radius:14px;color:var(--text-muted)}
.seo-footer-links{display:flex;gap:16px;justify-content:center;padding-top:20px;margin-top:20px;border-top:1px solid var(--border);flex-wrap:wrap}
.seo-footer-links a{color:var(--text-muted);font-size:12px}
.seo-footer-links a:hover{color:var(--accent)}
.seo-copy{text-align:center;color:var(--text-muted);font-size:11px;margin-top:14px}

/* Breadcrumb */
.breadcrumb{max-width:1240px;margin:0 auto;padding:14px 24px 0;position:relative;z-index:2}
.breadcrumb ol{list-style:none;display:flex;flex-wrap:wrap;align-items:center;gap:8px;font-size:12.5px;color:var(--text-muted)}
.breadcrumb li{display:flex;align-items:center;gap:8px}
.breadcrumb a{color:var(--text-dim);font-weight:500}
.breadcrumb a:hover{color:var(--accent)}
.breadcrumb .sep{color:var(--text-muted);opacity:0.6}
.breadcrumb li[aria-current="page"]{color:var(--text);font-weight:600}

/* Related tools */
.related{max-width:1100px;margin:10px auto 0;padding:30px 24px 10px;position:relative;z-index:1}
.related h2{font-size:1.3rem;font-weight:800;margin-bottom:6px;text-align:center}
.related h2 .grad{background:var(--grad-text);-webkit-background-clip:text;-webkit-text-fill-color:transparent}
.related .sub{text-align:center;color:var(--text-dim);font-size:13px;margin-bottom:22px}
.related-grid{display:grid;grid-template-columns:repeat(auto-fit,minmax(220px,1fr));gap:14px}
.related-card{padding:18px 18px;display:flex;flex-direction:column;gap:6px;transition:all .2s;color:var(--text)}
.related-card:hover{transform:translateY(-3px);border-color:var(--border-accent);text-decoration:none}
.related-card .rc-top{display:flex;align-items:center;gap:9px}
.related-card .rc-ic{font-size:20px;line-height:1}
.related-card .rc-name{font-weight:700;font-size:0.95rem;color:var(--text)}
.related-card .rc-desc{font-size:12px;color:var(--text-dim);line-height:1.5}
.related-card .rc-ext{font-size:10px;color:var(--text-muted);font-weight:600;letter-spacing:0.4px;text-transform:uppercase;margin-top:2px}

/* Utility */
.container{max-width:1200px;margin:0 auto;padding:0 24px;position:relative;z-index:1}
.text-center{text-align:center}
.mt-40{margin-top:40px}
.mb-40{margin-bottom:40px}

/* Generator shared layout */
.gen-main{max-width:1240px;margin:0 auto;padding:24px 24px 60px;display:grid;grid-template-columns:340px 1fr;gap:22px;position:relative;z-index:1}
@media(max-width:1000px){.gen-main{grid-template-columns:1fr;max-width:760px}}
.gen-panel{padding:0;align-self:start;position:sticky;top:84px;max-height:calc(100vh - 100px);overflow-y:auto;scrollbar-width:thin;scrollbar-color:var(--border) transparent}
.gen-panel::-webkit-scrollbar{width:5px}
.gen-panel::-webkit-scrollbar-thumb{background:var(--border);border-radius:5px}
@media(max-width:1000px){.gen-panel{position:static;max-height:none}}
.panel-header{display:flex;align-items:center;gap:8px;padding:16px 18px;border-bottom:1px solid var(--border);font-size:0.72rem;font-weight:800;color:var(--text-dim);letter-spacing:1.4px;text-transform:uppercase}
.panel-body{padding:18px}
.field{margin-bottom:14px}
.field label{display:block;font-size:10px;color:var(--text-dim);font-weight:700;margin-bottom:6px;letter-spacing:0.5px;text-transform:uppercase}
.field input[type="text"],.field input[type="number"],.field select,.field textarea{
  width:100%;padding:10px 12px;background:var(--glass);border:1px solid var(--border);border-radius:var(--r-sm);
  color:var(--text);font-size:13px;font-family:inherit;transition:border-color .15s,background .15s;outline:none;
}
.field input:focus,.field select:focus,.field textarea:focus{border-color:var(--accent);background:var(--glass-hover)}
.field select{cursor:pointer;appearance:none;-webkit-appearance:none;background-image:url("data:image/svg+xml;utf8,<svg xmlns='http://www.w3.org/2000/svg' width='12' height='12' viewBox='0 0 24 24' fill='none' stroke='%2394a3b8' stroke-width='2'><path d='M6 9l6 6 6-6'/></svg>");background-repeat:no-repeat;background-position:right 10px center;padding-right:32px}
.field select option{background:#0a1422;color:var(--text)}
.field input[type="text"]{font-size:13px}
.chk{display:flex;align-items:center;gap:8px;padding:8px 10px;background:var(--glass);border:1px solid var(--border);border-radius:var(--r-sm);font-size:12px;cursor:pointer;font-weight:500;transition:all .15s;margin-bottom:6px;color:var(--text-dim)}
.chk:has(input:checked){background:rgba(6,182,212,0.1);border-color:var(--accent);color:#a5f3fc}
.chk input{accent-color:var(--accent);width:14px;height:14px;cursor:pointer;margin:0;flex-shrink:0}
.field-section{margin-bottom:18px;padding-bottom:14px;border-bottom:1px dashed var(--border)}
.field-section:last-child{border-bottom:none;padding-bottom:0;margin-bottom:0}
.field-section-title{font-size:10px;font-weight:800;color:var(--accent);letter-spacing:1.2px;text-transform:uppercase;margin-bottom:10px;display:flex;align-items:center;gap:6px}
.field-section-title::before{content:'';width:3px;height:12px;background:var(--grad);border-radius:2px}
.pill-grid{display:flex;flex-wrap:wrap;gap:6px}
.pill{display:inline-flex;align-items:center;gap:6px;padding:7px 12px;background:var(--glass);border:1px solid var(--border);border-radius:99px;font-size:12px;cursor:pointer;font-weight:600;transition:all .15s;color:var(--text-dim);user-select:none}
.pill:hover{border-color:var(--border-strong);color:var(--text)}
.pill.sel{background:rgba(6,182,212,0.12);border-color:var(--accent);color:#a5f3fc}
.pill.sel::before{content:'\\2713 ';font-weight:900}
.out-head{display:flex;align-items:center;justify-content:space-between;gap:12px;flex-wrap:wrap;margin-bottom:14px}
.out-head h2{font-size:1.2rem;font-weight:800}
.out-toolbar{display:flex;gap:8px;flex-wrap:wrap}
.code-output{width:100%;height:540px;padding:18px;background:var(--bg-deep);border:1px solid var(--border);border-radius:var(--r-md);color:#bae6fd;font-family:'JetBrains Mono','SF Mono',monospace;font-size:12px;line-height:1.6;resize:vertical;outline:none;white-space:pre;tab-size:2}
.code-output:focus{border-color:var(--accent)}
.toast{position:fixed;bottom:30px;left:50%;transform:translateX(-50%) translateY(20px);background:var(--surface);backdrop-filter:blur(20px);border:1px solid var(--border-strong);padding:12px 24px;border-radius:12px;color:var(--text);font-size:13px;font-weight:600;z-index:999;opacity:0;transition:all .3s;pointer-events:none}
.toast.show{opacity:1;transform:translateX(-50%) translateY(0)}
.toast.error{border-color:var(--error);background:rgba(239,68,68,0.15)}
.toast.success{border-color:var(--success);background:rgba(16,185,129,0.15)}

/* Article / SEO content */
.article{max-width:880px;margin:0 auto;padding:20px 24px 40px;position:relative;z-index:1;color:var(--text-dim);line-height:1.8;font-size:15px}
.article h2{font-size:1.5rem;font-weight:800;color:var(--text);margin:34px 0 12px;letter-spacing:-0.01em}
.article h3{font-size:1.15rem;font-weight:700;color:var(--text);margin:24px 0 8px}
.article p{margin-bottom:14px}
.article ul,.article ol{margin:12px 0 16px;padding-left:24px}
.article li{margin-bottom:7px}
.article strong{color:var(--text)}
.article code{font-size:0.86em}
.article table{width:100%;border-collapse:collapse;font-size:0.9rem;margin:16px 0;display:block;overflow-x:auto}
.article th{text-align:left;padding:10px 12px;color:var(--text);font-weight:800;border-bottom:1px solid var(--border-strong)}
.article td{padding:9px 12px;border-bottom:1px solid var(--border)}
.faq-list{max-width:880px;margin:0 auto;display:flex;flex-direction:column;gap:12px;padding:0 24px}
.faq-item{padding:18px 22px;cursor:pointer}
.faq-q{display:flex;align-items:center;justify-content:space-between;font-weight:700;font-size:0.95rem;color:var(--text)}
.faq-q .chev{color:var(--accent);transition:transform .2s;font-size:1.1rem}
.faq-item.open .chev{transform:rotate(45deg)}
.faq-a{display:none;margin-top:12px;padding-top:12px;border-top:1px solid var(--border);color:var(--text-dim);font-size:13.5px;line-height:1.7}
.faq-item.open .faq-a{display:block}
.section{padding:44px 24px;position:relative;z-index:1;max-width:1100px;margin:0 auto}
.section-title{text-align:center;margin-bottom:30px}
.section-title h2{font-size:clamp(1.5rem,3vw,2.1rem);font-weight:900;letter-spacing:-0.02em;margin-bottom:10px}
.section-title h2 .grad{background:var(--grad-text);-webkit-background-clip:text;-webkit-text-fill-color:transparent}
.section-title p{color:var(--text-dim);font-size:14px;max-width:600px;margin:0 auto}

@media(max-width:640px){
  nav.topnav{padding:0 16px}
  .nav-links a:not(.nav-cta){display:none}
  .hero{padding:40px 16px 20px}
  .container{padding:0 16px}
}
</style>`;
}

export function getSharedNav(activePath = '/') {
  const links = [
    { href: '/', label: 'Home' },
    { href: '/gitignore-generator', label: '.gitignore' },
    { href: '/dockerfile-generator', label: 'Dockerfile' },
    { href: '/htaccess-generator', label: '.htaccess' },
  ];
  return `<nav class="topnav">
  <a href="/" class="brand">
    <div class="logo-box">&lt;/&gt;</div>
    <span>devtools.hjlabs.in</span>
  </a>
  <div class="nav-links">
    ${links.map(l => `<a href="${l.href}" class="${l.href === activePath ? 'active' : ''}">${l.label}</a>`).join('')}
    <a href="/gitignore-generator" class="nav-cta">Generate &rarr;</a>
  </div>
</nav>`;
}

/**
 * Visible breadcrumb (Home / {Tool}). Pairs with the BreadcrumbList JSON-LD
 * already embedded on each tool page. `current` is the tool's display label.
 */
export function getBreadcrumb(current) {
  return `<nav class="breadcrumb" aria-label="Breadcrumb">
  <ol>
    <li><a href="/">Home</a></li>
    <li class="sep" aria-hidden="true">/</li>
    <li aria-current="page">${current}</li>
  </ol>
</nav>`;
}

/**
 * "Related tools" section shown before the footer. Links the other in-hub
 * generators plus 2-3 sibling subdomains. `currentPath` omits the current tool.
 */
export function getRelatedTools(currentPath = '') {
  const inHub = [
    { href: '/gitignore-generator', icon: '&#128193;', name: '.gitignore Generator', desc: 'Combine 550+ official GitHub templates into one clean .gitignore.', ext: false },
    { href: '/dockerfile-generator', icon: '&#128011;', name: 'Dockerfile Generator', desc: 'Optimized multi-stage Dockerfiles with layer caching & non-root user.', ext: false },
    { href: '/htaccess-generator', icon: '&#9881;', name: '.htaccess Generator', desc: 'Apache rules: force HTTPS, redirects, gzip, caching & security headers.', ext: false },
  ].filter(t => t.href !== currentPath);

  const siblings = [
    { href: 'https://fmt.hjlabs.in', icon: '&#123;&#125;', name: 'JSON & Dev Tools', desc: 'JSON formatter, JWT decoder, Base64, regex tester & 11 more.', ext: true },
    { href: 'https://calc.hjlabs.in', icon: '&#129518;', name: 'Developer Calculators', desc: 'Color, unit, percentage, hash & number-base converters.', ext: true },
  ];

  const cards = inHub.concat(siblings).map(t => `<a href="${t.href}" class="related-card glass"${t.ext ? ' target="_blank" rel="noopener"' : ''}>
      <div class="rc-top"><span class="rc-ic">${t.icon}</span><span class="rc-name">${t.name}</span></div>
      <span class="rc-desc">${t.desc}</span>
      ${t.ext ? '<span class="rc-ext">hjLabs sister tool &nearr;</span>' : ''}
    </a>`).join('');

  return `<section class="related">
  <h2>Related <span class="grad">developer tools</span></h2>
  <p class="sub">More free, in-browser generators &mdash; no signup, nothing uploaded.</p>
  <div class="related-grid">${cards}</div>
</section>`;
}

export function getSharedFooter() {
  return `<footer class="seo">
  <div class="text-center">
    <h2>DevTools &mdash; Config File Generators for Developers</h2>
    <p>Free online <strong>config file generators</strong>: build a combined <strong>.gitignore</strong> from 550+ official GitHub templates, generate an optimized multi-stage <strong>Dockerfile</strong> for Node, Python, Go, Rust, Java and more, and assemble a production <strong>.htaccess</strong> with HTTPS redirects, gzip, browser caching and security headers. 100% client-side &mdash; nothing is uploaded, everything runs in your browser.</p>
    <div class="seo-keywords">
      <span>gitignore generator</span>
      <span>dockerfile generator</span>
      <span>htaccess generator</span>
      <span>create gitignore file</span>
      <span>generate dockerfile online</span>
      <span>htaccess redirect generator</span>
      <span>gitignore template</span>
      <span>multi-stage dockerfile</span>
      <span>htaccess rewrite rules</span>
      <span>node dockerfile</span>
      <span>python dockerfile</span>
      <span>force https htaccess</span>
      <span>gzip compression htaccess</span>
      <span>browser caching htaccess</span>
      <span>docker best practices</span>
    </div>
  </div>
  <div class="seo-footer-links" aria-label="All hjLabs tools">
    <a href="https://hjlabs.in">hjLabs Home</a>
    <a href="https://og.hjlabs.in">OG &amp; Favicon Generator</a>
    <a href="https://fmt.hjlabs.in">JSON &amp; Dev Tools</a>
    <a href="https://enhance.hjlabs.in">AI Image Enhancer</a>
    <a href="https://compliance.hjlabs.in">DPDPA Compliance</a>
    <a href="https://pixel.hjlabs.in">Image to C++</a>
    <a href="https://calc.hjlabs.in">Developer Calculators</a>
    <a href="https://time.hjlabs.in">Time &amp; Cron Tools</a>
    <a href="https://seo.hjlabs.in">SEO Tools</a>
    <a href="https://schema.hjlabs.in">Schema Generator</a>
    <a href="https://devtools.hjlabs.in" aria-current="page" style="color:var(--accent)">Config Generators</a>
    <a href="https://aitools.hjlabs.in">AI Web Tools</a>
    <a href="https://hjlabs.in/AIML/" target="_blank" rel="noopener" title="AI/ML consulting services">AI/ML Services</a>
    <a href="https://github.com/hemangjoshi37a" target="_blank" rel="noopener" title="View on GitHub"><svg width="12" height="12" viewBox="0 0 24 24" fill="currentColor" style="vertical-align:middle;margin-right:4px"><path d="M12 0c-6.626 0-12 5.373-12 12 0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23.957-.266 1.983-.399 3.003-.404 1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576 4.765-1.589 8.199-6.086 8.199-11.386 0-6.627-5.373-12-12-12z"/></svg>GitHub</a>
  </div>
  <p class="seo-copy">&copy; ${new Date().getFullYear()} hjLabs.in &mdash; Free developer config generators. Built on Cloudflare's global edge.</p>
</footer>`;
}

/** Shared toast + copy/download script used by all generator pages */
export function getGeneratorScript() {
  return `
function showToast(msg, type){
  var t=document.getElementById('toast');
  t.textContent=msg; t.className='toast show '+(type||'');
  setTimeout(function(){t.className='toast '+(type||'');},2400);
}
function copyOutput(){
  var ta=document.getElementById('code-output');
  if(!ta.value){showToast('Nothing to copy yet','error');return;}
  navigator.clipboard.writeText(ta.value).then(function(){
    var b=document.getElementById('copy-btn');
    var o=b.innerHTML; b.innerHTML='\\u2713 Copied!';
    setTimeout(function(){b.innerHTML=o;},1800);
    showToast('Copied to clipboard','success');
  });
}
function downloadOutput(filename){
  var ta=document.getElementById('code-output');
  if(!ta.value){showToast('Generate something first','error');return;}
  var blob=new Blob([ta.value],{type:'text/plain'});
  var a=document.createElement('a');
  a.href=URL.createObjectURL(blob); a.download=filename; a.click();
  URL.revokeObjectURL(a.href);
  showToast('Downloaded '+filename,'success');
}
function toggleFaq(el){el.classList.toggle('open');}
`;
}
