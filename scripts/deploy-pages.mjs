import { execSync } from 'node:child_process';
import fs from 'node:fs';
import path from 'node:path';

const ROOT = process.cwd();
const DIST = path.join(ROOT, 'dist');
const ENV_FILE = path.join(ROOT, '.env');
const SCREENSHOTS_SRC = path.join(ROOT, 'docs', 'screenshots');
const SCREENSHOTS_DEST = path.join(DIST, 'docs', 'screenshots');
const REPO_URL = 'https://github.com/elCordones/claqueta.git';

function readLocalEnvTokens() {
  if (!fs.existsSync(ENV_FILE)) return [];
  const tokens = [];
  const content = fs.readFileSync(ENV_FILE, 'utf8');
  for (const line of content.split(/\r?\n/)) {
    const trimmed = line.trim();
    if (!trimmed || trimmed.startsWith('#')) continue;
    const match = trimmed.match(/^(?:VITE_TMDB_READ_TOKEN|TMDB_READ_TOKEN|TMDB_TOKEN)\s*=\s*(.*)$/);
    if (match) {
      const value = match[1].trim().replace(/^['"]|['"]$/g, '');
      if (value && value.length >= 8) tokens.push(value);
    }
  }
  return tokens;
}

function walkFiles(dir) {
  const results = [];
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    if (entry.name === '.git') continue;
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) {
      results.push(...walkFiles(full));
    } else {
      results.push(full);
    }
  }
  return results;
}

const localTokens = readLocalEnvTokens();
const cleanEnv = { ...process.env, VITE_TMDB_READ_TOKEN: '', TMDB_READ_TOKEN: '', TMDB_TOKEN: '' };

console.log('1/5 Type-checking and building production bundle (without local TMDB secret)...');
execSync('npx tsc --noEmit', { cwd: ROOT, env: cleanEnv, stdio: 'inherit' });
execSync('npx vite build', { cwd: ROOT, env: cleanEnv, stdio: 'inherit' });

console.log('2/5 Copying Open Graph screenshots and adding .nojekyll...');
if (fs.existsSync(SCREENSHOTS_SRC)) {
  fs.mkdirSync(SCREENSHOTS_DEST, { recursive: true });
  fs.cpSync(SCREENSHOTS_SRC, SCREENSHOTS_DEST, { recursive: true });
}
fs.writeFileSync(path.join(DIST, '.nojekyll'), '');

console.log('3/5 Auditing dist/ to ensure zero secret leakage...');
if (localTokens.length > 0) {
  const textExts = new Set(['.html', '.js', '.css', '.json', '.svg', '.txt']);
  for (const file of walkFiles(DIST)) {
    if (!textExts.has(path.extname(file).toLowerCase())) continue;
    const text = fs.readFileSync(file, 'utf8');
    for (const token of localTokens) {
      if (text.includes(token)) {
        console.error(`ABORTED: Local TMDB token leaked into ${path.relative(ROOT, file)}!`);
        process.exit(1);
      }
    }
  }
}
console.log('Audit passed: 0 secret hits in dist/.');

console.log('4/5 Publishing dist/ to orphan branch gh-pages...');
const distGit = path.join(DIST, '.git');
if (fs.existsSync(distGit)) {
  fs.rmSync(distGit, { recursive: true, force: true });
}

try {
  execSync('git init -b gh-pages', { cwd: DIST, stdio: 'inherit' });
  execSync('git add -A', { cwd: DIST, stdio: 'inherit' });
  execSync('git commit -m "chore: deploy Claqueta to GitHub Pages"', { cwd: DIST, stdio: 'inherit' });
  execSync(`git push -f ${REPO_URL} gh-pages:gh-pages`, { cwd: DIST, stdio: 'inherit' });
} finally {
  console.log('5/5 Cleaning temporary dist/.git...');
  if (fs.existsSync(distGit)) {
    fs.rmSync(distGit, { recursive: true, force: true });
  }
}

console.log('Deploy complete -> https://elcordones.github.io/claqueta/');
