// Read-only end-to-end checks on the built site. No wallet, service login,
// external site navigation or user-provided data is used.
import { chromium, firefox, webkit } from 'playwright';
import axe from 'axe-core';
import assert from 'node:assert/strict';
import { mkdir, readFile, readdir, writeFile } from 'node:fs/promises';
import { join } from 'node:path';
import { directoryEntries } from './portal-content.mjs';

const base = 'http://127.0.0.1:4173';
const output = 'release-qa';
await mkdir(output, { recursive: true });
const report = { checkedAt: new Date().toISOString(), checks: [], accessibility: [], performance: [], issues: [] };
const routes = ['/', '/ecosystem/', ...directoryEntries.map(x => x.route), '/documentation/network-specifications/', '/wallets/wallet-guide/', '/nodes/node-guide/', '/mining/mining-overview/', '/404.html'];
const urlPath = (url) => new URL(url, base).pathname;
const ensure = (value, message) => assert.ok(value, message);
const log = (label, name, details) => { report.checks.push({ label, name, details, result: 'pass' }); console.log('PASS', label, name); };
async function check(label, name, fn) {
  try { log(label, name, await fn()); }
  catch (e) { const message = String(e.message || e); report.issues.push({ label, name, message }); console.error('FAIL', label, name, message.slice(0, 200)); }
}
const searchButton = p => p.locator('site-search button[data-open-modal]');
const searchInput = p => p.locator('site-search dialog input[type="text"], site-search dialog input[type="search"]').first();
const searchDialog = p => p.locator('site-search dialog');
const primary = p => p.locator('.hero .sl-link-button.primary');

// Give asynchronous search and code-block initialization time to finish.
// Real navigation can cancel document-owned imports; do not mistake those
// artificial immediate-back transitions for an initialized page failure.
async function settle(page) {
  await page.waitForLoadState('networkidle');
  await page.evaluate(() => document.fonts.ready);
}
async function goto(page, path) {
  const response = await page.goto(base + path, { waitUntil: 'load' });
  ensure(response?.ok(), path + ' failed with ' + response?.status());
  await settle(page);
  return response;
}
async function axeCheck(page, label, route) {
  await page.addScriptTag({ content: axe.source });
  const result = await page.evaluate(() => window.axe.run({ runOnly: { type: 'tag', values: ['wcag2a', 'wcag2aa', 'wcag21a', 'wcag21aa', 'wcag22aa'] } }));
  const violations = result.violations.map(v => ({ id: v.id, impact: v.impact, description: v.description,
    nodes: v.nodes.map(n => ({ target: n.target, summary: n.failureSummary, html: n.html.slice(0, 350) })) }));
  report.accessibility.push({ label, route, passedRules: result.passes.length, incompleteRules: result.incomplete.map(x=>x.id), violations });
  ensure(!violations.length, violations.map(x=>x.id+': '+x.nodes.length).join(', '));
}
async function noindexRoutes(dir = 'dist', root = dir) {
  const result = [];
  for (const entry of await readdir(dir, { withFileTypes: true })) {
    const p = join(dir,entry.name);
    if (entry.isDirectory()) result.push(...await noindexRoutes(p, root));
    else if (entry.name.endsWith('.html') && /<meta\b[^>]*name=["']robots["'][^>]*content=["'][^"']*noindex/i.test(await readFile(p,'utf8'))) {
      const route = '/' + p.slice(root.length + 1).replace(/index\.html$/, '');
      result.push(route);
    }
  }
  return result;
}
const hidden = new Set(await noindexRoutes());
const configs = [
  { engine: chromium, label: 'chromium-desktop-light', viewport: { width: 1440, height: 1000 }, colorScheme: 'light' },
  { engine: chromium, label: 'chromium-mobile-dark', viewport: { width: 390, height: 844 }, isMobile: true, hasTouch: true, colorScheme: 'dark' },
  { engine: firefox, label: 'firefox-desktop-dark', viewport: { width: 1366, height: 900 }, colorScheme: 'dark' },
  { engine: webkit, label: 'webkit-mobile-light', viewport: { width: 320, height: 720 }, isMobile: true, hasTouch: true, colorScheme: 'light' },
];
for (const {engine,label,...options} of configs) {
  let browser;
  try {
    browser = await engine.launch({headless:true});
    const context = await browser.newContext({...options, reducedMotion:'reduce'});
    const page = await context.newPage();
    page.setDefaultTimeout(12000);
    const runtimeErrors = new Set(), sameOriginFailures = new Set(), outbound = new Set(), searchModuleRequests = [];
    // This website is static. Block requests to external hosts so the QA run
    // cannot contact listed services, including via inadvertent redirects.
    await context.route('**/*', route => {
      const u = new URL(route.request().url());
      if (u.origin === base || ['data:', 'blob:'].includes(u.protocol)) return route.continue();
      outbound.add(u.origin); return route.abort();
    });
    page.on('pageerror', e => runtimeErrors.add(page.url()+' '+String(e.stack || e.message)));
    page.on('request', r => { if(urlPath(r.url()) === '/pagefind/pagefind.js') searchModuleRequests.push(r.url()); });
    page.on('response', r => { if (r.url().startsWith(base + '/') && r.status() >= 400) sameOriginFailures.add(r.status()+' '+urlPath(r.url())); });
    page.on('requestfailed', r => { if (r.url().startsWith(base + '/') && !/aborted|cancelled/i.test(r.failure()?.errorText || '')) sameOriginFailures.add('network '+urlPath(r.url())+' '+r.failure()?.errorText); });
    await check(label,'route headings, responsive layouts, images', async () => {
      for (const route of routes) {
        await goto(page,route);
        const info = await page.evaluate(() => ({
          title: document.querySelector('h1')?.textContent.trim(),
          viewport: document.documentElement.clientWidth,
          width: document.documentElement.scrollWidth,
          brokenImages: [...document.images].filter(i=>!i.complete||!i.naturalWidth).map(i=>i.src),
        }));
        ensure(info.title, route+' missing heading');
        ensure(info.width <= info.viewport + 2, route+' horizontal overflow '+info.width+'/'+info.viewport);
        ensure(!info.brokenImages.length, route+' broken images '+info.brokenImages.join(', '));
      }
      return routes.length+' routes';
    });
    await check(label,'home → ecosystem → all directory entries; real navigation', async () => {
      await goto(page,'/');
      await primary(page).focus();
      const outline = await primary(page).evaluate(el=>({style:getComputedStyle(el).outlineStyle,width:getComputedStyle(el).outlineWidth}));
      // Keyboard activation of the actual CTA, not a scripted route change.
      ensure(outline.style !== 'none' && parseFloat(outline.width) >= 1, 'Primary link has no visible keyboard outline');
      await primary(page).press('Enter');
      await page.waitForURL('**/ecosystem/'); await settle(page);
      ensure(await page.locator('.archive-directory-card').count()===8,'Directory cards missing');
      for (const item of directoryEntries) {
        const card=page.locator('.archive-directory-card[href="'+item.route+'"]');
        await card.click();
        await page.waitForURL('**'+item.route); await settle(page);
        ensure(await page.locator('main h1').count()===1,'No destination heading '+item.route);
        await page.goBack({waitUntil:'load'});
        await page.waitForURL('**/ecosystem/'); await settle(page);
      }
      return {cards:8,keyboardOutline:outline};
    });
    await check(label,'sidebar navigation, mobile menu, theme persistence',async()=>{
      await goto(page,'/ecosystem/');
      const mobile=options.viewport.width<800;
      if(mobile) {
        const toggle=page.locator('button[popovertarget="starlight__sidebar"],button.sl-menu-button,starlight-menu-button button').first();
        await toggle.click();
      }
      const sidebar=page.locator('#starlight__sidebar, nav.sidebar-pane, .sidebar-content').first();
      const navLink=sidebar.locator('a[href="/ecosystem/community-projects/"]').first();
      await navLink.click();
      await page.waitForURL('**/ecosystem/community-projects/'); await settle(page);
      await goto(page,'/');
      const theme=page.locator('starlight-theme-select select:visible').first();
      const chosen=options.colorScheme==='dark'?'light':'dark';
      await theme.selectOption(chosen);
      ensure(await page.locator('html').getAttribute('data-theme')===chosen,'Theme did not change');
      await primary(page).click(); await page.waitForURL('**/ecosystem/'); await settle(page);
      ensure(await page.locator('html').getAttribute('data-theme')===chosen,'Theme preference lost on navigation');
      await page.reload({waitUntil:'load'}); await settle(page);
      ensure(await page.locator('html').getAttribute('data-theme')===chosen,'Theme preference lost on reload');
      await goto(page,'/');
      await page.locator('starlight-theme-select select:visible').first().selectOption('auto');
      return { mobile, theme:chosen };
    });
    await check(label,'ordinary navigation does not initialize search', async () => {
      for (const route of ['/','/ecosystem/','/ecosystem/community-projects/','/','/ecosystem/']) {
        await page.goto(base+route,{waitUntil:'domcontentloaded'});
      }
      await settle(page);
      ensure(!searchModuleRequests.length,'Search module loaded before search opened');
      return {rapidNavigations:5,searchModuleRequests:0};
    });
    await check(label,'search modal, result navigation, keyboard dismissal', async () => {
      await goto(page,'/');
      const button=searchButton(page);
      await button.click();
      await searchInput(page).waitFor({state:'visible'});
      ensure(searchModuleRequests.length>0,'Search module not loaded when dialog opened');
      await searchInput(page).fill('BC2 Radio');
      const result=searchDialog(page).locator('a[href*="/ecosystem/community-projects"]').first();
      await result.waitFor({state:'visible',timeout:20000});
      await result.click();
      await page.waitForURL('**/ecosystem/community-projects/**'); await settle(page);
      ensure((await page.locator('main').innerText()).includes('BC2 Radio'),'Wrong search destination');
      await searchButton(page).focus(); await searchButton(page).press('Enter');
      await searchInput(page).waitFor({state:'visible'});
      await page.keyboard.press('Escape');
      await searchDialog(page).waitFor({state:'hidden'});
      return {open:true,query:'BC2 Radio',navigated:true,dismissed:true};
    });
    await check(label,'Pagefind current pages and noindex exclusion',async()=>{
      await goto(page,'/');
      const results=await page.evaluate(async()=>{
        const pf=await import('/pagefind/pagefind.js');
        const out={};
        for (const term of ['BC2 Radio','BitcoinII','verification','mining pool','network specifications','zzmorebc2nonexistentqueryzz']) {
          const s=await pf.search(term);
          out[term]=await Promise.all(s.results.map(async r=>(await r.data()).url));
        }
        return out;
      });
      ensure(results['BC2 Radio'].some(x=>urlPath(x)==='/ecosystem/community-projects/'),'Community page unsearchable');
      ensure(results['network specifications'].some(x=>urlPath(x)==='/documentation/network-specifications/'),'Technical docs unsearchable');
      ensure(!results.zzmorebc2nonexistentqueryzz.length,'Unexpected nonexistent search result');
      const paths=new Set(Object.values(results).flat().map(urlPath));
      const leaked=[...paths].filter(p=>hidden.has(p));
      ensure(!leaked.length,'Hidden search results: '+leaked.join(', '));
      return {queries:Object.fromEntries(Object.entries(results).map(([k,v])=>[k,v.length])),distinctPublicResults:paths.size,excludedNoindexRoutes:hidden.size};
    });
    await check(label,'404 recovery navigation, noindex, original brand',async()=>{
      await goto(page,'/404.html');
      ensure((await page.locator('h1').innerText()).includes('Page not found'),'404 message missing');
      ensure((await page.locator('meta[name="robots"]').getAttribute('content')).includes('noindex'),'404 indexable');
      await page.getByRole('link',{name:'Explore the ecosystem'}).click();
      await page.waitForURL('**/ecosystem/'); await settle(page);
      return {recoverable:true};
    });
    if(label==='chromium-desktop-light') {
      await check(label,'search load failure and reload recovery',async()=>{
        const probe=await context.newPage();
        const errors=[];
        probe.on('pageerror',e=>errors.push(String(e.message)));
        try {
          await probe.route('**/pagefind/pagefind.js',r=>r.abort('failed'));
          await goto(probe,'/');
          await searchButton(probe).click();
          await probe.getByRole('button',{name:'Reload to retry'}).waitFor({state:'visible'});
          ensure((await probe.locator('[data-search-status]').innerText()).includes('Search could not load'),'No recovery message');
          await probe.unroute('**/pagefind/pagefind.js');
          await Promise.all([probe.waitForNavigation({waitUntil:'load'}),probe.getByRole('button',{name:'Reload to retry'}).click()]);
          await searchButton(probe).click();
          await searchInput(probe).waitFor({state:'visible'});
          ensure(!errors.length,'Uncaught search load error '+errors.join('; '));
          return {handledFailure:true,recovered:true};
        } finally { await probe.close(); }
      });
    }
    // Automated WCAG checks supplement (not replace) human testing.
    if (label.startsWith('chromium')) {
      for (const route of ['/', '/ecosystem/', '/ecosystem/community-projects/', '/documentation/network-specifications/', '/wallets/wallet-guide/', '/404.html']) {
        await check(label,'accessibility scan '+route,async()=>{ await goto(page,route); await axeCheck(page,label,route); });
      }
      await check(label,'accessibility scan search dialog',async()=>{await goto(page,'/');await searchButton(page).click();await searchInput(page).waitFor({state:'visible'});await axeCheck(page,label,'search-dialog');});
    }
    await check(label,'no runtime errors, failed local assets or external requests',async()=>{
      ensure(!runtimeErrors.size,'Browser errors '+[...runtimeErrors].join('; '));
      ensure(!sameOriginFailures.size,'Local request failures '+[...sameOriginFailures].join('; '));
      ensure(!outbound.size,'External load attempts '+[...outbound].join('; '));
      return {errors:0};
    });
    await context.close();
  } catch (error) { report.issues.push({label,name:'browser setup',message:String(error.message||error)}); }
  finally { await browser?.close(); }
}
await writeFile(output+'/browser-report.json',JSON.stringify(report,null,2)+'\n');
console.log('Release QA:',report.checks.length,'functional/scan checks;',report.accessibility.length,'automated WCAG scans;',report.issues.length,'issues.');
if(report.issues.length)process.exitCode=1;
