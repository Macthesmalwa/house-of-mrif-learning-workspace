const http = require('node:http');
const fs = require('node:fs');
const path = require('node:path');
const files = {'/ssc.js':'ssc.js','/studio.js':'studio.js','/terms.html':'terms.html','/privacy.html':'privacy.html','/legal.css':'legal.css','/portal.html':'portal.html','/portal.css':'portal.css','/portal.js':'portal.js','/':'index.html','/index.html':'index.html','/style.css':'style.css','/app.js':'app.js','/logo-symbol.png':'logo-symbol.png','/website-logo.png':'website-logo.png','/brand-logo.png':'brand-logo.png'};
const types = {'.png':'image/png','.html':'text/html; charset=utf-8','.css':'text/css; charset=utf-8','.js':'text/javascript; charset=utf-8'};
http.createServer((req,res)=>{
 const name=files[new URL(req.url,'http://localhost').pathname];
 if(!name){res.writeHead(404);res.end('Not found');return}
 fs.readFile(path.join(__dirname,name),(err,data)=>{
  if(err){res.writeHead(500);res.end('Unable to read file');return}
  res.writeHead(200,{'Content-Type':types[path.extname(name)]});res.end(data);
 });
}).listen(4173,'127.0.0.1',()=>console.log('House of Márifà: http://localhost:4173'));






