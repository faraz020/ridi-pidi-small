const http = require('node:http');
const fs = require('node:fs');
const path = require('node:path');
const root = __dirname;
const mime = {'.html':'text/html; charset=utf-8','.css':'text/css; charset=utf-8','.js':'text/javascript; charset=utf-8','.jpg':'image/jpeg','.webp':'image/webp','.mp4':'video/mp4','.mp3':'audio/mpeg'};
http.createServer((req,res) => {
  let filename;
  try { filename = path.resolve(root, '.' + decodeURIComponent(new URL(req.url,'http://localhost').pathname)); }
  catch { res.writeHead(400).end(); return; }
  if (filename !== root && !filename.startsWith(root + path.sep)) { res.writeHead(403).end(); return; }
  if (filename === root) filename = path.join(root,'index.html');
  fs.stat(filename,(err,stat) => {
    if (err || !stat.isFile()) { res.writeHead(404).end(); return; }
    const headers = {'Content-Type':mime[path.extname(filename)] || 'application/octet-stream','Accept-Ranges':'bytes'};
    const range = req.headers.range?.match(/^bytes=(\d+)-(\d*)$/);
    const start = range ? Number(range[1]) : 0;
    const end = range && range[2] ? Math.min(Number(range[2]),stat.size-1) : stat.size-1;
    if (start > end || start >= stat.size) { res.writeHead(416,{'Content-Range':`bytes */${stat.size}`}).end(); return; }
    headers['Content-Length'] = end-start+1;
    if(range) headers['Content-Range'] = `bytes ${start}-${end}/${stat.size}`;
    res.writeHead(range ? 206 : 200,headers);
    if (req.method === 'HEAD') res.end();
    else fs.createReadStream(filename,{start,end}).pipe(res);
  });
}).listen(Number(process.env.PORT || 3000),'127.0.0.1',() => console.log(`Rida’s bouquet is ready at http://localhost:${process.env.PORT || 3000}`));

