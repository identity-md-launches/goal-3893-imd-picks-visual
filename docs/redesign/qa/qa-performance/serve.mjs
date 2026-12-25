import http from "node:http"; import fs from "node:fs"; import path from "node:path"; import zlib from "node:zlib";
const T={".html":"text/html",".js":"text/javascript",".css":"text/css",".svg":"image/svg+xml",".json":"application/json",".md":"text/markdown",".webp":"image/webp",".jpg":"image/jpeg",".png":"image/png",".woff2":"font/woff2",".txt":"text/plain"};
export function serve(dir){const cache=new Map();return new Promise(r=>{const s=http.createServer((q,a)=>{const u=decodeURIComponent(new URL(q.url,"http://x").pathname);
 if(u.startsWith("/api/")){a.writeHead(503,{"content-type":"application/json"});return a.end('{"error":"unavailable"}');}
 const f=path.join(dir,u==="/"?"index.html":u);if(!f.startsWith(dir)||!fs.existsSync(f)||fs.statSync(f).isDirectory()){a.writeHead(404);return a.end();}
 const e=path.extname(f);let c=cache.get(f);if(!c){const b=fs.readFileSync(f);const z=/html|js|css|svg|json|md|txt/.test(e);c={b:z?zlib.gzipSync(b,{level:9}):b,z};cache.set(f,c);}
 a.writeHead(200,{"content-type":T[e]||"application/octet-stream","content-length":c.b.length,"cache-control":"max-age=600",...(c.z?{"content-encoding":"gzip"}:{})});a.end(c.b);});
 s.listen(0,"127.0.0.1",()=>r({port:s.address().port,close:()=>s.close()}));});}
