import {createHash} from 'node:crypto'
import {build} from 'esbuild'
import {readFileSync,renameSync,cpSync,rmSync,readdirSync,writeFileSync} from 'node:fs'
rmSync('dist',{recursive:true,force:true})
cpSync('public','dist',{recursive:true})
await build({entryPoints:['src/app.tsx'],outdir:'dist',external:['altar.webp'],bundle:true,minify:true,loader:{'.woff2':'file','.woff':'file'}})
let html=readFileSync('dist/index.html','utf8')
for(const ext of ['js','css']){
 const name='app.'+ext
 const hash=createHash('sha256').update(readFileSync('dist/'+name)).digest('hex').slice(0,12)
 const versioned='app-'+hash+'.'+ext
 renameSync('dist/'+name,'dist/'+versioned)
 html=html.replace(name,versioned)
}
writeFileSync('dist/index.html',html)
writeFileSync('dist/.nojekyll','\n')
const assets=['./',...readdirSync('dist').filter(name=>!name.startsWith('.'))]
writeFileSync('dist/sw.js',`
const cacheName='eucharistia-'+${Date.now()}, files=${JSON.stringify(assets)}
self.oninstall=e=>e.waitUntil(caches.open(cacheName).then(c=>c.addAll(files.map(f=>new Request(f,{cache:"reload"})))).then(()=>self.skipWaiting()))
self.onactivate=e=>e.waitUntil(caches.keys().then(keys=>Promise.all(keys.filter(k=>k.startsWith('eucharistia-')&&k!==cacheName).map(k=>caches.delete(k)))).then(()=>self.clients.claim()))
self.onfetch=e=>{if(e.request.method==='GET'&&e.request.url.startsWith(self.registration.scope))e.respondWith(caches.open(cacheName).then(async c=>(await c.match(e.request,{ignoreSearch:true}))||fetch(e.request)))}
`)
