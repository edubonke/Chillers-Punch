import assert from 'node:assert/strict';
import { existsSync, readFileSync, readdirSync } from 'node:fs';
const read = path => readFileSync(new URL(`../${path}`, import.meta.url), 'utf8');
const packageInfo = JSON.parse(read('package.json'));
const files = readdirSync(new URL('../src/', import.meta.url), { recursive: true }).filter(p=>/\.tsx?$/.test(p));
const source = files.filter(p=>!p.endsWith('.test.ts')).map(p=>read(`src/${p}`)).join('\n');
assert.ok(!/shouldBypassAgeGate|autostart=1|handleSimulateErrorCheck/.test(source));
assert.ok(!/from ['"](?:@google\/genai|express|dotenv)['"]/.test(source));
assert.ok(!['@google/genai','express','dotenv'].some(p=>p in packageInfo.dependencies));
assert.match(read('src/context/AgeGateContext.tsx'), /sessionStorage\.setItem\(AGE_STORAGE_KEY, 'under18'\)/);
assert.match(read('index.html'), /name="robots" content="noindex, nofollow, noarchive"/);
assert.match(read('public/robots.txt'), /Disallow: \//);
assert.match(read('src/index.css'), /\.flavour-transition\s*\{\s*transition: border-color/);
assert.ok(!existsSync(new URL('../public/sitemap.xml', import.meta.url)), 'Staging export should not have a production sitemap');
for (const name of ['peach-mango','ice-citrus-twist','mzansi-sunrise','tequila-sunrise-zero']) {
  for (const width of [240,360]) assert.ok(existsSync(new URL(`../public/assets/derived/${name}-${width}.webp`, import.meta.url)));
  assert.ok(existsSync(new URL(`../public/assets/official/${name}.webp`, import.meta.url)));
}
for (const file of ['vercel.json','tsconfig.strict.json','metadata.json']) JSON.parse(read(file));
console.log(`Static source assertions passed (${files.length} TypeScript source files inspected). Not a browser, build, or security certification.`);
const localAssets = new Set([...source.matchAll(/['"](\/assets\/[a-zA-Z0-9_./-]+\.(?:webp|jpg|jpeg|png|svg))['"]/g)].map(m=>m[1]));
for (const asset of localAssets) assert.ok(existsSync(new URL(`../public${asset}`,import.meta.url)), `Missing local asset ${asset}`);
assert.ok(!/dangerouslySetInnerHTML\s*=/.test(source),'Unexpected raw HTML injection');
for(const tag of source.matchAll(/<a\b[^>]*target="_blank"[^>]*>/g)) assert.match(tag[0],/rel="[^\"]*noopener[^\"]*"/,'External new-tab link missing noopener');
console.log(`${localAssets.size} literal asset references and static external-link checks passed.`);
