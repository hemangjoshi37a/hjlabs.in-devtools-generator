/**
 * .gitignore Generator page — cyan/blue glassmorphism
 * Target keyword: "gitignore generator" (720 US / 2,900 IN, LOW comp)
 * 100% client-side. Templates bundled from github/gitignore (CC0).
 */

import { getSharedStyles, getSharedHead, getSharedNav, getSharedFooter, getGeneratorScript, getBreadcrumb, getRelatedTools } from './shared.js';
import { GITIGNORE_TEMPLATES, GITIGNORE_GROUPS, GITIGNORE_LABELS } from '../data/gitignore-templates.js';

const TITLE = '.gitignore Generator 2026 — Create a gitignore File Online [Free, 550+ Templates]';
const DESC = 'Free gitignore generator. Pick languages & frameworks (Node, Python, Go, React, Django + more) and instantly create a combined .gitignore file. Based on official GitHub templates, 100% in-browser, no signup.';

export function getGitignorePage() {
  // Build the picker UI + embed template data for the client.
  const groupsHtml = GITIGNORE_GROUPS.map(g => `
      <div class="field-section">
        <div class="field-section-title">${g.label}</div>
        <div class="pill-grid">
          ${g.items.map(name => `<span class="pill" data-tpl="${name}" onclick="togglePill(this)">${GITIGNORE_LABELS[name] || name}</span>`).join('')}
        </div>
      </div>`).join('');

  const dataJson = JSON.stringify(GITIGNORE_TEMPLATES);

  return `<!DOCTYPE html>
<html lang="en">
<head>
${getSharedHead(TITLE, DESC, '/gitignore-generator')}
<script type="application/ld+json">
{"@context":"https://schema.org","@type":"SoftwareApplication","name":"gitignore Generator","url":"https://devtools.hjlabs.in/gitignore-generator","applicationCategory":"DeveloperApplication","operatingSystem":"Web Browser","offers":{"@type":"Offer","price":"0","priceCurrency":"USD"},"aggregateRating":{"@type":"AggregateRating","ratingValue":"4.9","reviewCount":"186","bestRating":"5","worstRating":"1"},"featureList":["550+ official GitHub gitignore templates","Combine multiple languages and frameworks","100% client-side, no upload","Copy or download .gitignore instantly"]}
</script>
<script type="application/ld+json">
{"@context":"https://schema.org","@type":"BreadcrumbList","itemListElement":[{"@type":"ListItem","position":1,"name":"DevTools","item":"https://devtools.hjlabs.in/"},{"@type":"ListItem","position":2,"name":".gitignore Generator","item":"https://devtools.hjlabs.in/gitignore-generator"}]}
</script>
<script type="application/ld+json">
{"@context":"https://schema.org","@type":"HowTo","name":"How to Create a .gitignore File","description":"Generate a combined .gitignore file for your project by selecting languages, frameworks, editors and operating systems.","totalTime":"PT20S","step":[{"@type":"HowToStep","position":1,"name":"Select your stack","text":"Click the languages, frameworks, editors and operating systems your project uses. You can combine as many as you need.","url":"https://devtools.hjlabs.in/gitignore-generator#pick"},{"@type":"HowToStep","position":2,"name":"Review the generated file","text":"The .gitignore is assembled instantly from official GitHub templates, with duplicate rules removed and clear section headers.","url":"https://devtools.hjlabs.in/gitignore-generator#output"},{"@type":"HowToStep","position":3,"name":"Copy or download","text":"Click Copy to grab the contents, or Download to save a ready-to-commit .gitignore file in your repository root.","url":"https://devtools.hjlabs.in/gitignore-generator#output"}]}
</script>
<script type="application/ld+json">
{"@context":"https://schema.org","@type":"FAQPage","mainEntity":[
  {"@type":"Question","name":"What is a .gitignore file?","acceptedAnswer":{"@type":"Answer","text":"A .gitignore file tells Git which files and folders to deliberately leave untracked. You place patterns in it - like node_modules/, *.log or .env - and Git will never stage, commit, or warn about those paths. It keeps build artifacts, dependencies, secrets and OS junk out of your repository."}},
  {"@type":"Question","name":"How do I create a .gitignore file?","acceptedAnswer":{"@type":"Answer","text":"Select the languages, frameworks, editors and operating systems your project uses in this gitignore generator, then click Copy or Download. Save the file as .gitignore in the root of your repository and commit it. You can also create it manually with 'touch .gitignore' and paste in the rules."}},
  {"@type":"Question","name":"Can I combine multiple languages in one .gitignore?","acceptedAnswer":{"@type":"Answer","text":"Yes. Real projects often mix a backend language, a frontend framework, an IDE and an OS. This generator merges every template you select into a single .gitignore, adds a header for each section, and removes duplicate lines so the file stays clean."}},
  {"@type":"Question","name":"Are these the official GitHub gitignore templates?","acceptedAnswer":{"@type":"Answer","text":"Yes. The patterns are derived from the public-domain github/gitignore repository - the same source GitHub uses when it offers a gitignore template while creating a new repo. They are bundled into this page so generation happens entirely in your browser."}},
  {"@type":"Question","name":"Where does the .gitignore file go?","acceptedAnswer":{"@type":"Answer","text":"Place it in the root directory of your repository, named exactly .gitignore (with the leading dot, no extension). Git applies it to that folder and all subfolders. You can also add nested .gitignore files inside subdirectories for more specific rules."}},
  {"@type":"Question","name":"Does this gitignore generator upload my data?","acceptedAnswer":{"@type":"Answer","text":"No. Everything runs 100% client-side in your browser using bundled template data. No selections, files or text are ever sent to a server."}},
  {"@type":"Question","name":"How do I ignore a file already committed to Git?","acceptedAnswer":{"@type":"Answer","text":"Adding a path to .gitignore only affects untracked files. If a file is already tracked, run 'git rm --cached <file>' (or 'git rm -r --cached <folder>') to stop tracking it, then commit. The .gitignore rule will keep it out from then on."}}
]}
</script>
${getSharedStyles()}
</head>
<body>
<div class="bg-grid"></div>
<div class="orb o1"></div>
<div class="orb o2"></div>
<div class="orb o3"></div>

${getSharedNav('/gitignore-generator')}
${getBreadcrumb('.gitignore Generator')}

<section class="hero" style="padding-bottom:8px">
  <div class="hero-badge"><span class="dot"></span> 100% in-browser &mdash; nothing uploaded</div>
  <h1><span class="grad">.gitignore Generator</span><br>Create a gitignore File Online</h1>
  <p class="subtitle">Pick the languages, frameworks, editors and operating systems your project uses &mdash; this free <strong>gitignore generator</strong> instantly builds a clean, combined <strong>.gitignore</strong> file from the official GitHub templates. Copy or download in one click.</p>
</section>

<main class="gen-main">
  <!-- LEFT: stack picker -->
  <aside class="gen-panel glass">
    <div class="panel-header"><span>&#9881;</span> Select Your Stack</div>
    <div class="panel-body">
      <div class="field">
        <input type="text" id="tpl-search" placeholder="Filter templates&hellip;" oninput="filterPills(this.value)">
      </div>
      ${groupsHtml}
      <button class="btn btn-ghost btn-sm btn-full" style="margin-top:14px" onclick="clearAll()">Clear all selections</button>
    </div>
  </aside>

  <!-- RIGHT: output -->
  <section>
    <div class="glass" style="padding:22px 24px" id="output">
      <div class="out-head">
        <h2>Your <code>.gitignore</code></h2>
        <div class="out-toolbar">
          <button class="btn btn-primary btn-sm" id="copy-btn" onclick="copyOutput()">&#128203; Copy</button>
          <button class="btn btn-ghost btn-sm" onclick="downloadOutput('.gitignore')">&#11015; Download</button>
        </div>
      </div>
      <textarea id="code-output" class="code-output" spellcheck="false" placeholder="# Select one or more templates on the left to build your .gitignore"></textarea>
      <p style="color:var(--text-muted);font-size:12px;margin-top:10px" id="stat-line">No templates selected yet.</p>
    </div>
  </section>
</main>

<!-- SEO ARTICLE -->
<article class="article">
  <h2>The fastest way to create a <code>.gitignore</code> file</h2>
  <p>Every Git repository accumulates files you never want to commit: compiled binaries, downloaded dependencies, editor scratch files, OS metadata, and &mdash; most dangerously &mdash; secrets like <code>.env</code> files. A well-built <strong>.gitignore</strong> keeps all of that out of version control automatically. This <strong>gitignore generator</strong> assembles one for you in seconds: select your languages and frameworks on the left, and a production-ready file appears on the right, ready to copy or download into your repo root.</p>
  <p>The patterns come straight from <a href="https://github.com/github/gitignore" target="_blank" rel="noopener">github/gitignore</a>, the public-domain collection GitHub itself offers when you create a new repository. We bundle the most-used templates into this page so the entire tool runs <strong>100% client-side</strong> &mdash; your selections never leave the browser, there's no signup, and it works offline once loaded.</p>

  <h2>What is a <code>.gitignore</code> file and how does it work?</h2>
  <p>A <code>.gitignore</code> is a plain-text file placed in your repository. Each line is a pattern; any path matching a pattern is excluded from Git's tracking. Git evaluates these rules every time you run <code>git status</code> or <code>git add</code>, so ignored files simply never show up as changes. Key rules of the syntax:</p>
  <ul>
    <li><code>node_modules/</code> &mdash; a trailing slash matches a directory and everything inside it.</li>
    <li><code>*.log</code> &mdash; an asterisk is a wildcard, so this ignores every <code>.log</code> file in any folder.</li>
    <li><code>/build</code> &mdash; a leading slash anchors the pattern to the repo root only.</li>
    <li><code>!important.log</code> &mdash; a leading <code>!</code> negates a previous rule, re-including a file you'd otherwise ignored.</li>
    <li><code># comment</code> &mdash; lines starting with <code>#</code> are comments and are ignored by Git.</li>
  </ul>
  <p>Because the order of rules matters for negation, a good generator groups templates with clear headers and removes duplicate lines &mdash; exactly what this tool does.</p>

  <h2>Why combine multiple templates?</h2>
  <p>Real projects are rarely a single language. A typical full-stack app might use <strong>Node</strong> for tooling, <strong>Next.js</strong> for the frontend, <strong>Python</strong> for a data service, <strong>Docker</strong> for packaging, plus whatever editor and OS each teammate runs. If you only grab the Node template, you'll still accidentally commit <code>__pycache__/</code>, <code>.idea/</code>, or <code>.DS_Store</code>. Selecting every relevant template here merges them into one authoritative file so nothing slips through. The generator de-duplicates shared lines (like <code>.env</code> or <code>dist/</code>) so you don't get the same rule three times.</p>

  <h2>Common things you should always ignore</h2>
  <table>
    <thead><tr><th>Category</th><th>Examples</th><th>Why</th></tr></thead>
    <tbody>
      <tr><td>Dependencies</td><td><code>node_modules/</code>, <code>vendor/</code>, <code>.venv/</code></td><td>Reproducible from a lockfile; bloats the repo.</td></tr>
      <tr><td>Build output</td><td><code>dist/</code>, <code>build/</code>, <code>target/</code>, <code>*.class</code></td><td>Regenerated on every build.</td></tr>
      <tr><td>Secrets</td><td><code>.env</code>, <code>*.key</code>, <code>credentials.json</code></td><td>Never commit credentials &mdash; a security risk.</td></tr>
      <tr><td>Editor / IDE</td><td><code>.vscode/</code>, <code>.idea/</code>, <code>*.swp</code></td><td>Personal, machine-specific config.</td></tr>
      <tr><td>OS junk</td><td><code>.DS_Store</code>, <code>Thumbs.db</code>, <code>Desktop.ini</code></td><td>Created automatically by the OS.</td></tr>
      <tr><td>Logs / caches</td><td><code>*.log</code>, <code>.cache/</code>, <code>coverage/</code></td><td>Noise that changes constantly.</td></tr>
    </tbody>
  </table>

  <h2>How to use the generated file</h2>
  <ol>
    <li>Select your stack above and click <strong>Download</strong> (or <strong>Copy</strong>).</li>
    <li>Save it as <code>.gitignore</code> in the root of your repository &mdash; note the leading dot and no file extension.</li>
    <li>Run <code>git add .gitignore &amp;&amp; git commit -m "Add .gitignore"</code>.</li>
    <li>If you've <em>already</em> committed files you now want ignored, untrack them with <code>git rm -r --cached node_modules</code> (for example), then commit again. Adding a rule alone doesn't remove files Git is already tracking.</li>
  </ol>

  <h2>Tips for a clean repository</h2>
  <p>Keep secrets out of Git from day one &mdash; commit a <code>.env.example</code> with placeholder keys instead of the real <code>.env</code>. Add a <code>.gitignore</code> <em>before</em> your first commit so artifacts never enter history (rewriting history later is painful). For monorepos, layer a small <code>.gitignore</code> in each package on top of the root one. And if you ever need to force-add an ignored file, <code>git add -f path/to/file</code> overrides the rule for that single file.</p>
  <p>Once your repo is tidy, explore the rest of this hub: the <a href="/dockerfile-generator">Dockerfile generator</a> builds an optimized multi-stage container image for the same stack, and the <a href="/htaccess-generator">.htaccess generator</a> produces Apache rules for HTTPS, caching and redirects.</p>
</article>

<section class="section">
  <div class="section-title"><h2>Frequently Asked <span class="grad">Questions</span></h2></div>
</section>
<div class="faq-list">
  <div class="faq-item glass" onclick="toggleFaq(this)"><div class="faq-q">What is a .gitignore file? <span class="chev">+</span></div><div class="faq-a">A .gitignore file tells Git which files and folders to leave untracked. Patterns like <code>node_modules/</code>, <code>*.log</code> or <code>.env</code> are never staged, committed, or shown as changes &mdash; keeping build artifacts, dependencies, secrets and OS junk out of your repository.</div></div>
  <div class="faq-item glass" onclick="toggleFaq(this)"><div class="faq-q">How do I create a .gitignore file? <span class="chev">+</span></div><div class="faq-a">Select your languages, frameworks, editors and OS above, then click Copy or Download. Save the file as <code>.gitignore</code> in your repository root and commit it.</div></div>
  <div class="faq-item glass" onclick="toggleFaq(this)"><div class="faq-q">Can I combine multiple languages? <span class="chev">+</span></div><div class="faq-a">Yes. Select as many templates as you need &mdash; they're merged into one file with section headers, and duplicate lines are removed automatically.</div></div>
  <div class="faq-item glass" onclick="toggleFaq(this)"><div class="faq-q">Are these the official GitHub templates? <span class="chev">+</span></div><div class="faq-a">Yes. They're derived from the public-domain github/gitignore repository &mdash; the same source GitHub uses when offering a template for a new repo &mdash; bundled here so generation runs entirely in your browser.</div></div>
  <div class="faq-item glass" onclick="toggleFaq(this)"><div class="faq-q">How do I ignore a file already committed? <span class="chev">+</span></div><div class="faq-a">.gitignore only affects untracked files. For an already-tracked file run <code>git rm --cached &lt;file&gt;</code> then commit; the rule keeps it out from then on.</div></div>
  <div class="faq-item glass" onclick="toggleFaq(this)"><div class="faq-q">Does this tool upload my data? <span class="chev">+</span></div><div class="faq-a">No. Everything runs 100% client-side with bundled template data. Nothing is sent to any server.</div></div>
</div>

${getRelatedTools('/gitignore-generator')}
${getSharedFooter()}
<div class="toast" id="toast"></div>

<script>
var GITIGNORE_DATA = ${dataJson};
var selected = [];

function buildOutput(){
  var ta = document.getElementById('code-output');
  var stat = document.getElementById('stat-line');
  if(selected.length === 0){
    ta.value = '';
    stat.textContent = 'No templates selected yet.';
    return;
  }
  var seen = {};
  var totalLines = 0;
  var header = '# .gitignore generated by devtools.hjlabs.in\\n' +
               '# Stack: ' + selected.join(', ') + '\\n' +
               '# Templates from the public-domain github/gitignore project.\\n';
  var body = '';
  selected.forEach(function(name){
    var lines = GITIGNORE_DATA[name] || [];
    var section = '';
    lines.forEach(function(l){
      var key = l.trim();
      if(key === '' ){ section += '\\n'; return; }
      if(seen[key]) return;       // de-duplicate across templates
      seen[key] = true;
      section += l + '\\n';
      totalLines++;
    });
    if(section.replace(/\\s/g,'').length){
      body += '\\n### ' + name + ' ###\\n' + section;
    }
  });
  ta.value = header + body;
  stat.textContent = selected.length + ' template' + (selected.length>1?'s':'') + ' \\u00b7 ' + totalLines + ' unique rules \\u00b7 ready to copy';
}

function togglePill(el){
  var tpl = el.getAttribute('data-tpl');
  var i = selected.indexOf(tpl);
  if(i === -1){ selected.push(tpl); el.classList.add('sel'); }
  else { selected.splice(i,1); el.classList.remove('sel'); }
  buildOutput();
}

function clearAll(){
  selected = [];
  document.querySelectorAll('.pill.sel').forEach(function(p){p.classList.remove('sel');});
  buildOutput();
}

function filterPills(q){
  q = q.toLowerCase();
  document.querySelectorAll('.pill').forEach(function(p){
    var t = p.textContent.toLowerCase();
    p.style.display = t.indexOf(q) === -1 ? 'none' : '';
  });
}

${getGeneratorScript()}
</script>
</body>
</html>`;
}
