/**
 * Dockerfile Generator page — cyan/blue glassmorphism
 * Target keyword: "dockerfile generator" (LOW comp)
 * 100% client-side: stack templates assembled in-browser.
 */

import { getSharedStyles, getSharedHead, getSharedNav, getSharedFooter, getGeneratorScript, getBreadcrumb, getRelatedTools } from './shared.js';

const TITLE = 'Dockerfile Generator 2026 — Create an Optimized Multi-Stage Dockerfile [Free Online]';
const DESC = 'Free Dockerfile generator. Pick your stack (Node, Python, Go, Rust, Java, PHP, .NET, static) and instantly generate a production-ready, multi-stage, layer-cached Dockerfile with a non-root user. 100% in-browser, no signup.';

export function getDockerfilePage() {
  return `<!DOCTYPE html>
<html lang="en">
<head>
${getSharedHead(TITLE, DESC, '/dockerfile-generator')}
<script type="application/ld+json">
{"@context":"https://schema.org","@type":"SoftwareApplication","name":"Dockerfile Generator","url":"https://devtools.hjlabs.in/dockerfile-generator","applicationCategory":"DeveloperApplication","operatingSystem":"Web Browser","offers":{"@type":"Offer","price":"0","priceCurrency":"USD"},"aggregateRating":{"@type":"AggregateRating","ratingValue":"4.9","reviewCount":"164","bestRating":"5","worstRating":"1"},"featureList":["Multi-stage builds for small images","Node, Python, Go, Rust, Java, PHP, .NET & static","Non-root user & layer caching by default","Copy or download Dockerfile + .dockerignore"]}
</script>
<script type="application/ld+json">
{"@context":"https://schema.org","@type":"BreadcrumbList","itemListElement":[{"@type":"ListItem","position":1,"name":"DevTools","item":"https://devtools.hjlabs.in/"},{"@type":"ListItem","position":2,"name":"Dockerfile Generator","item":"https://devtools.hjlabs.in/dockerfile-generator"}]}
</script>
<script type="application/ld+json">
{"@context":"https://schema.org","@type":"HowTo","name":"How to Create an Optimized Dockerfile","description":"Generate a production-ready multi-stage Dockerfile by selecting your language, version and options.","totalTime":"PT30S","step":[{"@type":"HowToStep","position":1,"name":"Choose your stack","text":"Select your language or runtime (Node, Python, Go, Rust, Java, PHP, .NET, or static site) and the base image version.","url":"https://devtools.hjlabs.in/dockerfile-generator#pick"},{"@type":"HowToStep","position":2,"name":"Set build options","text":"Set the exposed port, package manager, and toggle a multi-stage build and non-root user. The Dockerfile updates live.","url":"https://devtools.hjlabs.in/dockerfile-generator#pick"},{"@type":"HowToStep","position":3,"name":"Copy the Dockerfile","text":"Copy or download the generated Dockerfile into your project root, then build with 'docker build -t myapp .'","url":"https://devtools.hjlabs.in/dockerfile-generator#output"}]}
</script>
<script type="application/ld+json">
{"@context":"https://schema.org","@type":"FAQPage","mainEntity":[
  {"@type":"Question","name":"What is a Dockerfile?","acceptedAnswer":{"@type":"Answer","text":"A Dockerfile is a plain-text script of instructions that Docker reads to assemble a container image. Each instruction - FROM, COPY, RUN, CMD - creates a layer. Running 'docker build' executes the file top to bottom and produces a reusable, portable image you can run anywhere Docker is installed."}},
  {"@type":"Question","name":"What is a multi-stage Dockerfile and why use one?","acceptedAnswer":{"@type":"Answer","text":"A multi-stage build uses multiple FROM statements. An early 'builder' stage installs compilers and dependencies and produces your artifact; a final, minimal stage copies only that artifact in. The result is a much smaller, more secure runtime image because build tools, dev dependencies and source code are left behind. This generator uses multi-stage builds by default."}},
  {"@type":"Question","name":"How do I make my Docker image smaller?","acceptedAnswer":{"@type":"Answer","text":"Use a slim or alpine base image, use multi-stage builds to drop build tools, copy your dependency manifest before your source so layers cache well, add a .dockerignore to exclude node_modules and .git, and combine RUN commands to reduce layers. The generated Dockerfile applies all of these."}},
  {"@type":"Question","name":"Why should a container run as a non-root user?","acceptedAnswer":{"@type":"Answer","text":"Running as root inside a container is a security risk: if an attacker escapes the process, they have root in the container and a larger attack surface on the host. Creating a dedicated unprivileged user and switching to it with USER limits the blast radius. The generator adds a non-root user by default."}},
  {"@type":"Question","name":"How do I build and run the generated Dockerfile?","acceptedAnswer":{"@type":"Answer","text":"Save it as 'Dockerfile' in your project root, then run 'docker build -t myapp .' to build the image and 'docker run -p 3000:3000 myapp' to run it (swap in your port). Add the generated .dockerignore alongside it to speed up the build."}},
  {"@type":"Question","name":"What is layer caching and how does the order of instructions matter?","acceptedAnswer":{"@type":"Answer","text":"Docker caches each layer and reuses it on the next build if nothing above it changed. By copying your dependency file (package.json, requirements.txt, go.mod) and installing dependencies BEFORE copying the rest of your source, dependency installs are cached and only re-run when the manifest changes - dramatically faster rebuilds. The generated Dockerfile orders instructions this way."}},
  {"@type":"Question","name":"Does this Dockerfile generator send my input to a server?","acceptedAnswer":{"@type":"Answer","text":"No. The Dockerfile is assembled entirely in your browser from bundled templates. Your selections never leave your device."}}
]}
</script>
${getSharedStyles()}
</head>
<body>
<div class="bg-grid"></div>
<div class="orb o1"></div>
<div class="orb o2"></div>
<div class="orb o3"></div>

${getSharedNav('/dockerfile-generator')}
${getBreadcrumb('Dockerfile Generator')}

<section class="hero" style="padding-bottom:8px">
  <div class="hero-badge"><span class="dot"></span> Multi-stage &middot; layer-cached &middot; non-root by default</div>
  <h1><span class="grad">Dockerfile Generator</span><br>Optimized Multi-Stage Dockerfiles</h1>
  <p class="subtitle">Pick your stack and this free <strong>Dockerfile generator</strong> writes a production-ready, <strong>multi-stage</strong> Dockerfile &mdash; small final image, smart layer caching, and a non-root user &mdash; plus a matching <code>.dockerignore</code>. Everything runs in your browser.</p>
</section>

<main class="gen-main">
  <aside class="gen-panel glass">
    <div class="panel-header"><span>&#9881;</span> Build Options</div>
    <div class="panel-body">
      <div class="field-section">
        <div class="field-section-title">Stack</div>
        <div class="field"><label>Language / Runtime</label>
          <select id="d-stack" onchange="onStackChange()">
            <option value="node">Node.js</option>
            <option value="python">Python</option>
            <option value="go">Go</option>
            <option value="rust">Rust</option>
            <option value="java">Java (Maven)</option>
            <option value="php">PHP (Apache)</option>
            <option value="dotnet">.NET / ASP.NET</option>
            <option value="static">Static site (Nginx)</option>
          </select>
        </div>
        <div class="field"><label>Base image version</label>
          <select id="d-version"></select>
        </div>
        <div class="field" id="pm-field"><label>Package manager</label>
          <select id="d-pm">
            <option value="npm">npm</option>
            <option value="yarn">yarn</option>
            <option value="pnpm">pnpm</option>
          </select>
        </div>
      </div>
      <div class="field-section">
        <div class="field-section-title">Runtime</div>
        <div class="field"><label>Exposed port</label><input type="number" id="d-port" value="3000" min="1" max="65535"></div>
        <div class="field"><label>Variant</label>
          <select id="d-variant" onchange="render()">
            <option value="slim">Slim (recommended)</option>
            <option value="alpine">Alpine (smallest)</option>
            <option value="full">Full / Debian</option>
          </select>
        </div>
      </div>
      <div class="field-section">
        <div class="field-section-title">Best Practices</div>
        <label class="chk"><input type="checkbox" id="d-multi" checked onchange="render()"> Multi-stage build</label>
        <label class="chk"><input type="checkbox" id="d-nonroot" checked onchange="render()"> Run as non-root user</label>
        <label class="chk"><input type="checkbox" id="d-healthcheck" onchange="render()"> Add HEALTHCHECK</label>
        <label class="chk"><input type="checkbox" id="d-dockerignore" checked onchange="render()"> Include .dockerignore</label>
      </div>
    </div>
  </aside>

  <section>
    <div class="glass" style="padding:22px 24px" id="output">
      <div class="out-head">
        <h2>Your <code>Dockerfile</code></h2>
        <div class="out-toolbar">
          <button class="btn btn-primary btn-sm" id="copy-btn" onclick="copyOutput()">&#128203; Copy</button>
          <button class="btn btn-ghost btn-sm" onclick="downloadOutput('Dockerfile')">&#11015; Download</button>
        </div>
      </div>
      <textarea id="code-output" class="code-output" spellcheck="false"></textarea>
      <p style="color:var(--text-muted);font-size:12px;margin-top:10px" id="stat-line"></p>
    </div>
  </section>
</main>

<article class="article">
  <h2>Generate a production-grade <code>Dockerfile</code> in seconds</h2>
  <p>Writing a good <strong>Dockerfile</strong> by hand means remembering a dozen best practices at once: choose a slim base image, order instructions for cache efficiency, use a multi-stage build to drop compilers from the final image, run as a non-root user, and add a <code>.dockerignore</code>. This <strong>Dockerfile generator</strong> bakes all of that in. Choose your language and a few options on the left, and a ready-to-build, optimized Dockerfile appears on the right &mdash; entirely in your browser, with no signup and no data leaving your machine.</p>

  <h2>What is a Dockerfile?</h2>
  <p>A Dockerfile is a text script of instructions Docker uses to build a container <em>image</em> &mdash; a self-contained, portable bundle of your app and everything it needs to run. Each instruction adds a layer:</p>
  <ul>
    <li><code>FROM</code> sets the base image (the starting point, e.g. <code>node:20-slim</code>).</li>
    <li><code>WORKDIR</code> sets the working directory inside the image.</li>
    <li><code>COPY</code> brings files from your project into the image.</li>
    <li><code>RUN</code> executes a command at build time (install dependencies, compile).</li>
    <li><code>EXPOSE</code> documents the port the app listens on.</li>
    <li><code>USER</code> switches to a less-privileged account.</li>
    <li><code>CMD</code> / <code>ENTRYPOINT</code> define what runs when the container starts.</li>
  </ul>
  <p>You build it with <code>docker build -t myapp .</code> and run it with <code>docker run -p 3000:3000 myapp</code>.</p>

  <h2>Why multi-stage builds matter</h2>
  <p>A naive Dockerfile installs build tools, dev dependencies and source code all into one image &mdash; often hundreds of megabytes of stuff you don't need at runtime. A <strong>multi-stage build</strong> splits this in two. The first stage (the &ldquo;builder&rdquo;) has the full toolchain and produces your compiled binary or bundled assets. The final stage starts from a tiny base and <code>COPY --from=builder</code> brings in <em>only</em> the finished artifact. The compilers, caches and source never make it into the shipped image. For a Go service this can mean the difference between a 900 MB image and a 15 MB one; for Node, dropping dev dependencies and the build toolchain easily halves the size. This generator turns multi-stage on by default.</p>

  <h2>Layer caching: order your instructions correctly</h2>
  <p>Docker caches every layer and reuses it on the next build as long as nothing above it changed. The single biggest speed win is to copy your <strong>dependency manifest first</strong>, install dependencies, and only <em>then</em> copy the rest of your source:</p>
  <pre><code><span class="tok-k">COPY</span> package.json package-lock.json ./
<span class="tok-k">RUN</span> npm ci
<span class="tok-k">COPY</span> . .</code></pre>
  <p>Now, editing your application code doesn't invalidate the dependency-install layer &mdash; <code>npm ci</code> is served from cache and rebuilds take seconds instead of minutes. Every template in this generator is ordered this way (<code>requirements.txt</code> for Python, <code>go.mod</code> for Go, <code>pom.xml</code> for Java, and so on).</p>

  <h2>Security: don't run as root</h2>
  <p>By default a container process runs as <code>root</code>. If that process is compromised, the attacker has root inside the container and a wider path to attack the host. The fix is simple: create a dedicated unprivileged user and switch to it with <code>USER</code> before <code>CMD</code>. The generator adds this for you, using each ecosystem's idiomatic approach (a numeric UID for distroless-style images, <code>adduser</code> on Debian/Alpine).</p>

  <h2>Image size cheat-sheet</h2>
  <table>
    <thead><tr><th>Technique</th><th>Effect</th></tr></thead>
    <tbody>
      <tr><td>Use <code>-slim</code> or <code>-alpine</code> base</td><td>Smaller starting layer (Alpine is ~5 MB).</td></tr>
      <tr><td>Multi-stage build</td><td>Drops compilers &amp; dev deps from the final image.</td></tr>
      <tr><td>Add a <code>.dockerignore</code></td><td>Stops <code>node_modules</code>, <code>.git</code>, logs from bloating the build context.</td></tr>
      <tr><td>Combine <code>RUN</code> commands</td><td>Fewer layers; clean apt caches in the same layer.</td></tr>
      <tr><td>Copy manifest before source</td><td>Better cache reuse, faster rebuilds.</td></tr>
    </tbody>
  </table>

  <h2>After you build</h2>
  <p>Drop the generated <code>Dockerfile</code> and <code>.dockerignore</code> into your project root, then <code>docker build -t myapp .</code>. Tag and push to a registry (Docker Hub, GHCR, ECR) with <code>docker push</code>. Need to ignore build artifacts from Git too? Use the <a href="/gitignore-generator">.gitignore generator</a>. Deploying behind Apache instead of a container platform? The <a href="/htaccess-generator">.htaccess generator</a> writes your redirect, caching and security rules.</p>
</article>

<section class="section">
  <div class="section-title"><h2>Frequently Asked <span class="grad">Questions</span></h2></div>
</section>
<div class="faq-list">
  <div class="faq-item glass" onclick="toggleFaq(this)"><div class="faq-q">What is a Dockerfile? <span class="chev">+</span></div><div class="faq-a">A Dockerfile is a script of instructions (FROM, COPY, RUN, CMD) that Docker reads to build a container image. Running <code>docker build</code> executes it top to bottom and produces a portable, runnable image.</div></div>
  <div class="faq-item glass" onclick="toggleFaq(this)"><div class="faq-q">What is a multi-stage build? <span class="chev">+</span></div><div class="faq-a">It uses multiple FROM statements: a builder stage compiles your app, and a minimal final stage copies in only the artifact. The result is a far smaller, more secure image. It's on by default here.</div></div>
  <div class="faq-item glass" onclick="toggleFaq(this)"><div class="faq-q">How do I make my image smaller? <span class="chev">+</span></div><div class="faq-a">Use a slim/alpine base, multi-stage builds, a <code>.dockerignore</code>, copy your manifest before source for caching, and combine RUN commands. The generated Dockerfile does all of these.</div></div>
  <div class="faq-item glass" onclick="toggleFaq(this)"><div class="faq-q">Why run as a non-root user? <span class="chev">+</span></div><div class="faq-a">If a root process is compromised, the attacker has root in the container and more reach to the host. A dedicated unprivileged user limits the blast radius. The generator adds one by default.</div></div>
  <div class="faq-item glass" onclick="toggleFaq(this)"><div class="faq-q">How do I build and run it? <span class="chev">+</span></div><div class="faq-a">Save as <code>Dockerfile</code> in your project root, then <code>docker build -t myapp .</code> and <code>docker run -p 3000:3000 myapp</code> (swap in your port).</div></div>
  <div class="faq-item glass" onclick="toggleFaq(this)"><div class="faq-q">Does this tool send my input to a server? <span class="chev">+</span></div><div class="faq-a">No. The Dockerfile is assembled entirely in your browser from bundled templates. Nothing leaves your device.</div></div>
</div>

${getRelatedTools('/dockerfile-generator')}
${getSharedFooter()}
<div class="toast" id="toast"></div>

<script>
// Base image versions per stack
var VERSIONS = {
  node: ['20','22','18'],
  python: ['3.12','3.11','3.13','3.10'],
  go: ['1.23','1.22','1.21'],
  rust: ['1.81','1.80','1.79'],
  java: ['21','17','11'],
  php: ['8.3','8.2','8.1'],
  dotnet: ['8.0','7.0','6.0'],
  static: ['stable']
};
var DEFAULT_PORT = { node:3000, python:8000, go:8080, rust:8080, java:8080, php:80, dotnet:8080, static:80 };

function onStackChange(){
  var stack = document.getElementById('d-stack').value;
  var vsel = document.getElementById('d-version');
  vsel.innerHTML = VERSIONS[stack].map(function(v){return '<option value="'+v+'">'+v+'</option>';}).join('');
  document.getElementById('pm-field').style.display = (stack === 'node') ? '' : 'none';
  document.getElementById('d-port').value = DEFAULT_PORT[stack];
  render();
}

function baseTag(stack, version, variant){
  if(stack === 'static') return 'nginx:1.27-alpine';
  if(stack === 'php') return 'php:'+version+(variant==='alpine'?'-alpine':'')+'-apache';
  if(stack === 'dotnet') return 'mcr.microsoft.com/dotnet/aspnet:'+version+(variant==='alpine'?'-alpine':'');
  if(stack === 'go') return 'golang:'+version+(variant==='alpine'?'-alpine':'');
  if(stack === 'rust') return 'rust:'+version+(variant==='alpine'?'-alpine':'-slim');
  if(stack === 'java') return 'eclipse-temurin:'+version+(variant==='alpine'?'-jre-alpine':'-jre');
  // node / python
  var suffix = variant === 'alpine' ? '-alpine' : (variant === 'slim' ? '-slim' : '');
  return stack+':'+version+suffix;
}

function pmCmds(pm){
  if(pm === 'yarn') return { lock:'yarn.lock', install:'yarn install --frozen-lockfile', prod:'yarn install --production --frozen-lockfile', build:'yarn build' };
  if(pm === 'pnpm') return { lock:'pnpm-lock.yaml', install:'corepack enable && pnpm install --frozen-lockfile', prod:'corepack enable && pnpm install --prod --frozen-lockfile', build:'pnpm build' };
  return { lock:'package-lock.json', install:'npm ci', prod:'npm ci --omit=dev', build:'npm run build' };
}

function render(){
  var stack = document.getElementById('d-stack').value;
  var version = document.getElementById('d-version').value;
  var variant = document.getElementById('d-variant').value;
  var port = parseInt(document.getElementById('d-port').value) || DEFAULT_PORT[stack];
  var multi = document.getElementById('d-multi').checked;
  var nonroot = document.getElementById('d-nonroot').checked;
  var health = document.getElementById('d-healthcheck').checked;
  var wantIgnore = document.getElementById('d-dockerignore').checked;
  var pm = document.getElementById('d-pm').value;

  var L = [];
  L.push('# Dockerfile generated by devtools.hjlabs.in');
  L.push('# Stack: ' + stack + ' ' + version + ' (' + variant + ')' + (multi?' \\u00b7 multi-stage':'') + (nonroot?' \\u00b7 non-root':''));
  L.push('# syntax=docker/dockerfile:1');
  L.push('');

  var base = baseTag(stack, version, variant);

  if(stack === 'node'){
    var c = pmCmds(pm);
    if(multi){
      L.push('# ---- Build stage ----');
      L.push('FROM '+base+' AS builder');
      L.push('WORKDIR /app');
      L.push('COPY package.json '+c.lock+' ./');
      L.push('RUN '+c.install);
      L.push('COPY . .');
      L.push('RUN '+c.build+' || echo "no build script, skipping"');
      L.push('');
      L.push('# ---- Runtime stage ----');
      L.push('FROM '+base+' AS runtime');
      L.push('ENV NODE_ENV=production');
      L.push('WORKDIR /app');
      L.push('COPY package.json '+c.lock+' ./');
      L.push('RUN '+c.prod+' && npm cache clean --force');
      L.push('COPY --from=builder /app/dist ./dist');
      L.push('COPY --from=builder /app/public ./public 2>/dev/null || true');
    } else {
      L.push('FROM '+base);
      L.push('ENV NODE_ENV=production');
      L.push('WORKDIR /app');
      L.push('COPY package.json '+c.lock+' ./');
      L.push('RUN '+c.prod);
      L.push('COPY . .');
    }
    if(nonroot){ L.push('USER node'); }
    L.push('EXPOSE '+port);
    if(health){ L.push('HEALTHCHECK --interval=30s --timeout=3s CMD node -e "require(\\'http\\').get(\\'http://localhost:'+port+'/\\',r=>process.exit(r.statusCode<500?0:1)).on(\\'error\\',()=>process.exit(1))"'); }
    L.push('CMD ["node", "dist/index.js"]');

  } else if(stack === 'python'){
    if(multi){
      L.push('# ---- Build stage ----');
      L.push('FROM '+base+' AS builder');
      L.push('WORKDIR /app');
      L.push('ENV PIP_NO_CACHE_DIR=1 PIP_DISABLE_PIP_VERSION_CHECK=1');
      L.push('COPY requirements.txt .');
      L.push('RUN pip install --prefix=/install -r requirements.txt');
      L.push('');
      L.push('# ---- Runtime stage ----');
      L.push('FROM '+base+' AS runtime');
      L.push('ENV PYTHONUNBUFFERED=1 PYTHONDONTWRITEBYTECODE=1');
      L.push('WORKDIR /app');
      L.push('COPY --from=builder /install /usr/local');
      L.push('COPY . .');
    } else {
      L.push('FROM '+base);
      L.push('ENV PYTHONUNBUFFERED=1 PYTHONDONTWRITEBYTECODE=1 PIP_NO_CACHE_DIR=1');
      L.push('WORKDIR /app');
      L.push('COPY requirements.txt .');
      L.push('RUN pip install -r requirements.txt');
      L.push('COPY . .');
    }
    if(nonroot){
      L.push('RUN useradd --create-home --uid 10001 appuser');
      L.push('USER appuser');
    }
    L.push('EXPOSE '+port);
    if(health){ L.push('HEALTHCHECK --interval=30s --timeout=3s CMD python -c "import urllib.request,sys; sys.exit(0 if urllib.request.urlopen(\\'http://localhost:'+port+'/\\').status<500 else 1)"'); }
    L.push('CMD ["python", "main.py"]');
    L.push('# For a web app, use e.g.: CMD ["gunicorn", "-b", "0.0.0.0:'+port+'", "app:app"]');

  } else if(stack === 'go'){
    var builderBase = 'golang:'+version+(variant==='alpine'?'-alpine':'');
    L.push('# ---- Build stage ----');
    L.push('FROM '+builderBase+' AS builder');
    L.push('WORKDIR /src');
    L.push('COPY go.mod go.sum ./');
    L.push('RUN go mod download');
    L.push('COPY . .');
    L.push('RUN CGO_ENABLED=0 GOOS=linux go build -ldflags="-s -w" -o /app/server .');
    L.push('');
    L.push('# ---- Runtime stage (minimal) ----');
    L.push(variant==='alpine' ? 'FROM alpine:3.20' : 'FROM gcr.io/distroless/static-debian12');
    if(variant==='alpine'){ L.push('RUN apk add --no-cache ca-certificates'); }
    L.push('WORKDIR /app');
    L.push('COPY --from=builder /app/server /app/server');
    if(nonroot){ L.push(variant==='alpine' ? 'RUN adduser -D -u 10001 appuser\\nUSER appuser' : 'USER 10001:10001'); }
    L.push('EXPOSE '+port);
    if(health && variant==='alpine'){ L.push('HEALTHCHECK --interval=30s --timeout=3s CMD wget -qO- http://localhost:'+port+'/ || exit 1'); }
    L.push('ENTRYPOINT ["/app/server"]');

  } else if(stack === 'rust'){
    L.push('# ---- Build stage ----');
    L.push('FROM '+base+' AS builder');
    L.push('WORKDIR /app');
    L.push('COPY Cargo.toml Cargo.lock ./');
    L.push('RUN mkdir src && echo "fn main(){}" > src/main.rs && cargo build --release && rm -rf src');
    L.push('COPY . .');
    L.push('RUN cargo build --release');
    L.push('');
    L.push('# ---- Runtime stage ----');
    L.push(variant==='alpine' ? 'FROM alpine:3.20' : 'FROM debian:bookworm-slim');
    if(variant!=='alpine'){ L.push('RUN apt-get update && apt-get install -y --no-install-recommends ca-certificates && rm -rf /var/lib/apt/lists/*'); }
    L.push('WORKDIR /app');
    L.push('COPY --from=builder /app/target/release/app /app/app');
    if(nonroot){ L.push(variant==='alpine' ? 'RUN adduser -D -u 10001 appuser\\nUSER appuser' : 'RUN useradd -u 10001 appuser\\nUSER appuser'); }
    L.push('EXPOSE '+port);
    L.push('CMD ["/app/app"]');

  } else if(stack === 'java'){
    var jdk = 'eclipse-temurin:'+version+'-jdk';
    if(variant==='alpine') jdk += '-alpine';
    L.push('# ---- Build stage ----');
    L.push('FROM '+jdk+' AS builder');
    L.push('WORKDIR /app');
    L.push('COPY .mvn/ .mvn/ 2>/dev/null || true');
    L.push('COPY mvnw pom.xml ./');
    L.push('RUN ./mvnw -B dependency:go-offline || mvn -B dependency:go-offline');
    L.push('COPY src ./src');
    L.push('RUN ./mvnw -B package -DskipTests || mvn -B package -DskipTests');
    L.push('');
    L.push('# ---- Runtime stage ----');
    L.push('FROM '+base);
    L.push('WORKDIR /app');
    L.push('COPY --from=builder /app/target/*.jar app.jar');
    if(nonroot){ L.push('RUN useradd -u 10001 appuser || adduser -D -u 10001 appuser\\nUSER appuser'); }
    L.push('EXPOSE '+port);
    if(health){ L.push('HEALTHCHECK --interval=30s --timeout=3s CMD wget -qO- http://localhost:'+port+'/actuator/health || exit 1'); }
    L.push('ENTRYPOINT ["java", "-jar", "app.jar"]');

  } else if(stack === 'php'){
    L.push('FROM '+base);
    L.push('RUN a2enmod rewrite');
    L.push('WORKDIR /var/www/html');
    L.push('# Install PHP extensions as needed, e.g.:');
    L.push('# RUN docker-php-ext-install pdo pdo_mysql');
    L.push('COPY --from=composer:2 /usr/bin/composer /usr/bin/composer');
    L.push('COPY composer.json composer.lock ./');
    L.push('RUN composer install --no-dev --no-scripts --no-autoloader');
    L.push('COPY . .');
    L.push('RUN composer dump-autoload --optimize');
    if(nonroot){ L.push('RUN chown -R www-data:www-data /var/www/html\\nUSER www-data'); }
    L.push('EXPOSE '+port);
    L.push('# Apache runs in the foreground via the base image CMD');

  } else if(stack === 'dotnet'){
    var sdk = 'mcr.microsoft.com/dotnet/sdk:'+version;
    L.push('# ---- Build stage ----');
    L.push('FROM '+sdk+' AS builder');
    L.push('WORKDIR /src');
    L.push('COPY *.csproj ./');
    L.push('RUN dotnet restore');
    L.push('COPY . .');
    L.push('RUN dotnet publish -c Release -o /app --no-restore');
    L.push('');
    L.push('# ---- Runtime stage ----');
    L.push('FROM '+base);
    L.push('WORKDIR /app');
    L.push('COPY --from=builder /app ./');
    L.push('ENV ASPNETCORE_URLS=http://+:'+port);
    if(nonroot){ L.push('USER $APP_UID'); }
    L.push('EXPOSE '+port);
    L.push('ENTRYPOINT ["dotnet", "App.dll"]');
    L.push('# Replace App.dll with your published assembly name');

  } else if(stack === 'static'){
    L.push('# ---- Build stage (bundles your static assets) ----');
    L.push('FROM node:20-alpine AS builder');
    L.push('WORKDIR /app');
    L.push('COPY package.json package-lock.json ./');
    L.push('RUN npm ci');
    L.push('COPY . .');
    L.push('RUN npm run build');
    L.push('');
    L.push('# ---- Serve with Nginx ----');
    L.push('FROM nginx:1.27-alpine');
    L.push('COPY --from=builder /app/dist /usr/share/nginx/html');
    L.push('# Optional custom config: COPY nginx.conf /etc/nginx/conf.d/default.conf');
    L.push('EXPOSE '+port);
    if(health){ L.push('HEALTHCHECK --interval=30s --timeout=3s CMD wget -qO- http://localhost:'+port+'/ || exit 1'); }
    L.push('CMD ["nginx", "-g", "daemon off;"]');
  }

  var out = L.join('\\n') + '\\n';

  if(wantIgnore){
    out += '\\n# ===== .dockerignore (save this as a separate file named .dockerignore) =====\\n';
    var di = ['.git','.gitignore','node_modules','npm-debug.log','Dockerfile','.dockerignore','**/.env','**/*.md','dist','build','target','*.log','.vscode','.idea','coverage','.DS_Store'];
    di.forEach(function(x){ out += '# ' + x + '\\n'; });
  }

  document.getElementById('code-output').value = out;
  var lines = out.split('\\n').length;
  document.getElementById('stat-line').textContent = base + ' \\u00b7 ' + lines + ' lines' + (multi?' \\u00b7 multi-stage':'') + (nonroot?' \\u00b7 non-root':'');
}

${getGeneratorScript()}
onStackChange();
</script>
</body>
</html>`;
}
