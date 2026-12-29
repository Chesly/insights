import test from "node:test";
import assert from "node:assert/strict";
import {readFileSync} from "node:fs";
import {execFileSync} from "node:child_process";
import {runInNewContext} from "node:vm";
import {findOptions,dispatchCost,quote} from "../src/lib/delivery-fee.ts";

const root=new URL("../",import.meta.url);
const dir=new URL("public/delivery-calculator/",root);
execFileSync(process.execPath,["scripts/build-delivery-pwa.mjs"],{cwd:root});
const offline=await import(new URL("engine.js",dir));
const manifest=JSON.parse(readFileSync(new URL("manifest.webmanifest",dir)));
test("distinct install identity and local icon dimensions",()=>{
 assert.equal(manifest.id,"/delivery-calculator/");
 assert.equal(manifest.scope,"/delivery-calculator/");
 assert.equal(manifest.start_url,"/delivery-calculator/index.html");
 assert.equal(manifest.display,"standalone");
 for(const icon of manifest.icons){const data=readFileSync(new URL(icon.src,dir));const size=Number(icon.sizes.split("x")[0]);assert.equal(data.readUInt32BE(16),size);assert.equal(data.readUInt32BE(20),size);}
});
test("offline engine precisely matches the website's rates and quote",()=>{
 const parcel={length:35,width:30,height:8,weight:.7,contains:[],doorOnly:false};
 const data=JSON.parse(readFileSync(new URL("src/lib/tariffs.json",root)));
 assert.deepEqual(offline.tariffData,data);
 assert.deepEqual(offline.findOptions(offline.tariffData.services,parcel,400),findOptions(data.services,parcel,400));
 const o=findOptions(data.services,parcel,400).options[0];
 const costs={packaging:10,trip:20,parcelsPerTrip:4,allowance:0,surcharge:0};
 assert.equal(offline.dispatchCost(o,costs),dispatchCost(o,costs));
 const pricing={mode:"breakeven",paymentRate:3,margin:20,buyerPays:60};
 assert.deepEqual(offline.quote(7500,pricing),quote(7500,pricing));
 assert.equal(offline.quote(7500,pricing).fee,8000);
});
test("worker precaches app shell, serves it disconnected and leaves site cache alone",async()=>{
 const scope="https://test.example/delivery-calculator/";
 const origin="https://test.example",events={},deleted=[],stores=new Map();
 const existing=new Map([["site-entry",new Response("Insights")]]);
 stores.set("insights-site",existing);stores.set("chesly-delivery-calculator-old",new Map());
 let disconnected=false;
 const requestKey=x=>typeof x==="string"?x:x.url??x.href;
 const fetch=async request=>{if(disconnected)throw Error("offline");return new Response("asset "+requestKey(request));};
 const caches={
  keys:async()=>[...stores.keys()],
  delete:async key=>{deleted.push(key);return stores.delete(key);},
  open:async key=>{if(!stores.has(key))stores.set(key,new Map());const store=stores.get(key);return{
   addAll:async reqs=>{for(const req of reqs)store.set(requestKey(req),await fetch(req));},
   match:async req=>store.get(requestKey(req))
  };},
  match:async req=>[...stores.values()].map(s=>s.get(requestKey(req))).find(Boolean)
 };
 const self={registration:{scope},location:{origin},addEventListener:(type,fn)=>events[type]=fn,skipWaiting:async()=>{},clients:{claim:async()=>{}}};
 runInNewContext(readFileSync(new URL("sw.js",dir),"utf8"),{self,caches,fetch,URL,Request});
 for(const event of ["install","activate"]){let promise;events[event]({waitUntil:p=>promise=p});await promise;}
 assert.deepEqual(deleted,["chesly-delivery-calculator-old"]);assert.equal(stores.get("insights-site"),existing);
 disconnected=true;
 async function request(path,mode="navigate"){let promise;events.fetch({request:{method:"GET",url:origin+path,mode},respondWith:p=>promise=p});return promise?await promise:undefined;}
 for(const asset of ["index.html","app.css","app.js","engine.js","manifest.webmanifest","icon-192.png","icon-512.png"]){const response=await request("/delivery-calculator/"+asset);assert.equal(await response.text(),"asset "+scope+asset);}
 assert.equal(await request("/"),undefined);
 assert.equal(await request("/calculators/reseller-profit-calculator"),undefined);
});
