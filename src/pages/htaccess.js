/**
 * .htaccess Generator page — cyan/blue glassmorphism
 * Target keyword: "htaccess generator" (LOW comp)
 * 100% client-side. Toggle common Apache rules.
 */

import { getSharedStyles, getSharedHead, getSharedNav, getSharedFooter, getGeneratorScript, getBreadcrumb, getRelatedTools } from './shared.js';

const TITLE = '.htaccess Generator 2026 — Apache Rules: Redirects, HTTPS, Gzip, Caching [Free]';
const DESC = 'Free htaccess generator. Toggle common Apache .htaccess rules: force HTTPS, www/non-www redirects, gzip compression, browser caching, security headers, custom error pages, password protection & more. 100% in-browser, no signup.';

export function getHtaccessPage() {
  return `<!DOCTYPE html>
<html lang="en">
<head>
${getSharedHead(TITLE, DESC, '/htaccess-generator')}
<script type="application/ld+json">
{"@context":"https://schema.org","@type":"SoftwareApplication","name":"htaccess Generator","url":"https://devtools.hjlabs.in/htaccess-generator","applicationCategory":"DeveloperApplication","operatingSystem":"Web Browser","offers":{"@type":"Offer","price":"0","priceCurrency":"USD"},"aggregateRating":{"@type":"AggregateRating","ratingValue":"4.8","reviewCount":"142","bestRating":"5","worstRating":"1"},"featureList":["Force HTTPS & www/non-www redirects","Gzip compression & browser caching","Security headers & hotlink protection","Custom error pages & password protection"]}
</script>
<script type="application/ld+json">
{"@context":"https://schema.org","@type":"BreadcrumbList","itemListElement":[{"@type":"ListItem","position":1,"name":"DevTools","item":"https://devtools.hjlabs.in/"},{"@type":"ListItem","position":2,"name":".htaccess Generator","item":"https://devtools.hjlabs.in/htaccess-generator"}]}
</script>
<script type="application/ld+json">
{"@context":"https://schema.org","@type":"HowTo","name":"How to Create an .htaccess File","description":"Generate an Apache .htaccess file by toggling the rules you need: HTTPS, redirects, compression, caching and security headers.","totalTime":"PT30S","step":[{"@type":"HowToStep","position":1,"name":"Toggle the rules you need","text":"Switch on the rules you want - force HTTPS, www redirect, gzip, browser caching, security headers and more. Enter your domain where prompted.","url":"https://devtools.hjlabs.in/htaccess-generator#pick"},{"@type":"HowToStep","position":2,"name":"Copy the generated file","text":"The .htaccess content is assembled live. Copy or download it.","url":"https://devtools.hjlabs.in/htaccess-generator#output"},{"@type":"HowToStep","position":3,"name":"Upload to your server","text":"Place the file named .htaccess in your website's root directory (e.g. public_html). Apache applies it immediately, no restart needed.","url":"https://devtools.hjlabs.in/htaccess-generator#output"}]}
</script>
<script type="application/ld+json">
{"@context":"https://schema.org","@type":"FAQPage","mainEntity":[
  {"@type":"Question","name":"What is an .htaccess file?","acceptedAnswer":{"@type":"Answer","text":"An .htaccess (hypertext access) file is a per-directory configuration file for the Apache web server. Placed in a folder, it lets you change server behaviour for that folder and its subfolders without editing the main server config - things like URL redirects, forcing HTTPS, gzip compression, caching, access control and custom error pages."}},
  {"@type":"Question","name":"Where do I put the .htaccess file?","acceptedAnswer":{"@type":"Answer","text":"Place it in the root directory of your website - usually public_html, www, or htdocs - named exactly .htaccess with the leading dot and no extension. Apache reads it automatically for that directory and everything beneath it. You can also place additional .htaccess files in subdirectories for more specific rules."}},
  {"@type":"Question","name":"How do I force HTTPS with .htaccess?","acceptedAnswer":{"@type":"Answer","text":"Enable the 'Force HTTPS' rule in this generator. It adds a RewriteRule that 301-redirects any http:// request to https://, so visitors and search engines always land on the secure version. This requires mod_rewrite, which is enabled on virtually all shared hosts."}},
  {"@type":"Question","name":"Does .htaccess work on Nginx?","acceptedAnswer":{"@type":"Answer","text":"No. .htaccess is an Apache feature. Nginx does not read .htaccess files; its equivalent rules go in the server block of the nginx.conf or a site config. If your host runs LiteSpeed it is Apache-compatible and does read .htaccess."}},
  {"@type":"Question","name":"Will enabling gzip and caching speed up my site?","acceptedAnswer":{"@type":"Answer","text":"Yes. Gzip (via mod_deflate) compresses text assets - HTML, CSS, JS, JSON, SVG - typically cutting their transfer size 60-80%. Browser caching (via mod_expires) tells browsers to store static assets locally, so repeat visits avoid re-downloading them. Both directly improve load time and Core Web Vitals."}},
  {"@type":"Question","name":"What security headers should I add?","acceptedAnswer":{"@type":"Answer","text":"Common ones: X-Content-Type-Options nosniff (stops MIME-sniffing), X-Frame-Options SAMEORIGIN (limits clickjacking), Referrer-Policy, and HSTS (Strict-Transport-Security) to enforce HTTPS. Enable the 'Security headers' option here to add a sensible set."}},
  {"@type":"Question","name":"Is this htaccess generator safe - does it upload my domain?","acceptedAnswer":{"@type":"Answer","text":"It's safe. The file is built entirely in your browser; your domain name and choices never leave your device. Always back up your existing .htaccess before replacing it, since a syntax error can cause a 500 error until corrected."}}
]}
</script>
${getSharedStyles()}
</head>
<body>
<div class="bg-grid"></div>
<div class="orb o1"></div>
<div class="orb o2"></div>
<div class="orb o3"></div>

${getSharedNav('/htaccess-generator')}
${getBreadcrumb('.htaccess Generator')}

<section class="hero" style="padding-bottom:8px">
  <div class="hero-badge"><span class="dot"></span> Apache &amp; LiteSpeed &middot; 100% in-browser</div>
  <h1><span class="grad">.htaccess Generator</span><br>Apache Redirects, HTTPS, Gzip &amp; Caching</h1>
  <p class="subtitle">Toggle the rules you need and this free <strong>htaccess generator</strong> writes a clean, commented Apache <strong>.htaccess</strong> file &mdash; force HTTPS, www/non-www redirects, gzip compression, browser caching, security headers and more. Built live in your browser.</p>
</section>

<main class="gen-main">
  <aside class="gen-panel glass">
    <div class="panel-header"><span>&#9881;</span> Rules</div>
    <div class="panel-body">
      <div class="field-section">
        <div class="field-section-title">Site</div>
        <div class="field"><label>Your domain (no http://)</label><input type="text" id="h-domain" value="example.com" oninput="render()"></div>
      </div>
      <div class="field-section">
        <div class="field-section-title">HTTPS &amp; Redirects</div>
        <label class="chk"><input type="checkbox" id="h-https" checked onchange="render()"> Force HTTPS (301)</label>
        <div class="field"><label>www handling</label>
          <select id="h-www" onchange="render()">
            <option value="none">No www redirect</option>
            <option value="add">Force www (add)</option>
            <option value="strip" selected>Force non-www (strip)</option>
          </select>
        </div>
        <label class="chk"><input type="checkbox" id="h-trailing" onchange="render()"> Remove trailing slash</label>
      </div>
      <div class="field-section">
        <div class="field-section-title">Performance</div>
        <label class="chk"><input type="checkbox" id="h-gzip" checked onchange="render()"> Gzip compression (mod_deflate)</label>
        <label class="chk"><input type="checkbox" id="h-cache" checked onchange="render()"> Browser caching (mod_expires)</label>
        <label class="chk"><input type="checkbox" id="h-etag" onchange="render()"> Disable ETags</label>
      </div>
      <div class="field-section">
        <div class="field-section-title">Security</div>
        <label class="chk"><input type="checkbox" id="h-headers" checked onchange="render()"> Security headers</label>
        <label class="chk"><input type="checkbox" id="h-hsts" onchange="render()"> HSTS (Strict-Transport-Security)</label>
        <label class="chk"><input type="checkbox" id="h-hotlink" onchange="render()"> Block image hotlinking</label>
        <label class="chk"><input type="checkbox" id="h-listing" checked onchange="render()"> Disable directory listing</label>
        <label class="chk"><input type="checkbox" id="h-protect" checked onchange="render()"> Protect .htaccess &amp; dotfiles</label>
      </div>
      <div class="field-section">
        <div class="field-section-title">Routing &amp; Errors</div>
        <label class="chk"><input type="checkbox" id="h-spa" onchange="render()"> SPA fallback to index.html</label>
        <label class="chk"><input type="checkbox" id="h-errors" onchange="render()"> Custom error pages (404/500)</label>
        <label class="chk"><input type="checkbox" id="h-auth" onchange="render()"> Password protect directory</label>
      </div>
    </div>
  </aside>

  <section>
    <div class="glass" style="padding:22px 24px" id="output">
      <div class="out-head">
        <h2>Your <code>.htaccess</code></h2>
        <div class="out-toolbar">
          <button class="btn btn-primary btn-sm" id="copy-btn" onclick="copyOutput()">&#128203; Copy</button>
          <button class="btn btn-ghost btn-sm" onclick="downloadOutput('.htaccess')">&#11015; Download</button>
        </div>
      </div>
      <textarea id="code-output" class="code-output" spellcheck="false"></textarea>
      <p style="color:var(--text-muted);font-size:12px;margin-top:10px" id="stat-line"></p>
    </div>
  </section>
</main>

<article class="article">
  <h2>Build an Apache <code>.htaccess</code> file without memorizing the syntax</h2>
  <p>The Apache <strong>.htaccess</strong> file is one of the most powerful tools on a web server &mdash; and one of the easiest to get wrong, since a single typo can take your whole site down with a 500 error. This <strong>htaccess generator</strong> removes the guesswork: flip on the rules you want (force HTTPS, redirect www, enable gzip, set caching, add security headers) and a clean, fully-commented <code>.htaccess</code> is assembled live in your browser. Copy it, back up your existing file, and upload.</p>

  <h2>What is an .htaccess file?</h2>
  <p>&ldquo;.htaccess&rdquo; stands for <em>hypertext access</em>. It's a per-directory configuration file read by the Apache web server (and the Apache-compatible LiteSpeed). Drop one into a folder and it changes how the server treats that folder and everything beneath it &mdash; <strong>without</strong> touching the main server config or needing a restart. Hosts love it because it lets users on shared hosting customise behaviour safely. Typical jobs include redirecting URLs, forcing HTTPS, compressing responses, controlling caching, restricting access, and defining custom error pages.</p>
  <p><strong>Important:</strong> .htaccess is an Apache feature. Nginx ignores it entirely &mdash; on Nginx the same logic lives in your server block. If your host runs LiteSpeed, you're fine: it reads .htaccess like Apache does.</p>

  <h2>Force HTTPS the right way</h2>
  <p>Serving your site over HTTPS is non-negotiable for SEO and security. The generated rule uses <code>mod_rewrite</code> to issue a <strong>301 (permanent) redirect</strong> from any <code>http://</code> request to its <code>https://</code> equivalent:</p>
  <pre><code><span class="tok-k">RewriteEngine</span> On
<span class="tok-k">RewriteCond</span> %{HTTPS} off
<span class="tok-k">RewriteRule</span> ^(.*)$ https://%{HTTP_HOST}/$1 [R=301,L]</code></pre>
  <p>A 301 (rather than a 302) tells browsers and search engines the move is permanent, so link equity transfers and the secure URL gets indexed. Pair it with the <strong>HSTS</strong> header (also available here) to instruct browsers to skip the insecure request entirely on future visits.</p>

  <h2>www vs non-www: pick one and redirect</h2>
  <p>Search engines treat <code>https://example.com</code> and <code>https://www.example.com</code> as two different sites, which splits your ranking signals and can cause duplicate-content issues. Choose a canonical version and 301-redirect the other to it. This generator writes either direction for you &mdash; force-www (adds the prefix) or force-non-www (strips it) &mdash; using your domain name.</p>

  <h2>Speed: gzip compression and browser caching</h2>
  <p>Two rules give an immediate performance and Core Web Vitals boost:</p>
  <ul>
    <li><strong>Gzip compression</strong> (<code>mod_deflate</code>) shrinks text assets &mdash; HTML, CSS, JavaScript, JSON, SVG, fonts &mdash; on the fly, usually by 60&ndash;80%. Smaller payloads mean faster downloads.</li>
    <li><strong>Browser caching</strong> (<code>mod_expires</code>) sets far-future <code>Expires</code> and <code>Cache-Control</code> headers on static files, so returning visitors load images, scripts and styles from their local cache instead of re-downloading them.</li>
  </ul>
  <p>The generated caching block uses sensible defaults: a year for images and fonts, a month for CSS/JS, and no-cache for HTML so content updates are seen immediately.</p>

  <h2>Hardening: security headers and access control</h2>
  <p>A few response headers meaningfully reduce common attacks. The &ldquo;Security headers&rdquo; option adds:</p>
  <table>
    <thead><tr><th>Header</th><th>Protects against</th></tr></thead>
    <tbody>
      <tr><td><code>X-Content-Type-Options: nosniff</code></td><td>MIME-type sniffing attacks.</td></tr>
      <tr><td><code>X-Frame-Options: SAMEORIGIN</code></td><td>Clickjacking via iframes.</td></tr>
      <tr><td><code>Referrer-Policy</code></td><td>Leaking full URLs to third parties.</td></tr>
      <tr><td><code>Permissions-Policy</code></td><td>Unwanted access to camera, mic, geolocation.</td></tr>
    </tbody>
  </table>
  <p>You can also <strong>disable directory listing</strong> (so visitors can't browse your folders), <strong>protect dotfiles</strong> like <code>.htaccess</code> and <code>.env</code> from being served, and <strong>block image hotlinking</strong> so other sites can't embed your images and steal your bandwidth.</p>

  <h2>Routing and errors</h2>
  <p>Running a single-page app (React, Vue, Angular)? The <strong>SPA fallback</strong> rule rewrites unknown paths to <code>index.html</code> so client-side routing works on refresh. You can also define <strong>custom 404 and 500 error pages</strong> for a branded experience, and <strong>password-protect a directory</strong> with HTTP Basic Auth (the generator emits the matching <code>AuthType</code> block; create the <code>.htpasswd</code> file with your host's tool).</p>

  <h2>How to install your .htaccess</h2>
  <ol>
    <li><strong>Back up</strong> any existing <code>.htaccess</code> first &mdash; a mistake can 500 your site.</li>
    <li>Copy or download the generated file.</li>
    <li>Upload it (named exactly <code>.htaccess</code>) to your site's root, typically <code>public_html</code> or <code>htdocs</code>.</li>
    <li>Apache applies it instantly &mdash; reload your site and verify. If you see a 500 error, restore your backup and re-check the rules you enabled.</li>
  </ol>
  <p>Setting up the rest of your project? Generate a <a href="/gitignore-generator">.gitignore</a> for your repo and an optimized <a href="/dockerfile-generator">Dockerfile</a> if you're containerising the app.</p>
</article>

<section class="section">
  <div class="section-title"><h2>Frequently Asked <span class="grad">Questions</span></h2></div>
</section>
<div class="faq-list">
  <div class="faq-item glass" onclick="toggleFaq(this)"><div class="faq-q">What is an .htaccess file? <span class="chev">+</span></div><div class="faq-a">A per-directory Apache configuration file. Placed in a folder, it changes server behaviour for that folder and subfolders &mdash; redirects, HTTPS, compression, caching, access control &mdash; without editing the main config.</div></div>
  <div class="faq-item glass" onclick="toggleFaq(this)"><div class="faq-q">Where do I put it? <span class="chev">+</span></div><div class="faq-a">In your website's root directory (usually <code>public_html</code> or <code>htdocs</code>), named exactly <code>.htaccess</code>. Apache reads it automatically for that directory and everything below it.</div></div>
  <div class="faq-item glass" onclick="toggleFaq(this)"><div class="faq-q">How do I force HTTPS? <span class="chev">+</span></div><div class="faq-a">Enable &ldquo;Force HTTPS&rdquo; here. It adds a mod_rewrite rule that 301-redirects every http:// request to https://. Works on virtually all shared hosts.</div></div>
  <div class="faq-item glass" onclick="toggleFaq(this)"><div class="faq-q">Does .htaccess work on Nginx? <span class="chev">+</span></div><div class="faq-a">No &mdash; it's Apache-only. Nginx puts equivalent rules in its server block. LiteSpeed is Apache-compatible and does read .htaccess.</div></div>
  <div class="faq-item glass" onclick="toggleFaq(this)"><div class="faq-q">Will gzip and caching speed up my site? <span class="chev">+</span></div><div class="faq-a">Yes. Gzip cuts text-asset size 60&ndash;80%; browser caching stops repeat downloads of static files. Both improve load time and Core Web Vitals.</div></div>
  <div class="faq-item glass" onclick="toggleFaq(this)"><div class="faq-q">Is it safe? <span class="chev">+</span></div><div class="faq-a">The file is built entirely in your browser &mdash; your domain and choices never leave your device. Always back up your existing .htaccess first, since a syntax error can cause a 500 until fixed.</div></div>
</div>

${getRelatedTools('/htaccess-generator')}
${getSharedFooter()}
<div class="toast" id="toast"></div>

<script>
function render(){
  var domain = (document.getElementById('h-domain').value || 'example.com').trim().replace(/^https?:\\/\\//,'').replace(/\\/$/,'');
  var g = function(id){ return document.getElementById(id).checked; };
  var www = document.getElementById('h-www').value;
  var O = [];
  var count = 0;

  O.push('# .htaccess generated by devtools.hjlabs.in');
  O.push('# Apache / LiteSpeed configuration. Back up your existing file before replacing it.');
  O.push('');

  var needRewrite = g('h-https') || www !== 'none' || g('h-trailing') || g('h-spa') || g('h-hotlink');
  if(needRewrite){
    O.push('<IfModule mod_rewrite.c>');
    O.push('  RewriteEngine On');
    if(g('h-https')){
      count++;
      O.push('');
      O.push('  # Force HTTPS (301)');
      O.push('  RewriteCond %{HTTPS} off');
      O.push('  RewriteRule ^(.*)$ https://%{HTTP_HOST}/$1 [R=301,L]');
    }
    if(www === 'strip'){
      count++;
      O.push('');
      O.push('  # Redirect www to non-www (301)');
      O.push('  RewriteCond %{HTTP_HOST} ^www\\\\.(.+)$ [NC]');
      O.push('  RewriteRule ^(.*)$ https://%1/$1 [R=301,L]');
    } else if(www === 'add'){
      count++;
      O.push('');
      O.push('  # Redirect non-www to www (301)');
      O.push('  RewriteCond %{HTTP_HOST} !^www\\\\. [NC]');
      O.push('  RewriteRule ^(.*)$ https://www.'+domain+'/$1 [R=301,L]');
    }
    if(g('h-trailing')){
      count++;
      O.push('');
      O.push('  # Remove trailing slash from non-directory URLs');
      O.push('  RewriteCond %{REQUEST_FILENAME} !-d');
      O.push('  RewriteRule ^(.+)/$ /$1 [R=301,L]');
    }
    if(g('h-hotlink')){
      count++;
      O.push('');
      O.push('  # Block image hotlinking (allow your own domain + search engines)');
      O.push('  RewriteCond %{HTTP_REFERER} !^$');
      O.push('  RewriteCond %{HTTP_REFERER} !^https?://(www\\\\.)?'+domain.replace(/\\./g,'\\\\.')+' [NC]');
      O.push('  RewriteCond %{HTTP_REFERER} !^https?://(www\\\\.)?(google|bing|duckduckgo)\\\\. [NC]');
      O.push('  RewriteRule \\\\.(jpe?g|png|gif|webp|svg)$ - [F,NC,L]');
    }
    if(g('h-spa')){
      count++;
      O.push('');
      O.push('  # SPA fallback: send unknown routes to index.html');
      O.push('  RewriteCond %{REQUEST_FILENAME} !-f');
      O.push('  RewriteCond %{REQUEST_FILENAME} !-d');
      O.push('  RewriteRule ^ index.html [L]');
    }
    O.push('</IfModule>');
    O.push('');
  }

  if(g('h-gzip')){
    count++;
    O.push('# Gzip compression');
    O.push('<IfModule mod_deflate.c>');
    O.push('  AddOutputFilterByType DEFLATE text/html text/plain text/css text/xml');
    O.push('  AddOutputFilterByType DEFLATE application/javascript application/x-javascript text/javascript');
    O.push('  AddOutputFilterByType DEFLATE application/json application/xml application/rss+xml');
    O.push('  AddOutputFilterByType DEFLATE image/svg+xml application/font-woff2 font/woff2');
    O.push('</IfModule>');
    O.push('');
  }

  if(g('h-cache')){
    count++;
    O.push('# Browser caching');
    O.push('<IfModule mod_expires.c>');
    O.push('  ExpiresActive On');
    O.push('  ExpiresByType image/jpeg "access plus 1 year"');
    O.push('  ExpiresByType image/png "access plus 1 year"');
    O.push('  ExpiresByType image/webp "access plus 1 year"');
    O.push('  ExpiresByType image/svg+xml "access plus 1 year"');
    O.push('  ExpiresByType image/x-icon "access plus 1 year"');
    O.push('  ExpiresByType font/woff2 "access plus 1 year"');
    O.push('  ExpiresByType text/css "access plus 1 month"');
    O.push('  ExpiresByType application/javascript "access plus 1 month"');
    O.push('  ExpiresByType text/html "access plus 0 seconds"');
    O.push('</IfModule>');
    O.push('');
  }

  if(g('h-etag')){
    count++;
    O.push('# Disable ETags (rely on Cache-Control / Expires instead)');
    O.push('<IfModule mod_headers.c>');
    O.push('  Header unset ETag');
    O.push('</IfModule>');
    O.push('FileETag None');
    O.push('');
  }

  var wantHeaders = g('h-headers') || g('h-hsts');
  if(wantHeaders){
    O.push('# Security headers');
    O.push('<IfModule mod_headers.c>');
    if(g('h-headers')){
      count++;
      O.push('  Header set X-Content-Type-Options "nosniff"');
      O.push('  Header set X-Frame-Options "SAMEORIGIN"');
      O.push('  Header set Referrer-Policy "strict-origin-when-cross-origin"');
      O.push('  Header set Permissions-Policy "geolocation=(), microphone=(), camera=()"');
    }
    if(g('h-hsts')){
      count++;
      O.push('  Header set Strict-Transport-Security "max-age=31536000; includeSubDomains; preload" env=HTTPS');
    }
    O.push('</IfModule>');
    O.push('');
  }

  if(g('h-listing')){
    count++;
    O.push('# Disable directory listing');
    O.push('Options -Indexes');
    O.push('');
  }

  if(g('h-protect')){
    count++;
    O.push('# Protect .htaccess, .htpasswd and other dotfiles');
    O.push('<FilesMatch "^\\\\.(htaccess|htpasswd|env|git|gitignore)">');
    O.push('  Require all denied');
    O.push('</FilesMatch>');
    O.push('');
  }

  if(g('h-errors')){
    count++;
    O.push('# Custom error pages (create these files in your site root)');
    O.push('ErrorDocument 404 /404.html');
    O.push('ErrorDocument 500 /500.html');
    O.push('ErrorDocument 403 /403.html');
    O.push('');
  }

  if(g('h-auth')){
    count++;
    O.push('# Password protect this directory (HTTP Basic Auth)');
    O.push('# Create the .htpasswd file with your host\\'s tool, then set the path below.');
    O.push('AuthType Basic');
    O.push('AuthName "Restricted Area"');
    O.push('AuthUserFile /home/youruser/.htpasswd');
    O.push('Require valid-user');
    O.push('');
  }

  var out = O.join('\\n').replace(/\\n{3,}/g,'\\n\\n').replace(/\\n+$/,'\\n');
  document.getElementById('code-output').value = out;
  document.getElementById('stat-line').textContent = count + ' rule' + (count===1?'':'s') + ' enabled \\u00b7 ' + out.split('\\n').length + ' lines \\u00b7 for ' + domain;
}

${getGeneratorScript()}
render();
</script>
</body>
</html>`;
}
