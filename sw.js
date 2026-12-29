
const cacheName='eucharistia-'+1798507038858, files=["./","altar.webp","app.css","app.js","app.webmanifest","cormorant-garamond-latin-500-italic-KFBRWSN3.woff","cormorant-garamond-latin-500-italic-PXCWD4BO.woff2","cormorant-garamond-latin-600-normal-BZHIINSA.woff2","cormorant-garamond-latin-600-normal-PJZG5QJF.woff","icon-192.png","icon-512.png","index.html","inter-latin-400-normal-55WT6UWF.woff2","inter-latin-400-normal-FR5HOXA4.woff","inter-latin-500-normal-W62DVTXI.woff2","inter-latin-500-normal-ZNGIZ2YB.woff","sello.svg"]
self.oninstall=e=>e.waitUntil(caches.open(cacheName).then(c=>c.addAll(files)))
self.onactivate=e=>e.waitUntil(caches.keys().then(keys=>Promise.all(keys.filter(k=>k.startsWith('eucharistia-')&&k!==cacheName).map(k=>caches.delete(k)))))
self.onfetch=e=>{if(e.request.method==='GET'&&e.request.url.startsWith(self.registration.scope))e.respondWith(caches.open(cacheName).then(async c=>(await c.match(e.request,{ignoreSearch:true}))||fetch(e.request)))}
