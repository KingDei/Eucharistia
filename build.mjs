import {build} from 'esbuild'
import {cpSync,rmSync,readdirSync,writeFileSync} from 'node:fs'
rmSync('dist',{recursive:true,force:true})
cpSync('public','dist',{recursive:true})
await build({entryPoints:['src/app.tsx'],outdir:'dist',external:['altar.webp'],bundle:true,minify:true,loader:{'.woff2':'file','.woff':'file'}})
const assets=['./',...readdirSync('dist')]
writeFileSync('dist/sw.js',`
const cacheName='eucharistia-'+${Date.now()}, files=${JSON.stringify(assets)}
self.oninstall=e=>e.waitUntil(caches.open(cacheName).then(c=>c.addAll(files)))
self.onactivate=e=>e.waitUntil(caches.keys().then(keys=>Promise.all(keys.filter(k=>k.startsWith('eucharistia-')&&k!==cacheName).map(k=>caches.delete(k)))))
self.onfetch=e=>{if(e.request.method==='GET'&&e.request.url.startsWith(self.registration.scope))e.respondWith(caches.open(cacheName).then(async c=>(await c.match(e.request,{ignoreSearch:true}))||fetch(e.request)))}
`)
