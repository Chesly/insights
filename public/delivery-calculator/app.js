import {findOptions, dispatchCost, quote, rand, tariffData} from "./engine.js";
const $ = id => document.getElementById(id);
const n = id => $(id).value.trim() === "" ? NaN : Number($(id).value);
const validNum = x => Number.isFinite(x) && x >= 0;
const label = (tag, value, cls) => { const el = document.createElement(tag); el.textContent = value; if(cls) el.className = cls; return el; };
const presets={hoodie:[35,30,8,.7],tshirt:[30,25,4,.25],shoes:[35,22,13,1.2],kit:[35,28,6,.6],phone:[18,10,6,.4]};
let chosen="", customerMessage="", installPrompt=null, offlineReady=false;
const appInstalled=()=>window.matchMedia("(display-mode: standalone)").matches || navigator.standalone === true;
function connectivity(){
  $("connection").textContent=offlineReady?(navigator.onLine?"Ready for offline use":"Offline — using saved rates"):(navigator.onLine?"Online — preparing offline files":"Offline files not confirmed");
  $("install-help").hidden=appInstalled();
  $("install").hidden=!installPrompt || appInstalled();
  if($("profit").hasAttribute("href")) $("profit").hidden=!navigator.onLine;
}
window.addEventListener("beforeinstallprompt", e=>{e.preventDefault();installPrompt=e;connectivity();});
$("install").addEventListener("click",async()=>{if(!installPrompt)return;await installPrompt.prompt();await installPrompt.userChoice;installPrompt=null;connectivity();});
window.addEventListener("appinstalled",()=>{installPrompt=null;connectivity();});
window.addEventListener("online",connectivity);
window.addEventListener("offline",connectivity);
if("serviceWorker" in navigator){
 navigator.serviceWorker.register("./sw.js",{scope:"./",updateViaCache:"none"}).then(()=>navigator.serviceWorker.ready).then(()=>{
  const ready=()=>{if(navigator.serviceWorker.controller){offlineReady=true;connectivity();}};
  ready();navigator.serviceWorker.addEventListener("controllerchange",ready);
 }).catch(()=>{$("connection").textContent="Offline setup unavailable. Use the calculator online.";});
}else{$("connection").textContent="This browser does not support offline installation.";}

$("preset").addEventListener("change",()=>{
 const p=presets[$("preset").value];
 if(p){["length","width","height","weight"].forEach((x,i)=>$(x).value=p[i]);["electronics","fragile","liquid"].forEach(x=>$(x).checked=x==="electronics"&&$("preset").value==="phone");}
});
function render(){
 const p={length:n("length"),width:n("width"),height:n("height"),weight:n("weight"),contains:["electronics","fragile","liquid"].filter(x=>$(x).checked),doorOnly:$("doorOnly").checked};
 const valid=[p.length,p.width,p.height,p.weight].every(v=>Number.isFinite(v)&&v>0)&&validNum(n("value"));
 const {options,blocked}=valid?findOptions(tariffData.services,p,n("value")):{options:[],blocked:[]};
 if(valid&&validNum(n("ownPrice"))){const priceCents=Math.round(n("ownPrice")*100);options.push({service:{id:"own",group:"own",courier:$("ownName").value.trim()||"My own quote",service:"Your quote",size:"",to:"door",fit:"weight",dims:null,maxKg:null,priceCents,days:$("ownDays").value.trim(),source:"",official:false,checked:"",banned:[],note:""},priceCents,insuranceCents:0,warnings:[]});}
 const costs={packaging:n("packaging"),trip:n("trip"),parcelsPerTrip:n("parcels"),allowance:n("allowance"),surcharge:n("surcharge")};
 const rows=options.map(o=>({o,cost:dispatchCost(o,costs)})).filter(r=>r.cost!==null).sort((a,b)=>a.cost-b.cost);
 const pick=rows.find(r=>r.o.service.id===chosen)||rows[0];
 const container=$("options");container.replaceChildren();
 if(!valid||!rows.length)container.append(label("p",!valid?"Enter positive dimensions and weight, and a valid item value.":"No listed service fits, or a cost is missing. Check your figures or enter your own quote.","error"));
 for(const [i,{o,cost}] of rows.entries()){
  const wrap=document.createElement("div"), btn=label("button","","option");btn.type="button";btn.setAttribute("aria-pressed",String(pick?.o.service.id===o.service.id));
  const top=label("div","","top"), left=label("div",""), right=label("span",rand(cost),"price");left.append(label("strong",o.service.courier+(i===0?" · Cheapest estimate":"")),label("small",[o.service.service,o.service.size,o.service.days].filter(Boolean).join(" · ")));top.append(left,right);btn.append(top,label("small","Courier: "+rand(o.priceCents)));
  for(const w of [o.service.note,...o.warnings].filter(Boolean))btn.append(label("small",w));
  if(o.service.id!=="own")btn.append(label("small",(o.service.official?"Published rate":"Third-party estimate")+", checked "+o.service.checked));
  btn.addEventListener("click",()=>{chosen=o.service.id;render();});wrap.append(btn);
  if(o.service.source){const a=label("a","Rate source (online)","source");a.href=o.service.source;a.target="_blank";a.rel="noopener noreferrer";wrap.append(a);}container.append(wrap);
 }
 $("blocked").hidden=!blocked.length;$("blocked-list").replaceChildren(...blocked.map(b=>label("li",b.courier+" "+b.service+": "+b.reason)));
 const mode=$("mode").value; $("margin-field").hidden=!(mode==="margin"||mode==="free");$("split-field").hidden=mode!=="split";$("base-field").hidden=mode!=="free";
 const pricing={mode,paymentRate:n("payment"),margin:n("margin"),buyerPays:n("buyerPays")};
 const result=pick?quote(pick.cost,pricing):null;
 const box=$("result");box.replaceChildren();$("copy").disabled=!result;$("profit").hidden=true;$("profit").removeAttribute("href");$("message").hidden=true;$("monthly").textContent="";customerMessage="";
 if(!pick||!result){box.append(label("p",pick?"Enter valid pricing figures. Payment plus margin must be below 100%.":"Choose a valid courier option."));return;}
 box.append(label("span",mode==="free"?"Add to your item price":"Charge your customer"),label("strong",rand(mode==="free"?result.priceAdd:result.fee)),label("p","Real cost per order: "+rand(pick.cost)+". "+(result.left>=0?"You keep "+rand(result.left)+".":"You pay "+rand(-result.left)+" yourself.")));
 if(mode==="free"&&validNum(n("basePrice")))box.append(label("p","New product price: "+rand(Math.round(n("basePrice")*100)+result.priceAdd)));
 customerMessage=(result.fee>0?"Delivery: "+rand(result.fee):"Free delivery")+" via "+pick.o.service.courier+" "+pick.o.service.service.toLowerCase()+(pick.o.service.days?", "+pick.o.service.days:"")+".";
 $("message").textContent=customerMessage;$("message").hidden=false;
 const params=new URLSearchParams({courier:((pick.o.priceCents+pick.o.insuranceCents+(pick.o.service.surcharge?Math.round(n("surcharge")*100):0))/100).toFixed(2),packaging:$("packaging").value,fixedFee:(Math.ceil(n("trip")*100/n("parcels"))/100).toFixed(2),returns:$("allowance").value,shippingCharged:(result.fee/100).toFixed(2),payment:$("payment").value});
 if(mode==="free"){if(validNum(n("basePrice")))params.set("price",(n("basePrice")+result.priceAdd/100).toFixed(2));else params.set("deliveryPriceAdd",(result.priceAdd/100).toFixed(2));}
 $("profit").href="/calculators/reseller-profit-calculator?"+params.toString();$("profit").hidden=!navigator.onLine;
 if(Number.isInteger(n("orders"))&&n("orders")>=0)$("monthly").textContent="Delivery costs "+rand(pick.cost*n("orders"))+" a month."+(rows[0]!==pick?" "+rows[0].o.service.courier+" would save "+rand((pick.cost-rows[0].cost)*n("orders"))+".":"");
}
$("form").addEventListener("submit",e=>e.preventDefault());
$("form").addEventListener("input",e=>{if(["length","width","height","weight"].includes(e.target.id))$("preset").value="custom";$("copied").textContent="";render();});
$("form").addEventListener("change",render);
$("copy").addEventListener("click",async()=>{try{await navigator.clipboard.writeText(customerMessage);$("copied").textContent="Copied.";}catch{$("copied").textContent="Copy unavailable. Select the customer message and copy it manually.";}});
const stale=(Date.now()-Date.parse(tariffData.checked))/86400000>tariffData.staleAfterDays;
$("rates").textContent="Rate data checked "+tariffData.checked+". "+(stale?"Rates may be out of date. ":"")+"Confirm with your courier.";
render();connectivity();
