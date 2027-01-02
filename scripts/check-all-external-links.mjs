import { readdir, readFile } from 'node:fs/promises';
import { join } from 'node:path';
import { probe, publicTarget } from './check-ecosystem-links.mjs';
const records=new Map(),skipped=new Map();
const own=new Set(['morebc2.com','www.morebc2.com','morebc2.pages.dev','morebc2-preview.pages.dev']);
function decode(s){return s.replaceAll('&amp;','&').replaceAll('&#39;',"'").replaceAll('&quot;','"').replaceAll('&lt;','<').replaceAll('&gt;','>');}
async function walk(dir='dist'){
 for(const dirent of await readdir(dir,{withFileTypes:true})){
  const file=join(dir,dirent.name);
  if(dirent.isDirectory()){await walk(file);continue;}
  if(!file.endsWith('.html'))continue;
  const route='/'+file.slice(5).replace(/index\.html$/,'');
  const content=await readFile(file,'utf8');
  for(const m of content.matchAll(/<a\b[^>]*?\shref=(?:"([^"]*)"|'([^']*)')/gi)){
   const raw=decode(m[1]??m[2]), u=new URL(raw,'https://morebc2.com'+route);
   if(own.has(u.hostname))continue;
   // Do not transmit arbitrary query parameters or probe login/download/API
   // actions. Only a short allowlist of known public navigation query keys.
   // HTTPS public targets only, no explicit ports, no redirects or credentials.
   const target=publicTarget(u.href);
   const allowedQuery=new Set(['ui','topic','template','id']);
   const queryOK=[...u.searchParams.keys()].every(k=>allowedQuery.has(k)) && [...u.searchParams.values()].every(v=>/^[a-zA-Z0-9_.-]{1,120}$/.test(v));
   const unsafe=/(?:^|\/)(?:logout|signout|delete|remove|unsubscribe|reset|revoke|withdraw|send|broadcast)(?:\/|$)/i.test(u.pathname);
   const map=target&&queryOK&&!unsafe?records:skipped;
   const key=map===records?target.href:u.href;
   if(!map.has(key))map.set(key,new Set());
   map.get(key).add(route);
  }
 }
}
await walk();
const list=Array.from(records,([url,sources])=>({url,sources:[...sources].sort()})).sort((a,b)=>a.url.localeCompare(b.url));
const output=new Array(list.length),active=new Set(); let pending=list.map((x,i)=>({...x,index:i}));
// Four global workers, at most one live request per hostname, with the
// existing checked-IP pinning and bounded connection timeouts.
await Promise.all(Array.from({length:4},async()=>{
 while(pending.length){
  const index=pending.findIndex(x=>!active.has(new URL(x.url).hostname));
  if(index<0){await new Promise(r=>setTimeout(r,100));continue;}
  const item=pending.splice(index,1)[0],host=new URL(item.url).hostname;
  active.add(host);
  try{output[item.index]={url:item.url,sources:item.sources,...await probe(item.url)};}
  finally{await new Promise(r=>setTimeout(r,100));active.delete(host);}
 }
}));
const counts={};for(const r of output)counts[r.result]=(counts[r.result]||0)+1;
console.log(JSON.stringify({checkedAt:new Date().toISOString(),count:output.length,counts,skipped:[...skipped].map(([url,sources])=>({url,sources:[...sources]})),records:output},null,2));
