import {serve} from "./serve.mjs"; import {createRequire} from "node:module"; import fs from "node:fs"; import path from "node:path"; import zlib from "node:zlib";
const S=import.meta.dirname; const {chromium}=createRequire(S+"/tools/x.js")("playwright");const s=await serve(S+"/dist-cov");
const RD=S+"/../../web/src/redesign/";
const css=fs.readFileSync(S+"/dist-cov/assets/"+fs.readdirSync(S+"/dist-cov/assets").find(f=>f.endsWith(".css")),"utf8");
const files=fs.readdirSync(RD).filter(f=>f.endsWith(".css"));const pos={};
for(const f of files){const t=fs.readFileSync(RD+f,"utf8").trimEnd();const tail=t.slice(-160),end=css.lastIndexOf(tail);pos[f]=[f==="tokens.css"?css.lastIndexOf("Archivo",css.indexOf(tail)):css.lastIndexOf(t.slice(0,120)),end<0?-1:end+tail.length]}
console.log(JSON.stringify(pos));
const rec="#/recovered/2ca87b37-1f36-4fad-a9c5-abc236b42cdf";
const sports=["NHL","NBA","NFL","MLB","UFC","Boxing","Tennis","Football","Cricket","Golf","Motorsports","Rugby","Volleyball","Esports","Handball","Darts","Snooker","Badminton","Table tennis","Water polo","Floorball","Horse racing"];
const routes=["#/","#/sports",...sports.map(x=>"#/sports/"+encodeURIComponent(x)),"#/live","#/picks","#/stake","#/request","#/mine","#/record","#/how","#/swap","#/research",rec];
const used={},perRoute={};let boxes=[];const b=await chromium.launch();
const add=(m,rs)=>rs.forEach(([a,z])=>{for(let i=a;i<z;i++)m[i]=1});const uni=new Uint8Array(css.length);
const lanes=[];for(const v of [[390,844,3],[768,1024,2],[1440,900,1]])for(const h of [0,1])lanes.push([v,routes.filter((_,i)=>i%2===h)]);
async function lane([v,rs]){const c=await b.newContext({viewport:{width:v[0],height:v[1]},deviceScaleFactor:v[2],isMobile:v[0]<800,hasTouch:v[0]<800});await c.route(u=>u.hostname!=="127.0.0.1",x=>x.abort());
 for(const r of rs){const p=await c.newPage();await p.coverage.startCSSCoverage({resetOnNavigation:false});await p.goto(`http://127.0.0.1:${s.port}/${r}`);await p.waitForTimeout(2200);
  const bx=await p.evaluate(()=>[...document.images].filter(i=>i.currentSrc.includes("/img/")).map(i=>{const q=i.getBoundingClientRect();return [i.currentSrc.split("/").pop(),i.naturalWidth,i.naturalHeight,Math.round(q.width),Math.round(q.height),i.closest(".sport-banner")?"banner":i.closest(".tile")?"tile":"other"]}));bx.forEach(x=>boxes.push([v[0],v[2],r,...x]));
  for(const q of ["[aria-haspopup]","header .bell button","details summary"]){const l=await p.locator(q+":visible").all();for(const e of l.slice(0,4)){await e.click({timeout:400}).catch(()=>{});await p.waitForTimeout(80)}}
  await p.keyboard.press("Escape");await p.emulateMedia({media:"print"});await p.waitForTimeout(100);await p.emulateMedia({media:"screen"});
  const cv=await p.coverage.stopCSSCoverage();const x=cv.find(z=>z.text?.length===css.length)||cv.sort((a,b)=>b.text.length-a.text.length)[0];const m=new Uint8Array(css.length);add(m,x.ranges.map(q=>[q.start,q.end]));add(uni,x.ranges.map(q=>[q.start,q.end]));perRoute[v[0]+r]=m;await p.close();}}
await Promise.all([0,1,2].map(async()=>{while(lanes.length)await lane(lanes.shift())}));await b.close();
const L=files.map(f=>pos[f]),lo=Math.min(...L.map(x=>x[0])),hi=Math.max(...L.map(x=>x[1]));const pc=(m,a,z)=>{let u=0;for(let i=a;i<z;i++)u+=m[i];return `${u}/${z-a} ${(100*u/(z-a)).toFixed(1)}%`};
console.log("rd layer union",pc(uni,lo,hi),"legacy union",pc(uni,0,lo));
for(const v of [390,1440])for(const r of ["#/","#/sports/NHL",rec])console.log(v,r.slice(0,14),"layer",pc(perRoute[v+r],lo,hi),"all",pc(perRoute[v+r],0,css.length));
for(const f of files)console.log(f,"union",pc(uni,...pos[f]),"| home",pc(perRoute["390#/"],...pos[f]),"| nhl",pc(perRoute["390#/sports/NHL"],...pos[f]),"| rec",pc(perRoute["390"+rec],...pos[f]));
fs.writeFileSync("cov.json",JSON.stringify({pos,uni:[...uni].join("")}));fs.writeFileSync("boxes.json",JSON.stringify(boxes));
for(const k of ["banner","other"])console.log(k,[...new Set(boxes.filter(x=>x[8]===k).map(x=>`${x[0]} ${x[3]} ${x[4]}x${x[5]}>${x[6]}x${x[7]} k${(Math.max(x[6]/x[4],x[7]/x[5])*x[1]).toFixed(2)}`))].join("\n  "));process.exit(0)
