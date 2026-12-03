// Release 2.9: independent browser-engine smoke and accessibility checks.
// Local Pages distribution only; no external messages, media or transactions.
import assert from 'node:assert/strict';
import {createRequire} from 'node:module';
import {mkdirSync,writeFileSync} from 'node:fs';
import {chromium,firefox,webkit} from 'playwright';
const origin=process.env.TEST_ORIGIN||'http://127.0.0.1:4174/Chillers-Punch';
const base=new URL(origin);
assert.ok(['127.0.0.1','localhost','[::1]'].includes(base.hostname),'Local host required');
assert.ok((await fetch(origin+'/')).ok);
const require=createRequire(import.meta.url);
const axe=require.resolve('axe-core/axe.min.js');
const slugs=['peach-and-mango','ice-citrus-twist','mzansi-sunrise','tequila-sunrise-zero'];
const routes=['/','/products',...slugs.map(s=>'/products/'+s),'/our-story','/for-the-chillers','/sip-n-chill','/where-to-buy','/contact','/responsible-drinking','/privacy-policy','/invalid-route','/products/invalid'];
const engines={chromium,firefox,webkit};
const engine=process.env.BROWSER_ENGINE;
assert.ok(engine in engines,'Select chromium, firefox or webkit');
const results=[],manual=[],errors=[];
const browser=await engines[engine].launch({headless:true});
const record=async(name,fn)=>{try{await fn();results.push({name,pass:true});console.log('[PASS] '+engine+' '+name);}catch(e){results.push({name,pass:false,error:String(e)});console.error('[FAIL] '+JSON.stringify({engine,name,message:String(e)}));}};
const context=await browser.newContext({viewport:{width:1440,height:900},reducedMotion:'reduce'});
await context.route('**/*',r=>new URL(r.request().url()).origin===base.origin?r.continue():r.abort());
const page=await context.newPage();page.setDefaultTimeout(10000);
page.on('pageerror',e=>errors.push({url:page.url(),message:e.message}));
const go=async(route)=>{await page.goto(origin+route);await page.locator('main h1').first().waitFor();};
const accept=async()=>{await page.goto(origin+'/');await page.getByRole('button',{name:'Yes, I am 18 or older'}).click();await page.locator('#hero-heading').waitFor();};
const inspectAxe=async(route)=>{
  await page.addScriptTag({path:axe});
  const scan=await page.evaluate(()=>window.axe.run({runOnly:{type:'tag',values:['wcag2a','wcag2aa','wcag21a','wcag21aa','wcag22aa']}}));
  const violations=scan.violations.map(v=>({id:v.id,nodes:v.nodes.map(n=>({target:n.target,summary:n.failureSummary}))}));
  for(const v of scan.incomplete)manual.push({route,id:v.id,targets:v.nodes.map(n=>n.target)});
  assert.deepEqual(violations,[],route+' automated axe violations');
};
try{
  await record('age gate keyboard containment and rejected reload',async()=>{
    await page.goto(origin+'/products/peach-and-mango');
    await page.getByRole('dialog').waitFor();
    const gate=page.getByRole('dialog');
    const first=gate.getByRole('button',{name:'Yes, I am 18 or older'});
    await first.focus();await page.keyboard.press('Shift+Tab');
    assert.ok(await gate.evaluate(el=>el.contains(document.activeElement)));
    for(let i=0;i<10;i++){await page.keyboard.press('Tab');assert.ok(await gate.evaluate(el=>el.contains(document.activeElement)));}
    await page.getByRole('button',{name:'No, I am under 18'}).click();
    await page.reload();await page.getByRole('heading',{name:'Not for persons under 18'}).waitFor();
    assert.equal(await page.locator('#main-content').count(),0);
    await go('/privacy-policy');
    await page.goto(origin+'/');await page.getByRole('button',{name:'Return to verification'}).click();
  });
  await accept();
  await record('all direct routes and heading semantics',async()=>{
    for(const route of routes){
      await go(route);const h=page.locator('main h1').first();
      assert.ok((await h.textContent()).trim(),route);
      assert.equal(await page.locator('main').count(),1,route);
      const response=await page.reload();await h.waitFor();
      assert.equal(response.status(),route.includes('invalid')?404:200,route);
    }
  });
  await record('desktop hero all flavours and image decoding',async()=>{
    await go('/');
    for(const slug of slugs){
      await page.locator('#flavour-tab-'+slug).click();
      assert.equal(await page.locator('#flavour-tab-'+slug).getAttribute('aria-selected'),'true');
      const image=page.locator('.signature-hero-can');
      await image.evaluate(el=>el.decode());
      assert.ok(await image.evaluate(el=>el.naturalWidth>0&&el.getBoundingClientRect().height>0));
    }
  });
  await record('catalogue category controls',async()=>{
    await go('/products');
    for(const name of ['Spirit Coolers · 5% Vol (3)','Zero Alcohol · 0.0% Vol (1)','All Products (4)']){
      const b=page.getByRole('button',{name,exact:true});
      await b.click();assert.equal(await b.getAttribute('aria-pressed'),'true');
    }
  });
  await record('contact draft is local and explicitly unsent',async()=>{
    await go('/contact');
    await page.locator('#contact-name').fill('QA Example');
    await page.locator('#contact-email').fill('qa@example.invalid');
    await page.locator('#contact-topic').selectOption('General Brand Inquiry');
    await page.locator('#contact-message').fill('Local synthetic release readiness test. Do not send.');
    await page.locator('#contact-popia').check();
    await page.getByRole('button',{name:'Prepare Direct Email'}).click();
    await page.locator('#contact-draft-status').waitFor();
    assert.match(await page.locator('#contact-draft-status').textContent(),/Not Sent Yet/i);
    const href=await page.getByRole('link',{name:'Open Email App to Send'}).getAttribute('href');
    assert.match(href,/^mailto:/);assert.ok(decodeURIComponent(href).includes('qa@example.invalid'));
    // Never open the mailto link.
  });
  await record('click-to-load media remains absent until opt-in',async()=>{
    await go('/sip-n-chill');
    assert.equal(await page.locator('iframe').count(),0);
    await page.getByRole('button',{name:'Load & Watch Episode'}).click();
    const frame=page.locator('iframe');await frame.waitFor();
    assert.match(await frame.getAttribute('src'),/^https:\/\/www\.youtube-nocookie\.com\/embed\//);
    await page.getByRole('button',{name:'Unload Player'}).click();
    assert.equal(await page.locator('iframe').count(),0);
  });
  await record('mobile navigation containment, Escape and destination focus',async()=>{
    await page.setViewportSize({width:390,height:844});await go('/');
    const menu=page.getByRole('button',{name:'Open navigation menu'});
    await menu.click();
    const drawer=page.locator('#mobile-nav-drawer');await drawer.waitFor();
    assert.equal(await page.locator('#root').getAttribute('inert'),'');
    await page.keyboard.press('Escape');await drawer.waitFor({state:'detached'});
    assert.equal(await page.locator('#root').getAttribute('inert'),null);
    await menu.click();await drawer.getByRole('link',{name:'Products',exact:true}).click();
    await page.waitForURL('**/products');await page.waitForFunction(()=>document.activeElement?.matches('main h1,#main-content'));
  });
  for(const width of [320,390,768,1366])await record('reflow '+width+' CSS px',async()=>{
    await page.setViewportSize({width,height:width<600?844:900});
    for(const route of routes){await go(route);const layout=await page.evaluate(()=>{const width=document.documentElement.clientWidth;return {overflow:document.documentElement.scrollWidth-width,offenders:[...document.querySelectorAll('main *')].map(el=>({el,r:el.getBoundingClientRect()})).filter(({el,r})=>r.width>0&&r.right>width+1&&!el.closest('[aria-hidden=true]')).map(({el,r})=>({tag:el.tagName,className:typeof el.className==='string'?el.className.slice(0,180):'',right:Math.round(r.right),scrollWidth:el.scrollWidth,clientWidth:el.clientWidth})).slice(0,20)};});assert.ok(layout.overflow<=1,route+' '+JSON.stringify(layout));}
  });
  for(const route of ['/','/products','/products/peach-and-mango','/contact','/privacy-policy'])await record('axe '+route,async()=>{
    await page.setViewportSize({width:1440,height:900});await go(route);await inspectAxe(route);
  });
  await record('reduced motion state',async()=>{await go('/');await page.waitForFunction(()=>document.documentElement.dataset.motionState==='reduced');});
  await record('no uncaught application errors',async()=>assert.deepEqual(errors,[]));
}finally{
  await context.close();await browser.close();
  mkdirSync('qa-output',{recursive:true});
  writeFileSync('qa-output/compat-'+engine+'.json',JSON.stringify({engine,results,manual,errors},null,2));
}
for(const finding of manual)console.log('[MANUAL REVIEW] '+JSON.stringify({engine,...finding}));
const passed=results.filter(x=>x.pass).length;
console.log('[COMPATIBILITY] '+JSON.stringify({engine,passed,total:results.length,failed:results.length-passed,manualReview:manual.length}));
if(passed!==results.length)process.exitCode=1;
