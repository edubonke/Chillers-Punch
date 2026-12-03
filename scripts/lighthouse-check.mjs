// Local-only Lighthouse lab measurements; not field Core Web Vitals.
import assert from 'node:assert/strict';
import {mkdirSync,writeFileSync} from 'node:fs';
import lighthouse from 'lighthouse';
import puppeteer from 'puppeteer-core';
import {chromium} from 'playwright';
const origin=process.env.TEST_ORIGIN ?? 'http://127.0.0.1:4173';
const url=new URL(origin);
assert.ok(['localhost','127.0.0.1','[::1]'].includes(url.hostname),'Local preview only');
assert.ok((await fetch(origin,{signal:AbortSignal.timeout(5000)})).ok);
const output=new URL('../qa-output/',import.meta.url);mkdirSync(output,{recursive:true});
const browser=await puppeteer.launch({headless:true,executablePath:chromium.executablePath(),args:['--no-sandbox','--disable-dev-shm-usage']});
const summaries=[];
try {
  for(const mode of ['age-gate','eligible-home']){
    const context=await browser.createBrowserContext();
    try {
      const page=await context.newPage();
      if(mode==='eligible-home'){
        await page.goto(origin,{waitUntil:'domcontentloaded'});
        await page.waitForSelector('#age-gate-heading');
        let confirm;
        for(const b of await page.$$('button')){
          if(await b.evaluate(el=>el.textContent.trim()==='Yes, I am 18 or older')){confirm=b;break;}
        }
        assert.ok(confirm,'Age affirmation button not found');
        await confirm.click();await page.waitForSelector('#hero-heading');
      }
      const result=await lighthouse(origin,{
        logLevel:'error',output:'json',
        onlyCategories:['performance','accessibility','best-practices'],
        disableStorageReset:mode==='eligible-home',
        maxWaitForLoad:45000,
      },undefined,page);
      assert.ok(result?.lhr,'Missing Lighthouse result');
      const lhr=result.lhr;
      assert.ok(!lhr.runtimeError,lhr.runtimeError?.message);
      const expected=mode==='eligible-home'?'#hero-heading':'#age-gate-heading';
      await page.waitForSelector(expected,{timeout:6000});
      const metrics=Object.fromEntries(['largest-contentful-paint','cumulative-layout-shift','total-blocking-time','first-contentful-paint','speed-index'].map(key=>[key,lhr.audits[key]?.numericValue??null]));
      const scores=Object.fromEntries(Object.entries(lhr.categories).map(([name,value])=>[name,value.score===null?null:Math.round(value.score*100)]));
      const issues=Object.values(lhr.audits).filter(x=>typeof x.score==='number'&&x.score<0.9&&x.scoreDisplayMode!=='informative').map(x=>({id:x.id,score:x.score,displayValue:x.displayValue??null})).slice(0,40);
      const summary={mode,scores,metrics,issues,lighthouseVersion:lhr.lighthouseVersion,formFactor:lhr.configSettings.formFactor,throttlingMethod:lhr.configSettings.throttlingMethod,storageReset:!lhr.configSettings.disableStorageReset};
      summaries.push(summary);console.log('[LIGHTHOUSE] '+JSON.stringify(summary));
      writeFileSync(new URL('lighthouse-'+mode+'.json',output),JSON.stringify(lhr));
    } finally {await context.close();}
  }
} finally {await browser.close();writeFileSync(new URL('lighthouse-summary.json',output),JSON.stringify(summaries,null,2));}
