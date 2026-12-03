// Optional local acceptance suite. Requires an installed Playwright package and running local preview.
import assert from 'node:assert/strict';
import { mkdirSync, writeFileSync } from 'node:fs';
const { chromium } = await import('playwright').catch(() => { throw new Error('Install optional Playwright: npm install --no-save --package-lock=false playwright; npx playwright install chromium'); });
const origin = process.env.TEST_ORIGIN ?? 'http://localhost:4173';
const base = new URL(origin);
if (!['localhost','127.0.0.1','[::1]'].includes(base.hostname)) throw new Error('Only local preview origins are allowed by this acceptance script.');
const preflight=await fetch(origin,{signal:AbortSignal.timeout(5000)}).catch(e=>{throw new Error(`Local preview unavailable: ${e.message}`)});
assert.ok(preflight.ok, `Local preview returned ${preflight.status}`);
const browser = await chromium.launch({headless:true,...(process.env.CHROMIUM_PATH?{executablePath:process.env.CHROMIUM_PATH}:{})});
const failures = [], results = [], pageErrors = [], a11yResults = [];
const {createRequire}=await import('node:module');
const require=createRequire(import.meta.url);
const axePath=require.resolve('axe-core/axe.min.js');
const record = async (name, fn) => {
  try {
    await fn();
    results.push({name,status:'pass'});
  } catch(e) {
    failures.push(name);
    const message=String(e);
    results.push({name,status:'fail',message});
    console.error('[FAIL] '+JSON.stringify({name,message}));
  }
};
const output = new URL('../qa-output/',import.meta.url);mkdirSync(output,{recursive:true});
const slugs=['peach-and-mango','ice-citrus-twist','mzansi-sunrise','tequila-sunrise-zero'];
const routes=['/','/products',...slugs.map(s=>`/products/${s}`),'/our-story','/for-the-chillers','/sip-n-chill','/where-to-buy','/contact','/responsible-drinking','/privacy-policy','/products/invalid','/invalid-route'];
try {
  const context=await browser.newContext({viewport:{width:1440,height:900}});
  // Deterministic local functional QA; external fonts, media and third-party links are excluded.
  await context.route('**/*', route=>{const u=new URL(route.request().url());return u.origin===base.origin?route.continue():route.abort();});
  const page=await context.newPage();
  page.setDefaultTimeout(6000);
  page.on('pageerror',error=>pageErrors.push({url:page.url(),message:error.message}));
  const scanA11y=async(name)=>{
    await page.addScriptTag({path:axePath});
    const scan=await page.evaluate(async()=>window.axe.run({runOnly:{type:'tag',values:['wcag2a','wcag2aa','wcag21a','wcag21aa','wcag22aa']}}));
    a11yResults.push({name,violations:scan.violations.map(v=>({id:v.id,impact:v.impact,description:v.description,nodes:v.nodes.map(n=>({target:n.target,summary:n.failureSummary}))})),incomplete:scan.incomplete.map(v=>({id:v.id,nodes:v.nodes.map(n=>n.target)}))});
    assert.equal(scan.violations.length,0,`${name}: ${scan.violations.map(v=>v.id).join(', ')}`);
  };
  const screenshot=async(name)=>{await page.evaluate(()=>document.fonts.ready);await page.screenshot({path:new URL(`${name}.png`,output).pathname,animations:'disabled',fullPage:false});};
  await record('direct deep-link age affirmation and rejection persistence',async()=>{
    await page.goto(origin+'/products/ice-citrus-twist?autostart=1');
    await page.getByRole('button',{name:'No, I am under 18'}).waitFor();
    await screenshot('age-gate');
    await page.getByRole('button',{name:'No, I am under 18'}).click();
    await page.reload();await page.getByRole('heading',{name:'Not for persons under 18'}).waitFor();
    assert.equal(await page.locator('#main-content').count(),0);
    await page.goto(origin+'/privacy-policy');await page.getByRole('heading',{name:'Privacy Policy',exact:true}).waitFor();
    await page.goto(origin+'/');await page.getByRole('button',{name:'Return to verification'}).click();
    await page.getByRole('button',{name:'Yes, I am 18 or older'}).click();await page.locator('#hero-heading').waitFor();
  });
  // Establish eligible state only via the actual age-affirmation interaction.
  await page.goto(origin+'/');
  const confirm=page.getByRole('button',{name:'Yes, I am 18 or older'});
  if(await confirm.isVisible()) await confirm.click();
  await record('desktop homepage screenshot',async()=>{await page.locator('#hero-heading').waitFor();await screenshot('home-desktop');});
  await record('homepage axe scan',async()=>scanA11y('homepage'));
  await record('flavour keyboard semantics and rapid selection',async()=>{
    await page.locator('#flavour-tab-peach-and-mango').focus();await page.keyboard.press('ArrowRight');
    assert.equal(await page.locator('#flavour-tab-ice-citrus-twist').getAttribute('aria-selected'),'true');
    assert.equal(await page.evaluate(()=>document.activeElement.id),'flavour-tab-ice-citrus-twist');
    for(const slug of [...slugs,...slugs].reverse()) await page.locator('#flavour-tab-'+slug).click();
    assert.equal(await page.locator('[role=tab][aria-selected=true]').count(),1);
    const active=await page.locator('[role=tab][aria-selected=true]').getAttribute('id');
    assert.equal(await page.locator('#flavour-stage-panel').getAttribute('aria-labelledby'),active);
  });
  await record('all 12 directed flavour changes: computed base foreground/background contrast',async()=>{
    const panel=page.locator('#flavour-stage-panel');
    const ratio=()=>panel.evaluate(el=>{const c=getComputedStyle(el);const lum=s=>{const rgb=s.match(/[\d.]+/g).slice(0,3).map(Number).map(x=>{x/=255;return x<=.04045?x/12.92:((x+.055)/1.055)**2.4});return .2126*rgb[0]+.7152*rgb[1]+.0722*rgb[2]};const a=lum(c.color),b=lum(c.backgroundColor);return (Math.max(a,b)+.05)/(Math.min(a,b)+.05);});
    for(const from of slugs)for(const to of slugs){if(from===to)continue;await page.locator('#flavour-tab-'+from).click();await page.locator('#flavour-tab-'+to).click();for(const delay of [0,50,100,250]){if(delay)await page.waitForTimeout(delay);assert.ok(await ratio()>=4.5,`${from} -> ${to} base contrast`);}}
  });
  await record('motion toggle preserves contact inputs and stockist search',async()=>{
    await page.goto(origin+'/contact');await page.locator('#contact-name').fill('Local QA');
    await page.locator('header [data-motion-toggle]').click();assert.equal(await page.locator('#contact-name').inputValue(),'Local QA');
    await page.goto(origin+'/where-to-buy');await page.locator('#stockist-search').fill('Boxer');
    await page.locator('header [data-motion-toggle]').click();assert.equal(await page.locator('#stockist-search').inputValue(),'Boxer');
  });
  await record('mobile drawer inertness and Escape dismissal',async()=>{
    await page.setViewportSize({width:390,height:844});await page.goto(origin+'/');
    await page.getByRole('button',{name:'Open navigation menu'}).click();
    await page.locator('#mobile-nav-drawer').waitFor();assert.equal(await page.locator('#root').getAttribute('inert'),'');
    await page.keyboard.press('Escape');await page.locator('#mobile-nav-drawer').waitFor({state:'detached'});
    assert.equal(await page.locator('#root').getAttribute('inert'),null);
  });
  await record('mobile navigation transfers focus to new page',async()=>{
    await page.goto(origin+'/');await page.getByRole('button',{name:'Open navigation menu'}).click();
    await page.locator('#mobile-nav-drawer').getByRole('link',{name:'Products',exact:true}).click();
    await page.waitForURL('**/products');await page.waitForFunction(()=>document.activeElement?.matches('main h1, #main-content'));
    assert.equal(await page.locator('#root').getAttribute('inert'),null);
  });
  await record('mobile homepage screenshot and axe scan',async()=>{await page.goto(origin+'/');await page.locator('#hero-heading').waitFor();await screenshot('home-mobile');await scanA11y('mobile-homepage');});
  await record('reduced-motion system preference',async()=>{await page.emulateMedia({reducedMotion:'reduce'});await page.waitForFunction(()=>document.documentElement.dataset.motionState==='reduced');await page.locator('#hero-heading').waitFor();await screenshot('home-reduced-motion');await page.emulateMedia({reducedMotion:'no-preference'});});
  for(const width of [320,360,375,390,430,768,1024,1280,1440,1920]) {
    await page.setViewportSize({width,height:width<600?844:900});
    for(const route of routes) await record(`${width}px ${route} layout`,async()=>{
      await page.goto(origin+route);await page.locator('#main-content').waitFor();
      await page.waitForFunction(()=>document.querySelector('main h1, main h2'));
      await page.evaluate(()=>document.fonts.ready);
      const overflow=await page.evaluate(()=>document.documentElement.scrollWidth-document.documentElement.clientWidth);
      assert.ok(overflow<=1,`Document overflow ${overflow}px`);
    });
  }
  await page.setViewportSize({width:1440,height:900});
  for(const route of ['/products',...slugs.map(s=>`/products/${s}`),'/contact','/where-to-buy','/privacy-policy','/invalid-route']) {
    await record(`axe ${route}`,async()=>{await page.goto(origin+route);await page.waitForSelector('main h1');await scanA11y(route);});
  }
  // 2.7: verify actual computed ink and solid backing, including nested controls.
  // This is a scoped DOM contrast check, not a pixel/occlusion audit or WCAG certification.
  const verifyInkFields=async(label)=>{
    const report=await page.evaluate(()=>{
      const canvas=document.createElement('canvas');canvas.width=canvas.height=1;
      const ctx=canvas.getContext('2d',{willReadFrequently:true});
      const rgba=s=>{ctx.clearRect(0,0,1,1);ctx.fillStyle='#000';ctx.fillStyle=s;ctx.fillRect(0,0,1,1);return Array.from(ctx.getImageData(0,0,1,1).data);};
      const lum=rgb=>rgb.slice(0,3).map(x=>x/255).map(x=>x<=.04045?x/12.92:((x+.055)/1.055)**2.4).reduce((a,x,i)=>a+x*[.2126,.7152,.0722][i],0);
      const contrast=(a,b)=>(Math.max(lum(a),lum(b))+.05)/(Math.min(lum(a),lum(b))+.05);
      const over=(fg,bg)=>{const a=fg[3]/255;return [0,1,2].map(i=>fg[i]*a+bg[i]*(1-a)).concat(255);};
      const failures=[];let checked=0,min=Infinity;
      for(const field of document.querySelectorAll('[data-contrast-surface]')){
        if(!field.getClientRects().length)continue;
        const base=rgba(getComputedStyle(field).backgroundColor);
        if(base[3]!==255){failures.push({field:field.tagName,reason:'not opaque'});continue;}
        const walker=document.createTreeWalker(field,NodeFilter.SHOW_TEXT);
        while(walker.nextNode()){
          const node=walker.currentNode,el=node.parentElement;
          if(!node.textContent.trim()||!el||el.closest('[data-contrast-surface]')!==field||el.closest('svg,button:disabled,[hidden]'))continue;
          const range=document.createRange();range.selectNodeContents(node);
          if(!range.getClientRects().length||getComputedStyle(el).visibility!=='visible')continue;
          let bg=base;const ancestors=[];let opacity=1;
          for(let p=el;p&&p!==field;p=p.parentElement)ancestors.push(p);
          for(const p of ancestors.reverse()){
            const style=getComputedStyle(p);bg=over(rgba(style.backgroundColor),bg);opacity*=Number(style.opacity);
          }
          const fg=rgba(getComputedStyle(el).color);fg[3]*=opacity*Number(getComputedStyle(field).opacity);
          const ratio=contrast(over(fg,bg),bg);checked++;min=Math.min(min,ratio);
          if(ratio<4.5)failures.push({text:node.textContent.trim().slice(0,80),ratio:Number(ratio.toFixed(3)),color:getComputedStyle(el).color});
        }
      }
      return {checked,min:checked?Number(min.toFixed(3)):null,failures};
    });
    console.log('[INK FIELD] '+JSON.stringify({label,...report}));
    assert.ok(report.checked>0,label+': no visible text checked');
    assert.deepEqual(report.failures,[],label+': protected text must reach 4.5:1');
  };
  for(const width of [390,1440]){
    await page.setViewportSize({width,height:width===390?844:900});
    await page.goto(origin+'/');await page.locator('#hero-heading').waitFor();
    for(const slug of slugs)await record(`2.7 ${width}px home ${slug} protected text`,async()=>{
      await page.locator('#flavour-tab-'+slug).click();
      for(const delay of [0,150,550]){
        if(delay)await page.waitForTimeout(delay);
        await verifyInkFields(`home ${width} ${slug} +${delay}ms`);
      }
    });
    for(const slug of slugs)await record(`2.7 ${width}px detail ${slug} protected text`,async()=>{
      await page.goto(origin+'/products/'+slug);await page.waitForSelector('main h1');await page.waitForTimeout(650);
      await verifyInkFields(`detail ${width} ${slug}`);
    });
    await record(`2.7 ${width}px catalogue protected text`,async()=>{
      await page.goto(origin+'/products');await page.waitForSelector('main h1');await page.waitForTimeout(650);
      await verifyInkFields(`catalogue ${width}`);
    });
  }


  // Explicitly regress the transient 3.628:1 CTA ink failure in run #28.
  for(const width of [390,1440])await record(`Atomic themed CTA colors across 12 directed changes at ${width}px`,async()=>{
    await page.setViewportSize({width,height:900});
    await page.goto(origin+'/');await page.locator('#hero-heading').waitFor();
    for(const from of slugs)for(const to of slugs){
      if(from===to)continue;
      await page.locator('#flavour-tab-'+from).click();
      await page.locator('#flavour-tab-'+to).click();
      for(const name of ['Where to Buy','Find Stockists']){
        const scope=name==='Where to Buy'?page.locator('.signature-hero'):page.locator('#flavour-stage-panel');
        const link=scope.getByRole('link',{name,exact:true});
        const css=await link.evaluate(el=>{
          const s=getComputedStyle(el);
          return s.transitionProperty.split(',').map(v=>v.trim());
        });
        assert.ok(!css.some(p=>['all','color','background-color'].includes(p)),name+': unsafe interpolated foreground/background '+css.join(','));
      }
      for(const delay of [0,100,150]){
        if(delay)await page.waitForTimeout(delay);
        await verifyInkFields(`${width}px ${from} -> ${to} +${delay}ms`);
      }
    }
  });
  if(base.pathname !== '/'){
    const prefix=base.pathname.replace(/\/$/,'')+'/';
    for(const width of [390,1440])await record(`Pages ${width}px rendered image loading and repository URLs`,async()=>{
      await page.setViewportSize({width,height:900});
      for(const route of ['/', '/products',...slugs.map(s=>'/products/'+s)]){
        await page.goto(origin+route);await page.waitForSelector('main h1');
        const result=await page.evaluate(async prefix=>{
          const imgs=[...document.querySelectorAll('img')];
          const failures=[];
          for(const img of imgs){
            img.loading='eager';
            for(const candidate of [img.getAttribute('src'),...(img.getAttribute('srcset')||'').split(',').map(s=>s.trim().split(/\s+/)[0])].filter(Boolean)){
              const url=new URL(candidate,location.href);
              if(url.origin===location.origin&&!url.pathname.startsWith(prefix))failures.push({candidate,reason:'outside repository path'});
            }
            try{await img.decode();if(!img.naturalWidth)failures.push({src:img.currentSrc,reason:'zero width'});}
            catch{failures.push({src:img.currentSrc,reason:'decode failed'});}
          }
          const icon=document.querySelector('link[rel="icon"]');
          if(icon&&!new URL(icon.href).pathname.startsWith(prefix))failures.push({src:icon.href,reason:'favicon outside repository'});
          return {count:imgs.length,failures};
        },prefix);
        assert.ok(result.count>0,route+': missing images');
        assert.deepEqual(result.failures,[],route+': '+JSON.stringify(result.failures));
      }
    });
  }

  // Regression from the published 1366px desktop screenshot: the heading focus
  // rectangle and artwork/copy collision must not reappear after flavour changes.
  await page.emulateMedia({reducedMotion:'reduce'});
  for(const [width,height] of [[1024,640],[1366,600],[1440,900],[1920,1080]]){
    await record(`Hero desktop ${width}x${height} composition and control focus`,async()=>{
      await page.setViewportSize({width,height});await page.goto(origin+'/');
      await page.locator('#hero-heading').waitFor();
      await page.evaluate(()=>document.fonts.ready);
      for(const slug of slugs){
        // Use actual shared hero selector; no direct theme-state manipulation.
        await page.locator('[aria-label="Switch hero flavour"] button').nth(slugs.indexOf(slug)).click();
        await page.evaluate(()=>window.scrollTo(0,0));
        const result=await page.locator('.signature-hero').evaluate(async el=>{
          const box=s=>el.querySelector(s).getBoundingClientRect();
          const can=el.querySelector('.signature-hero-can');await can.decode();
          const hero=el.getBoundingClientRect(),heading=box('#hero-heading'),copy=box('.signature-hero-copy');
          const product=box('.signature-hero-product'),image=can.getBoundingClientRect(),badge=box('.signature-hero-badge');
          const fields=[...el.querySelectorAll('[data-contrast-surface]')];
          const top=fields[0].getBoundingClientRect(),bottom=fields.at(-1).getBoundingClientRect();
          const overlaps=(a,b)=>a.left<b.right-1&&a.right>b.left+1&&a.top<b.bottom-1&&a.bottom>b.top+1;
          const h=el.querySelector('#hero-heading');h.focus({preventScroll:true});
          const headingStyle=getComputedStyle(h);
          return {copyClear:!overlaps(heading,image)&&!overlaps(copy,image)&&!overlaps(heading,badge)&&!overlaps(copy,badge),
            badgeClear:badge.top>=top.bottom-1&&badge.bottom<=bottom.top+1,
            productContained:image.top>=top.bottom-1&&image.bottom<=bottom.top+1&&image.left>=hero.left&&image.right<=hero.right,
            productColumn:product.left>=copy.right-1,headingRing:headingStyle.outlineStyle!=='none'||headingStyle.boxShadow!=='none',
            artworkMasked:getComputedStyle(el.querySelector('.signature-hero-art')).maskImage!=='none'};
        });
        assert.ok(result.copyClear&&result.badgeClear&&result.productContained&&result.productColumn&&result.artworkMasked&&!result.headingRing,slug+': '+JSON.stringify(result));
      }
      // Actual keyboard input must still render a visible focus indicator on a control.
      await page.keyboard.press('Tab');
      const focus=await page.evaluate(()=>{const el=document.activeElement,s=getComputedStyle(el);return {interactive:el.matches('a,button,input,select,textarea'),visible:s.outlineStyle!=='none'||s.boxShadow!=='none'};});
      assert.ok(focus.interactive&&focus.visible,JSON.stringify(focus));
    });
  }
  await page.emulateMedia({reducedMotion:'no-preference'});

  // Public smoke test identified the same programmatic heading outline on
  // the catalogue. Check every route without suppressing interactive focus.
  await record('All route headings retain semantic focus without decorative boxes',async()=>{
    await page.setViewportSize({width:1440,height:900});
    for(const route of routes){
      await page.goto(origin+route);
      const h=page.locator('main h1').first();
      await h.waitFor();
      await page.waitForFunction(()=>document.querySelector('main h1')?.getAttribute('tabindex')==='-1');
      await h.focus();
      const heading=await h.evaluate(el=>({focused:document.activeElement===el,outline:getComputedStyle(el).outlineStyle,shadow:getComputedStyle(el).boxShadow}));
      assert.deepEqual(heading,{focused:true,outline:'none',shadow:'none'},route);
    }
    await page.goto(origin+'/products');
    await page.locator('main h1').waitFor();
    const control=page.getByRole('button',{name:'All Products (4)',exact:true});
    await control.focus();
    await page.keyboard.press('Tab');
    const keyboard=await page.evaluate(()=>{const el=document.activeElement,s=getComputedStyle(el);return {interactive:el.matches('button,a[href],input,textarea,select,[tabindex="0"]'),visible:s.outlineStyle!=='none'||s.boxShadow!=='none'};});
    assert.ok(keyboard.interactive&&keyboard.visible,JSON.stringify(keyboard));
  });
  await record('uncaught application errors',async()=>assert.deepEqual(pageErrors,[]));
  await context.close();
} finally {await browser.close();writeFileSync(new URL('browser-results.json',output),JSON.stringify({scope:'Local functional checks with external requests blocked. Not a performance or WCAG certification.',results,pageErrors,a11yResults},null,2));}
for (const result of a11yResults) {
  for (const violation of result.violations) {
    console.error('[AXE] '+JSON.stringify({page:result.name,...violation}));
  }
  for (const incomplete of result.incomplete) {
    console.log('[AXE MANUAL REVIEW] '+JSON.stringify({page:result.name,...incomplete}));
  }
}
for (const error of pageErrors) console.error('[PAGE ERROR] '+JSON.stringify(error));
console.log(`${results.length-failures.length}/${results.length} browser assertions passed; ${failures.length} failed`);
if(failures.length) process.exitCode=1;
