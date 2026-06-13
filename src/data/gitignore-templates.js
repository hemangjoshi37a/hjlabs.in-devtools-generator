/**
 * Curated .gitignore templates derived from the well-known github/gitignore
 * project (public domain / CC0). Bundled as JS data so the generator runs
 * 100% client-side with no network calls.
 *
 * Each template is a name -> array-of-lines map. The generator concatenates
 * the chosen templates with section headers, de-duplicating identical lines.
 */

export const GITIGNORE_TEMPLATES = {
  // ---------- Languages / Runtimes ----------
  Node: [
    'node_modules/', 'npm-debug.log*', 'yarn-debug.log*', 'yarn-error.log*',
    'pnpm-debug.log*', '.pnpm-store/', 'lerna-debug.log*', 'package-lock.json.bak',
    '.npm', '.eslintcache', '.node_repl_history', '*.tsbuildinfo',
    '.env', '.env.local', '.env.*.local', 'coverage/', '.nyc_output/',
    'dist/', 'build/', '.cache/', '.parcel-cache/',
  ],
  Python: [
    '__pycache__/', '*.py[cod]', '*$py.class', '*.so', '.Python',
    'build/', 'develop-eggs/', 'dist/', 'downloads/', 'eggs/', '.eggs/',
    'lib/', 'lib64/', 'parts/', 'sdist/', 'var/', 'wheels/', '*.egg-info/',
    '.installed.cfg', '*.egg', 'MANIFEST',
    '.env', '.venv', 'env/', 'venv/', 'ENV/', 'env.bak/', 'venv.bak/',
    '.pytest_cache/', '.mypy_cache/', '.ruff_cache/', '.coverage', 'htmlcov/',
    '.ipynb_checkpoints', '*.log',
  ],
  Go: [
    '*.exe', '*.exe~', '*.dll', '*.so', '*.dylib',
    '*.test', '*.out', 'go.work', 'go.work.sum',
    'vendor/', 'bin/', 'dist/',
  ],
  Rust: [
    '/target/', 'target/', '**/*.rs.bk', '*.pdb', 'Cargo.lock',
  ],
  Java: [
    '*.class', '*.log', '*.jar', '*.war', '*.nar', '*.ear', '*.zip',
    '*.tar.gz', '*.rar', 'hs_err_pid*', 'replay_pid*',
    '.gradle/', 'build/', 'target/', '!.mvn/wrapper/maven-wrapper.jar',
    '*.ctxt', '.mtj.tmp/',
  ],
  CSharp: [
    'bin/', 'obj/', '*.user', '*.suo', '*.userosscache', '*.sln.docstates',
    '[Dd]ebug/', '[Rr]elease/', 'x64/', 'x86/', '[Bb]in/', '[Oo]bj/',
    '.vs/', '*.dll', '*.pdb', 'packages/', 'project.lock.json',
    'artifacts/', 'TestResults/',
  ],
  Ruby: [
    '*.gem', '*.rbc', '/.config', '/coverage/', '/InstalledFiles',
    '/pkg/', '/spec/reports/', '/spec/examples.txt', '/test/tmp/',
    '/test/version_tmp/', '/tmp/', '.bundle/', 'vendor/bundle',
    '/.yardoc/', '/_yardoc/', '/doc/', '/rdoc/', '.byebug_history',
  ],
  PHP: [
    '/vendor/', 'composer.phar', '.env', '.env.backup', '.phpunit.result.cache',
    '/.phpunit.cache', 'composer.lock', '*.log',
  ],
  C: [
    '*.o', '*.ko', '*.obj', '*.elf', '*.a', '*.la', '*.lo', '*.so',
    '*.so.*', '*.dylib', '*.exe', '*.out', '*.app', '*.gch', '*.pch',
    '*.lib', '*.dll', '*.dSYM/',
  ],
  'C++': [
    '*.o', '*.obj', '*.gch', '*.pch', '*.so', '*.so.*', '*.dylib',
    '*.dll', '*.a', '*.la', '*.lib', '*.exe', '*.out', '*.app',
    '*.i*86', '*.x86_64', '*.hex', '*.d', '*.slo', '*.lo',
  ],
  Swift: [
    '.DS_Store', '*/build/', '*.pbxuser', '*.mode1v3', '*.mode2v3',
    '*.perspectivev3', 'xcuserdata/', '*.xccheckout', '*.moved-aside',
    'DerivedData/', '*.hmap', '*.ipa', '*.dSYM.zip', '*.dSYM',
    '.build/', 'Packages/', '.swiftpm/', 'Pods/', 'Carthage/Build/',
  ],
  Kotlin: [
    '*.class', '.gradle/', 'build/', 'out/', '*.jar', 'local.properties',
    '.kotlin/', 'captures/', '*.iml',
  ],
  Dart: [
    '.dart_tool/', '.packages', 'build/', '.pub-cache/', '.pub/',
    'doc/api/', '*.dart.js', '*.info.json', '*.js_', '*.js.deps', '*.js.map',
  ],
  Elixir: [
    '/_build/', '/cover/', '/deps/', '/doc/', '/.fetch', 'erl_crash.dump',
    '*.ez', '*.beam', '/config/*.secret.exs', '.elixir_ls/',
  ],
  Scala: [
    '*.class', '*.log', 'target/', 'project/target/', 'project/project/',
    '.bloop/', '.metals/', '.bsp/', 'metals.sbt',
  ],

  // ---------- Frameworks ----------
  React: [
    'node_modules/', 'build/', 'dist/', '.env.local', '.env.development.local',
    '.env.test.local', '.env.production.local', 'npm-debug.log*',
    'yarn-debug.log*', 'yarn-error.log*', 'coverage/',
  ],
  NextJS: [
    'node_modules/', '.next/', 'out/', 'build/', '.vercel',
    '.env*.local', 'next-env.d.ts', '*.tsbuildinfo', 'coverage/',
  ],
  Vue: [
    'node_modules/', '/dist/', '.env.local', '.env.*.local',
    'npm-debug.log*', 'yarn-debug.log*', 'yarn-error.log*', 'pnpm-debug.log*',
    '*.local', '.cache/',
  ],
  Angular: [
    '/dist/', '/tmp/', '/out-tsc/', '/bazel-out', '/node_modules',
    'npm-debug.log', 'yarn-error.log', '.angular/cache', '.sass-cache/',
    '/connect.lock', '/coverage', '/libpeerconnection.log', 'testem.log',
  ],
  Svelte: [
    'node_modules/', '/build/', '/.svelte-kit/', '/package/',
    '.env', '.env.*', '!.env.example', 'vite.config.js.timestamp-*',
    'vite.config.ts.timestamp-*',
  ],
  Django: [
    '*.log', '*.pot', '*.pyc', '__pycache__/', 'local_settings.py',
    'db.sqlite3', 'db.sqlite3-journal', 'media/', 'staticfiles/',
    '/static/', '.env', '*.mo',
  ],
  Flask: [
    'instance/', '.webassets-cache', '*.pyc', '__pycache__/',
    '.env', 'flask_session/',
  ],
  Laravel: [
    '/vendor/', '/node_modules/', '/public/build/', '/public/hot',
    '/public/storage', '/storage/*.key', '.env', '.env.backup',
    '.phpunit.result.cache', 'Homestead.json', 'Homestead.yaml',
    'npm-debug.log', 'yarn-error.log',
  ],
  'Ruby on Rails': [
    '*.rbc', 'capybara-*.html', '/log/*', '/tmp/*', '/db/*.sqlite3',
    '/db/*.sqlite3-journal', '/public/system', '/coverage/',
    '/spec/tmp', '.byebug_history', '/config/master.key',
    '/storage/*', '!/storage/.keep', '/public/assets', '.bundle',
  ],
  'Spring Boot': [
    'target/', '!.mvn/wrapper/maven-wrapper.jar', 'HELP.md', '.gradle',
    'build/', '!gradle/wrapper/gradle-wrapper.jar', '*.log',
    '.idea/', '*.iml', '*.ipr',
  ],
  Flutter: [
    '.dart_tool/', '.flutter-plugins', '.flutter-plugins-dependencies',
    '.packages', '.pub-cache/', '.pub/', 'build/', '*.iml',
    '.idea/', '.gradle/', 'ios/Pods/', 'ios/.symlinks/',
    'android/.gradle/', 'android/local.properties',
  ],

  // ---------- IDEs / Editors / OS ----------
  'VisualStudioCode': [
    '.vscode/*', '!.vscode/settings.json', '!.vscode/tasks.json',
    '!.vscode/launch.json', '!.vscode/extensions.json',
    '!.vscode/*.code-snippets', '.history/', '*.vsix',
  ],
  JetBrains: [
    '.idea/', '*.iml', '*.ipr', '*.iws', 'out/', '.idea_modules/',
    'cmake-build-*/', 'atlassian-ide-plugin.xml', '.idea/**/usage.statistics.xml',
    '.idea/**/dictionaries', '.idea/**/shelf',
  ],
  Vim: [
    '*.swp', '*.swo', '*~', '.*.swp', '.*.swo', 'Session.vim',
    'Sessionx.vim', '.netrwhist', 'tags', '[._]*.un~',
  ],
  Emacs: [
    '*~', '\\#*\\#', '/.emacs.desktop', '/.emacs.desktop.lock', '*.elc',
    '.\\#*', '.org-id-locations', '*_archive', '/eshell/history',
    '/eshell/lastdir', '/elpa/', '*.rel',
  ],
  SublimeText: [
    '*.tmlanguage.cache', '*.tmPreferences.cache', '*.stTheme.cache',
    '*.sublime-workspace', '*.sublime-project', 'sftp-config.json',
    'sftp-config-alt*.json', 'Package Control.last-run',
    'Package Control.ca-list', 'Package Control.ca-bundle',
  ],
  macOS: [
    '.DS_Store', '.AppleDouble', '.LSOverride', 'Icon', '._*',
    '.DocumentRevisions-V100', '.fseventsd', '.Spotlight-V100',
    '.TemporaryItems', '.Trashes', '.VolumeIcon.icns',
    '.com.apple.timemachine.donotpresent', '.AppleDB', '.AppleDesktop',
    'Network Trash Folder', 'Temporary Items', '.apdisk',
  ],
  Windows: [
    'Thumbs.db', 'Thumbs.db:encryptable', 'ehthumbs.db', 'ehthumbs_vista.db',
    '*.stackdump', '[Dd]esktop.ini', '$RECYCLE.BIN/', '*.cab', '*.msi',
    '*.msix', '*.msm', '*.msp', '*.lnk',
  ],
  Linux: [
    '*~', '.fuse_hidden*', '.directory', '.Trash-*', '.nfs*',
  ],

  // ---------- Tooling / Build / Infra ----------
  Terraform: [
    '**/.terraform/*', '*.tfstate', '*.tfstate.*', 'crash.log',
    'crash.*.log', '*.tfvars', '*.tfvars.json', 'override.tf',
    'override.tf.json', '*_override.tf', '*_override.tf.json',
    '.terraformrc', 'terraform.rc', '.terraform.lock.hcl',
  ],
  Docker: [
    '.dockerignore', 'docker-compose.override.yml', '*.env', '.env',
  ],
  Gradle: [
    '.gradle', 'build/', '!gradle/wrapper/gradle-wrapper.jar',
    '!**/src/main/**/build/', '!**/src/test/**/build/', '.gradletasknamecache',
  ],
  Maven: [
    'target/', 'pom.xml.tag', 'pom.xml.releaseBackup', 'pom.xml.versionsBackup',
    'pom.xml.next', 'release.properties', 'dependency-reduced-pom.xml',
    'buildNumber.properties', '.mvn/timing.properties', '.mvn/wrapper/maven-wrapper.jar',
  ],
  Unity: [
    '/[Ll]ibrary/', '/[Tt]emp/', '/[Oo]bj/', '/[Bb]uild/', '/[Bb]uilds/',
    '/[Ll]ogs/', '/[Uu]ser[Ss]ettings/', '/[Mm]emoryCaptures/',
    '*.csproj', '*.unityproj', '*.sln', '*.tmp', '*.pidb.meta',
  ],
  'JupyterNotebooks': [
    '.ipynb_checkpoints', '*/.ipynb_checkpoints/*', 'profile_default/',
    'ipython_config.py', '*.ipynb~',
  ],
};

/** Group templates for the UI picker. */
export const GITIGNORE_GROUPS = [
  { label: 'Languages', items: ['Node', 'Python', 'Go', 'Rust', 'Java', 'CSharp', 'Ruby', 'PHP', 'C', 'C++', 'Swift', 'Kotlin', 'Dart', 'Elixir', 'Scala'] },
  { label: 'Frameworks', items: ['React', 'NextJS', 'Vue', 'Angular', 'Svelte', 'Django', 'Flask', 'Laravel', 'Ruby on Rails', 'Spring Boot', 'Flutter'] },
  { label: 'Editors & OS', items: ['VisualStudioCode', 'JetBrains', 'Vim', 'Emacs', 'SublimeText', 'macOS', 'Windows', 'Linux'] },
  { label: 'Tooling & Infra', items: ['Terraform', 'Docker', 'Gradle', 'Maven', 'Unity', 'JupyterNotebooks'] },
];

/** Pretty display names (the data keys are kept terse for code). */
export const GITIGNORE_LABELS = {
  CSharp: 'C#', NextJS: 'Next.js', VisualStudioCode: 'VS Code',
  JupyterNotebooks: 'Jupyter', 'C++': 'C++',
};
