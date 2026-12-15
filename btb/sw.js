const C='btb-storing-v2';
const CORE=['./','./index.html','./manifest.webmanifest','./icon-192.png','./icon-512.png','./libs/exceljs.min.js','./libs/jspdf.umd.min.js','./libs/jspdf.plugin.autotable.min.js','./libs/docx.umd.js'];
self.addEventListener('install',e=>{e.waitUntil(caches.open(C).then(c=>c.addAll(CORE.map(u=>new Request(u,{cache:'reload'})))));self.skipWaiting()});
self.addEventListener('activate',e=>{e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x!==C).map(x=>caches.delete(x)))).then(()=>self.clients.claim()))});
const put=(req,r)=>{if(r&&(r.ok||r.type==='opaque')){const cp=r.clone();caches.open(C).then(c=>c.put(req,cp))}return r};
self.addEventListener('fetch',e=>{const q=e.request;if(q.method!=='GET')return;
 const page=q.mode==='navigate'||/\/(index\.html)?$/.test(new URL(q.url).pathname);
 if(page){e.respondWith(fetch(q,{cache:'no-store'}).then(r=>put(q,r)).catch(()=>caches.match(q).then(h=>h||caches.match('./index.html'))));return}
 e.respondWith(caches.match(q).then(hit=>{const net=fetch(q).then(r=>put(q,r)).catch(()=>hit);return hit||net}))});
