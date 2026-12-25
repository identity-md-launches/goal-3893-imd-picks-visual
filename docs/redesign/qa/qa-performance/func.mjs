import {serve} from "./serve.mjs"; import {createRequire} from "node:module"; import fs from "node:fs";
const S=import.meta.dirname; const {chromium}=createRequire(S+"/tools/x.js")("playwright");
const R={home:"#/",nhl:"#/sports/NHL",recovered:"#/recovered/2ca87b37-1f36-4fad-a9c5-abc236b42cdf"};
const V=[["390",390,844,3],["768",768,1024,2],["1440",1440,900,1]];
fs.mkdirSync(S+"/shots",{recursive:true}); const out=[];
const b=await chromium.launch(); 
const jobs=[];for(const d of ["orig","new"]){const s=await serve(S+"/dist-"+d);for(const [r,h] of Object.entries(R))for(const v of V)jobs.push({d,r,h,v,port:s.port});}
async function one({d,r,h,v,port}){
 const c=await b.newContext({viewport:{width:v[1],height:v[2]},deviceScaleFactor:v[3],isMobile:v[1]<800,hasTouch:v[1]<800});const p=await c.newPage();
 const ext=new Set(),reqs=[],errs=[];p.on("pageerror",e=>errs.push(e.message));
 await c.route(u=>u.hostname!=="127.0.0.1",x=>{ext.add(new URL(x.request().url()).hostname);x.abort()});
 const cdp=await c.newCDPSession(p);await cdp.send("Network.enable");const m={};
 cdp.on("Network.requestWillBeSent",e=>m[e.requestId]={url:e.request.url,type:e.type,prio:e.request.initialPriority,t:e.timestamp});
 cdp.on("Network.responseReceived",e=>{if(m[e.requestId])m[e.requestId].status=e.response.status});
 cdp.on("Network.loadingFinished",e=>{if(m[e.requestId])m[e.requestId].bytes=e.encodedDataLength});
 await p.goto(`http://127.0.0.1:${port}/${h}`);await p.waitForTimeout(3500);
 const first=Object.values(m).filter(x=>x.url.includes("127.0.0.1")).map(x=>({...x,url:x.url.replace(/^http:..[^/]+/,"")}));
 await p.screenshot({path:`${S}/shots/${d}-${r}-${v[0]}.jpg`,type:"jpeg",quality:70});
 const grab=()=>p.evaluate(()=>[...document.images].map(i=>{const q=i.getBoundingClientRect(),z=getComputedStyle(i);return {src:i.currentSrc.replace(/^https?:..127[^/]+/,"").slice(0,90),nw:i.naturalWidth,nh:i.naturalHeight,w:Math.round(q.width),h:Math.round(q.height),top:Math.round(q.top+scrollY),fit:z.objectFit,vis:i.checkVisibility({visibilityProperty:true,opacityProperty:true}),op:z.opacity,lazy:i.loading,done:i.complete,cls:i.className,par:i.parentElement.className}}));
 const imgFirst=await grab();const fonts=await p.evaluate(()=>[...document.fonts].filter(f=>f.status!=="unloaded").map(f=>f.family+" "+f.status));
 const H=await p.evaluate(()=>document.documentElement.scrollHeight);for(let y=0;y<H;y+=700){await p.evaluate(y=>scrollTo(0,y),y);await p.waitForTimeout(80)}
 await p.waitForTimeout(500);const all=await grab();
 out.push({d,r,v:v[0],dpr:v[3],H,first,late:Object.values(m).slice(first.length).map(x=>x.url.slice(0,120)),ext:[...ext],errs,fonts,imgFirst,all});await c.close();}
await Promise.all([0,1,2,3].map(async()=>{while(jobs.length)await one(jobs.shift())}));
await b.close();fs.writeFileSync(S+"/func.json",JSON.stringify(out));
for(const o of out.sort((a,b)=>(a.r+a.v+a.d).localeCompare(b.r+b.v+b.d))){console.log(`\n## ${o.r} ${o.v} ${o.d} H=${o.H} total=${o.first.reduce((a,x)=>a+(x.bytes||0),0)} n=${o.first.length} errs=${o.errs.length} ext=${o.ext} fonts=${o.fonts}`);
 if(o.v!=="768")console.log(o.first.map(x=>`${x.url.split("/").pop()}:${x.bytes??"-"}:${x.status}`).join("  "));
 console.log(" imgs:",o.all.filter(i=>i.src.includes("/img/")).map(i=>{const k=Math.max(i.w/i.nw,i.h/i.nh)*o.dpr;const f=o.imgFirst.find(z=>z.src===i.src);return `${i.src.split("/").pop()} ${i.nw}x${i.nh}→${i.w}x${i.h} need${k.toFixed(2)} vis${+i.vis} op${i.op} ${i.lazy} top${i.top}`}).join(" | "))}
process.exit(0)
