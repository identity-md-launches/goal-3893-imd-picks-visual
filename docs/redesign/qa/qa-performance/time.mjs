import {serve} from "./serve.mjs"; import {createRequire} from "node:module"; import fs from "node:fs";
const S=import.meta.dirname; const {chromium}=createRequire(S+"/tools/x.js")("playwright");
const R={home:"#/",nhl:"#/sports/NHL",recovered:"#/recovered/2ca87b37-1f36-4fad-a9c5-abc236b42cdf"};
const P={phone:{v:[390,844,3],lat:150,down:1.6e6/8,up:750e3/8,cpu:4,wait:4000},desk:{v:[1440,900,1],lat:40,down:10e6/8,up:10e6/8,cpu:1,wait:3000}};
const [prof,N,out]=[process.argv[2],+process.argv[3],process.argv[4]];const p0=P[prof];const res=[];
const srv={};for(const d of ["orig","new"])srv[d]=await serve(S+"/dist-"+d);
for(let n=0;n<N;n++)for(const r in R)for(const d of n%2?["new","orig"]:["orig","new"]){
 const b=await chromium.launch();const c=await b.newContext({viewport:{width:p0.v[0],height:p0.v[1]},deviceScaleFactor:p0.v[2],isMobile:prof==="phone",hasTouch:prof==="phone"});
 await c.route(u=>u.hostname!=="127.0.0.1",x=>x.abort());
 await c.addInitScript(()=>{window.__m={cls:0,sh:[],lt:[],lcp:[]};const ob=(t,f)=>new PerformanceObserver(l=>l.getEntries().forEach(f)).observe({type:t,buffered:true});
  ob("largest-contentful-paint",e=>__m.lcp.push([e.startTime,e.size,(e.url||e.element?.tagName+"."+e.element?.className||"").slice(-60)]));
  ob("layout-shift",e=>{if(!e.hadRecentInput)__m.sh.push([e.startTime,e.value,e.sources.slice(0,3).map(s=>(s.node?.nodeName||"?")+"."+(s.node?.className||""))])});
  ob("longtask",e=>__m.lt.push([e.startTime,e.duration]))});
 const p=await c.newPage();const k=await c.newCDPSession(p);await k.send("Network.enable");
 await k.send("Network.emulateNetworkConditions",{offline:false,latency:p0.lat,downloadThroughput:p0.down,uploadThroughput:p0.up});await k.send("Emulation.setCPUThrottlingRate",{rate:p0.cpu});
 await p.goto(`http://127.0.0.1:${srv[d].port}/${R[r]}`,{waitUntil:"load",timeout:60000});await p.waitForTimeout(p0.wait);
 const m=await p.evaluate(()=>({...__m,fcp:performance.getEntriesByName("first-contentful-paint")[0]?.startTime,load:performance.timing.loadEventEnd-performance.timing.navigationStart,
   fonts:performance.getEntriesByType("resource").filter(e=>/woff2/.test(e.name)).map(e=>[e.name.split("/").pop().slice(0,22),Math.round(e.startTime),Math.round(e.responseEnd)])}));
 // CLS session windows (1s gap, 5s cap)
 let best=0,cur=0,st=0,la=-1e9;for(const [t,v] of m.sh){if(t-la>1000||t-st>5000){cur=0;st=t}cur+=v;la=t;best=Math.max(best,cur)}
 res.push({prof,r,d,n,fcp:m.fcp,lcp:m.lcp.at(-1)?.[0],el:m.lcp.at(-1)?.[2],cls:best,tbt:m.lt.filter(x=>x[0]+x[1]>m.fcp).reduce((a,x)=>a+Math.max(0,x[1]-50),0),load:m.load,sh:m.sh.sort((a,b)=>b[1]-a[1]).slice(0,4),fonts:m.fonts});
 await b.close();}
fs.writeFileSync(out,JSON.stringify(res));
const md=a=>{a=a.filter(x=>x!=null).sort((x,y)=>x-y);return a[a.length>>1]},f=(a,k)=>{const z=a.map(x=>x[k]).filter(x=>x!=null);return k==="cls"?`${md(z).toFixed(4)}(${Math.min(...z).toFixed(4)}-${Math.max(...z).toFixed(4)})`:`${Math.round(md(z))}(${Math.round(Math.min(...z))}-${Math.round(Math.max(...z))})`};
for(const r in R)for(const d of ["orig","new"]){const a=res.filter(x=>x.r===r&&x.d===d);console.log(prof,r,d,"fcp",f(a,"fcp"),"lcp",f(a,"lcp"),"cls",f(a,"cls"),"tbt",f(a,"tbt"),"load",f(a,"load"),"|",a[0].el);if(!process.argv[5])console.log("  sh",JSON.stringify(a[0].sh),"\n  fonts",JSON.stringify(a[0].fonts))}
process.exit(0)
