import assert from 'node:assert/strict';
import {mkdirSync,readFileSync,writeFileSync,readdirSync} from 'node:fs';
import {resolve} from 'node:path';
const root=resolve('dist');
const html=readFileSync(resolve(root,'index.html'),'utf8');
const base='/Chillers-Punch/';
assert.ok(html.includes(base+'assets/'),'Expected repository-scoped compiled assets');
assert.ok(html.includes('noindex, nofollow, noarchive'),'Preserve concept indexing restriction');
for (const file of readdirSync(resolve(root,'assets'),{recursive:true}).filter(f=>/\.(js|css)$/.test(f))) {
  const code=readFileSync(resolve(root,'assets',file),'utf8');
  assert.ok(!/(?:["'\x60]|,\s+)\/assets\/(official|derived)\//.test(code),'Unprefixed public assets in '+file);
}
const routes=['products','products/peach-and-mango','products/ice-citrus-twist','products/mzansi-sunrise','products/tequila-sunrise-zero','our-story','for-the-chillers','sip-n-chill','where-to-buy','contact','responsible-drinking','privacy-policy'];
for(const route of routes){
  const dir=resolve(root,route);mkdirSync(dir,{recursive:true});writeFileSync(resolve(dir,'index.html'),html);
}
writeFileSync(resolve(root,'404.html'),html);
writeFileSync(resolve(root,'.nojekyll'),'');
console.log('Prepared '+routes.length+' direct-link route entry points and custom 404. Repository base '+base);
