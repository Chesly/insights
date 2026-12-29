import {readFileSync, writeFileSync} from "node:fs";
import {stripTypeScriptTypes} from "node:module";
import {createHash} from "node:crypto";
import {fileURLToPath} from "node:url";
const root=new URL("../",import.meta.url);
const out=new URL("public/delivery-calculator/",root);
const engine=stripTypeScriptTypes(readFileSync(new URL("src/lib/delivery-fee.ts",root),"utf8"),{mode:"strip"});
const data=readFileSync(new URL("src/lib/tariffs.json",root),"utf8");
writeFileSync(new URL("engine.js",out),"// Generated from the website's shared calculator engine and tariff data.\n"+engine+"\nexport const tariffData = "+data+";\n");
const assets=["index.html","app.css","app.js","engine.js","manifest.webmanifest","icon-192.png","icon-512.png"];
const hash=createHash("sha256");for(const asset of assets)hash.update(readFileSync(new URL(asset,out)));
const version=hash.digest("hex").slice(0,16);
const sw=`const CACHE="chesly-delivery-calculator-${version}";
const PREFIX="chesly-delivery-calculator-";
const ASSETS=${JSON.stringify(assets.map(x=>"./"+x))};
self.addEventListener("install",event=>event.waitUntil((async()=>{
 const cache=await caches.open(CACHE);
 await cache.addAll(ASSETS.map(x=>new Request(new URL(x,self.registration.scope),{cache:"reload"})));
 await self.skipWaiting();
})()));
self.addEventListener("activate",event=>event.waitUntil((async()=>{
 for(const key of await caches.keys())if(key.startsWith(PREFIX)&&key!==CACHE)await caches.delete(key);
 await self.clients.claim();
})()));
self.addEventListener("fetch",event=>{
 if(event.request.method!=="GET")return;
 const url=new URL(event.request.url);
 if(url.origin!==self.location.origin||!url.href.startsWith(self.registration.scope))return;
 const match=ASSETS.find(x=>new URL(x,self.registration.scope).href===url.origin+url.pathname);
 if(!match){if(event.request.mode==="navigate")event.respondWith(fetch(event.request).catch(()=>caches.match(new URL("./index.html",self.registration.scope))));return;}
 event.respondWith((async()=>{const cache=await caches.open(CACHE);return await cache.match(new URL(match,self.registration.scope))||fetch(event.request);})());
});
`;
writeFileSync(new URL("sw.js",out),sw);
console.log("Delivery calculator offline assets built:",version);
