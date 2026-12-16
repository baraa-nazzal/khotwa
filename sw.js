// Khotwa service worker: offline cache for the app shell and question images.
const VERSION='khotwa-v6-recovery-2026-12-16';
const CORE=["./", "index.html", "language.js", "recovery.js", "manifest.webmanifest", "icon-192.png", "icon-512.png"];
const IMAGES=["chem2023a-q1g.png", "chem2023a-q6t.png", "chem2023a-q7s.png", "chem2023a-q8ie.png", "chem2024a-q1cell.png", "chem2024a-q5lev.png", "chem2024a-q6g.png", "chem2025a-q2c.png", "chem2025a-q6c.png", "chem2026a-q2c.png", "chem2026a-q3b.png", "chem2026a-q4a.png", "chem2026a-q5b.png", "phys2021a-q1_10.png", "phys2021a-q1_3.png", "phys2021a-q1_5.png", "phys2021a-q1_6.png", "phys2021a-q2a.png", "phys2021a-q2b.png", "phys2021a-q3b.png", "phys2021a-q4a.png", "phys2021a-q4b.png", "phys2021a-q5a.png", "phys2021a-q5b.png", "phys2021a-q6a.png", "phys2021a-q6b.png", "phys2021a-q7a.png", "phys2021a-q7b.png", "phys2021a-q8a.png", "phys2022a-q1a11.png", "phys2022a-q1a12.png", "phys2022a-q1a13.png", "phys2022a-q1a14.png", "phys2022a-q1a6.png", "phys2022a-q1a8.png", "phys2022a-q1a9.png", "phys2022a-q2c.png", "phys2022a-q3c.png", "phys2022a-q4c.png", "phys2022a-q5a.png", "phys2022a-q5b.png", "phys2022a-q6a.png", "phys2022a-q7a.png", "phys2022a-q7b.png", "phys2023a-q1a6.png", "phys2023a-q1a7.png", "phys2023a-q1a8.png", "phys2023a-q1a9.png", "phys2023a-q2b.png", "phys2023a-q2c.png", "phys2023a-q4a.png", "phys2023a-q4b.png", "phys2023a-q5a.png", "phys2023a-q5b.png", "phys2023a-q6a.png", "phys2023a-q6c.png", "phys2023a-q7c.png", "phys2024a-q1a10.png", "phys2024a-q1a6.png", "phys2024a-q1a7.png", "phys2024a-q1a8.png", "phys2024a-q2b.png", "phys2024a-q2c.png", "phys2024a-q3b.png", "phys2024a-q3c.png", "phys2024a-q4a.png", "phys2024a-q4c.png", "phys2024a-q5a.png", "phys2024a-q5b.png", "phys2024a-q5c.png", "phys2024a-q6a.png", "phys2024a-q6b.png", "phys2024a-q6c.png", "phys2025a-q1a2.png", "phys2025a-q2a2.png", "phys2025a-q2c.png", "phys2025a-q3a1.png", "phys2025a-q3a2.png", "phys2025a-q3a3.png", "phys2025a-q3b.png", "phys2025a-q3c.png", "phys2025a-q4a1.png", "phys2025a-q4a2.png", "phys2025a-q4b.png", "phys2025a-q4c.png", "phys2025a-q5a1.png", "phys2025a-q5a2.png", "phys2025a-q5b.png", "phys2025a-q5c.png", "phys2025a-q6a1.png", "phys2025a-q6c.png", "phys2026a-q1a3.png", "phys2026a-q2a1.png", "phys2026a-q2a2o.png", "phys2026a-q2a3.png", "phys2026a-q2b.png", "phys2026a-q2c.png", "phys2026a-q3a3.png", "phys2026a-q3b.png", "phys2026a-q4a1.png", "phys2026a-q4a2.png", "phys2026a-q4a3.png", "phys2026a-q4b.png", "phys2026a-q4c.png", "phys2026a-q5a1.png", "phys2026a-q5a3.png", "phys2026a-q5b.png", "phys2026a-q5c.png", "phys2026a-q6a1.png", "phys2026a-q6a3.png", "phys2026a-q6b.png", "phys2026a-q6c.png"];
self.addEventListener('install',function(e){
  e.waitUntil((async function(){
    const c=await caches.open(VERSION);
    await Promise.all(CORE.map(function(u){return c.add(u).catch(function(){})}));
    await Promise.all(IMAGES.map(function(u){return c.add(u).catch(function(){})}));
    self.skipWaiting();
  })());
});
self.addEventListener('activate',function(e){
  e.waitUntil((async function(){
    const keys=await caches.keys();
    await Promise.all(keys.filter(function(k){return k.indexOf('khotwa-')===0&&k!==VERSION}).map(function(k){return caches.delete(k)}));
    await self.clients.claim();
  })());
});
self.addEventListener('fetch',function(e){
  const req=e.request;
  if(req.method!=='GET')return;
  const url=new URL(req.url);
  if(url.origin!==self.location.origin)return;
  e.respondWith((async function(){
    const cache=await caches.open(VERSION);
    const hit=await cache.match(req,{ignoreSearch:true});
    const net=fetch(req).then(function(r){if(r&&r.ok)cache.put(req,r.clone());return r}).catch(function(){return null});
    if(hit){e.waitUntil(net);return hit}
    const r=await net;
    if(r)return r;
    if(req.mode==='navigate'){const fb=await cache.match('index.html');if(fb)return fb}
    return new Response('',{status:504,statusText:'offline'});
  })());
});
