/* Service worker: offline režim pro studijní průvodce.
   HTML a data: nejdřív síť (aby byly vidět novinky), bez sítě z cache.
   KaTeX a fonty z CDN: nejdřív cache. */
const V='vutfit-v3';
const CORE=['./','index.html','opakovani.html','postup.js','search.json','bank.js','manifest.webmanifest','icon-192.png','icon-512.png',
  'ILG/index.html','IDM/index.html','IZP/index.html','IUS/index.html','IEL/index.html',
  'ILG/ILG_tahak.html','IDM/IDM_tahak.html','IZP/IZP_tahak.html','IUS/IUS_tahak.html','IEL/IEL_tahak.html',
  'ILG/ILG_archiv.html','IZP/IZP_archiv.html','IDM/IDM_karty.html','IDM/IDM_dukazy.html','IEL/IEL_archiv.html'];
const CDN=['https://cdnjs.cloudflare.com/ajax/libs/KaTeX/0.16.9/katex.min.css','https://cdnjs.cloudflare.com/ajax/libs/KaTeX/0.16.9/katex.min.js','https://cdnjs.cloudflare.com/ajax/libs/KaTeX/0.16.9/contrib/auto-render.min.js'];
self.addEventListener('install',e=>{e.waitUntil((async()=>{const c=await caches.open(V);
  await Promise.all(CORE.map(u=>c.add(u).catch(()=>{})));
  await Promise.all(CDN.map(u=>fetch(u,{mode:'no-cors'}).then(r=>c.put(u,r)).catch(()=>{})));
  self.skipWaiting();})());});
self.addEventListener('activate',e=>{e.waitUntil((async()=>{for(const k of await caches.keys())if(k!==V)await caches.delete(k);await self.clients.claim();})());});
const isCdn=u=>/^(https:\/\/(cdnjs\.cloudflare\.com|fonts\.googleapis\.com|fonts\.gstatic\.com))\//.test(u);
self.addEventListener('fetch',e=>{const r=e.request;if(r.method!=='GET')return;const u=r.url;
  if(isCdn(u)){e.respondWith(caches.match(r).then(m=>m||fetch(r).then(res=>{const cp=res.clone();caches.open(V).then(c=>c.put(r,cp));return res;})));return;}
  if(new URL(u).origin!==location.origin)return;
  e.respondWith(fetch(r).then(res=>{if(res.ok){const cp=res.clone();caches.open(V).then(c=>c.put(r,cp));}return res;})
    .catch(()=>caches.match(r,{ignoreSearch:true}).then(m=>m||(r.mode==='navigate'?caches.match('index.html'):Response.error()))));});
/* „Uložit vše pro offline“: portál pošle seznam stránek */
self.addEventListener('message',e=>{const d=e.data||{};if(d.type!=='cacheAll'||!Array.isArray(d.urls))return;
  e.waitUntil((async()=>{const c=await caches.open(V);let n=0;
    for(const u of d.urls){try{const res=await fetch(u,{cache:'no-cache'});if(res.ok){await c.put(u,res);}}catch(err){}n++;
      if(n%5===0||n===d.urls.length)(e.source&&e.source.postMessage({type:'cacheProgress',n,total:d.urls.length}));}})());});
