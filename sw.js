const C='pn-v15';
const BASE=['./','index.html','css/estilo.css','js/app.js','js/juegos.js','js/avisos.js','manifest.webmanifest','data/index.json'];
self.addEventListener('install',e=>{e.waitUntil(caches.open(C).then(c=>c.addAll(BASE)));self.skipWaiting()});
self.addEventListener('activate',e=>e.waitUntil(clients.claim()));
// Primero la red (noticias frescas); sin conexión, la copia guardada.
self.addEventListener('fetch',e=>{const u=new URL(e.request.url);if(e.request.method!=='GET'||u.origin!==location.origin)return;
e.respondWith(fetch(e.request).then(r=>{if(r.ok){const k=r.clone();caches.open(C).then(c=>c.put(e.request,k))}return r}).catch(()=>caches.match(e.request)))});
// Avisos
self.addEventListener('push',e=>{let d={};try{d=e.data.json()}catch{}
e.waitUntil(self.registration.showNotification(d.titulo||'PandarIA News',{body:d.cuerpo||'Hay novedades.',icon:'icons/icon-192.png',tag:d.id,data:{url:d.url||'./'}}))});
self.addEventListener('notificationclick',e=>{e.notification.close();const u=new URL(e.notification.data.url,self.registration.scope).href;
e.waitUntil(clients.matchAll({type:'window'}).then(l=>l.length?l[0].focus().then(c=>c.navigate(u)):clients.openWindow(u)))});
