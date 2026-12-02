/* Regenerates the CACHE name and ASSETS list in sw.js. The cache name is a
   hash of every precached file, so any change makes installed copies update.
   Splash screens and the share thumbnail are not precached (launch/sharing only).
   Run: node tools/build-sw.mjs */
import { readFileSync, writeFileSync, readdirSync, statSync } from 'node:fs';
import { createHash } from 'node:crypto';
import { join, relative } from 'node:path';

const root = new URL('..', import.meta.url).pathname;
const SKIP = [/^\./, /^tools\//, /^icons\/splash\//, /^icons\/og-image\.png$/, /^README\.md$/, /^sw\.js$/, /^CLAUDE\.md$/, /^docs\//, /^LICENSE/];
function walk(dir) {
  return readdirSync(dir).flatMap(n => {
    const p = join(dir, n), rel = relative(root, p);
    if (SKIP.some(r => r.test(rel))) return [];
    return statSync(p).isDirectory() ? walk(p) : [rel];
  });
}
const files = walk(root).sort();
const hash = createHash('sha256');
for (const f of files) hash.update(f).update(readFileSync(join(root, f)));
const cache = 'arbor-' + hash.digest('hex').slice(0, 10);
const assets = ['./', ...files.filter(f => f !== 'index.html')];
const sw = readFileSync(join(root, 'sw.js'), 'utf8');
const block = `/* --- generated:begin --- */\nconst CACHE = '${cache}';\nconst ASSETS = ${JSON.stringify(assets, null, 2).replace(/"/g, "'")};\n/* --- generated:end --- */`;
writeFileSync(join(root, 'sw.js'), sw.replace(/\/\* --- generated:begin --- \*\/[\s\S]*?\/\* --- generated:end --- \*\//, block));
console.log(cache, assets.length, 'files');
