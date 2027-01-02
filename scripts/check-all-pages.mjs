// Exhaustive route/render smoke test for the generated artifact, not a manual
// conformance audit. Never navigate to an external site or submit any form.
import { chromium } from 'playwright';
import axe from 'axe-core';
import { readdir, mkdir, writeFile } from 'node:fs/promises';
import { join } from 'node:path';
import assert from 'node:assert/strict';

const base='http://127.0.0.1:4173', out='release-qa/all-pages', captures=join(out,'screens');
await mkdir(captures,{recursive:true});
async function paths(dir='dist'){
 const result=[];
 for(const e of await readdir(dir,{withFileTypes:true})){
  const p=join(dir,e.name);
  if(e.isDirectory())result.push(...await paths(p));
  else if(e.name==='index.html')result.push('/'+p.slice(5,-10).replaceAll('\\','/'));
 }
 return result;
}
const routes=[...(await paths()).sort(),'/404.html'];
const configurations=[
 {label:'desktop-light',viewport:{width:1440,height:1000},colorScheme:'light'},
 {label:'mobile-dark',viewport:{width:390,height:844},colorScheme:'dark',isMobile:true,hasTouch:true},
 {label:'narrow-light',viewport:{width:320,height:720},colorScheme:'light',isMobile:true,hasTouch:true}
];
const results=[]; let progress=0;
const browser=await chromium.launch({headless:true,args:['--disable-dev-shm-usage']});
try{
 await Promise.all(configurations.map(async ({label,...options})=>{
  const context=await browser.newContext({...options,deviceScaleFactor:1,reducedMotion:'reduce'});
  await context.route('**/*',route=>{
   if(route.request().url().startsWith(base+'/')||/^(data|blob):/.test(route.request().url()))return route.continue();
   return route.abort();
  });
  let next=0;
  await Promise.all(Array.from({length:2},async()=>{
   const page=await context.newPage();
   page.setDefaultTimeout(15000);
   let errors=[],bad=[],external=[];
   page.on('pageerror',e=>errors.push(String(e.message)));
   page.on('response',r=>{if(r.status()>=400)bad.push(r.status()+' '+r.url());});
   page.on('request',r=>{if(!r.url().startsWith(base+'/')&&!/^(data|blob):/.test(r.url()))external.push(r.url());});
   while(next<routes.length){
    const i=next++,route=routes[i],rec={label,route,issues:[]};
    errors=[];bad=[];external=[];
    try{
     const response=await page.goto(base+route,{waitUntil:'load'});
     await page.waitForLoadState('networkidle');
     await page.evaluate(()=>document.fonts.ready);
     Object.assign(rec,await page.evaluate(()=>{
      const main=document.querySelector('main')||document.body,root=document.documentElement,w=root.clientWidth;
      const visible=el=>{const r=el.getBoundingClientRect(),s=getComputedStyle(el);return r.width>0&&r.height>0&&s.display!=='none'&&s.visibility!=='hidden';};
      const offscreen=[...main.querySelectorAll('a,button,h1,h2,h3,p,pre,table,img,input,select')].filter(visible).filter(el=>{
       const r=el.getBoundingClientRect();
       if(r.right<=w+2&&r.left>=-2)return false;
       for(let p=el.parentElement;p&&p!==main;p=p.parentElement)if(['auto','scroll','hidden','clip'].includes(getComputedStyle(p).overflowX))return false;
       return true;
      }).slice(0,12).map(el=>({tag:el.tagName,text:el.innerText?.slice(0,75),left:Math.round(el.getBoundingClientRect().left),right:Math.round(el.getBoundingClientRect().right)}));
      return {title:document.title,headings:[...main.querySelectorAll('h1')].map(el=>el.innerText),viewport:w,documentWidth:root.scrollWidth,documentHeight:root.scrollHeight,brokenImages:[...document.images].filter(i=>i.complete&&!i.naturalWidth).map(i=>i.getAttribute('src')),offscreen,theme:root.dataset.theme||null,canonical:document.querySelector('link[rel=canonical]')?.href||null,robots:document.querySelector('meta[name=robots]')?.content||null};
     }));
     // Save every viewport, not just the home page. An overflow heuristic is
     // intentionally separate from the hard fail: manually review flags.
     const screenshot=label+'-'+String(i).padStart(3,'0')+'.jpg';
     await page.screenshot({path:join(captures,screenshot),type:'jpeg',quality:65,animations:'disabled'});
     rec.screenshot=screenshot;
     rec.status=response?.status();
     rec.runtimeErrors=[...errors];rec.failedResponses=[...bad];rec.externalRequests=[...external];
     if(rec.status!==200)rec.issues.push('status');
     if(rec.headings.length!==1||!rec.headings[0].trim())rec.issues.push('h1');
     if(rec.documentWidth>rec.viewport+2)rec.issues.push('document-overflow');
     if(rec.brokenImages.length)rec.issues.push('image');
     if(errors.length)rec.issues.push('runtime');
     if(bad.length)rec.issues.push('resource-response');
     if(external.length)rec.issues.push('external-request');
     // Run automated WCAG A/AA scans on every route in both core themes.
     // Narrow 320px is additional responsive coverage; not a duplicate axe run.
     if(label!=='narrow-light'){
      await page.addScriptTag({content:axe.source});
      const result=await page.evaluate(()=>window.axe.run({runOnly:{type:'tag',values:['wcag2a','wcag2aa','wcag21a','wcag21aa','wcag22aa']}}));
      rec.accessibility={violations:result.violations.map(v=>({id:v.id,impact:v.impact,nodes:v.nodes.map(n=>({target:n.target,summary:n.failureSummary,html:n.html.slice(0,400)}))})),incomplete:result.incomplete.map(v=>({id:v.id,count:v.nodes.length}))};
      if(rec.accessibility.violations.length)rec.issues.push('accessibility');
     }
    }catch(e){rec.issues.push('render-exception');rec.error=String(e.message).slice(0,1500);}
    results.push(rec);progress++;
    if(progress%30===0)console.log('Full-site audit',progress+'/'+routes.length*configurations.length,'views;',results.filter(r=>r.issues.length).length,'flagged');
   }
   await page.close();
  }));
  await context.close();
 }));
}finally{await browser.close();}
const report={checkedAt:new Date().toISOString(),routeCount:routes.length,configurations:configurations.map(x=>x.label),viewCount:results.length,accessibilityScanCount:results.filter(x=>x.accessibility).length,flaggedViews:results.filter(r=>r.issues.length).length,offscreenCandidates:results.filter(r=>r.offscreen?.length).length,records:results.sort((a,b)=>a.label.localeCompare(b.label)||a.route.localeCompare(b.route))};
await writeFile(join(out,'report.json'),JSON.stringify(report,null,2)+'\n');
console.log('Full-site QA:',JSON.stringify({...report,records:undefined}));
assert.equal(results.length,routes.length*configurations.length,'Missing test coverage');
assert.equal(report.flaggedViews,0,'Full-site audit flagged views; inspect JSON before release.');
