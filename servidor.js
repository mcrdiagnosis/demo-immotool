// Demo de la tienda. Uso: node servidor.js [puerto] [--red]
// Sin --red solo se ve desde este ordenador. Con --red, tambien desde la red local (movil, otro PC).
const http = require('http'), fs = require('fs'), path = require('path');
const RAIZ = __dirname, red = process.argv.includes('--red');
const PUERTO = Number(process.argv.find((a) => /^\d+$/.test(a)) || process.env.PORT || 4321);
const TIPOS = { '.html': 'text/html; charset=utf-8', '.js': 'text/javascript; charset=utf-8', '.css': 'text/css; charset=utf-8', '.webp': 'image/webp', '.jpg': 'image/jpeg' };
http.createServer((req, res) => {
  let u;
  try { u = decodeURIComponent(req.url.split('?')[0]); } catch { res.writeHead(400); return res.end(); }
  const pantalla = /^\/([A-Za-z]+)\.dc\.html$/.exec(u);
  if (pantalla) { res.writeHead(302, { location: '/?d=' + pantalla[1] }); return res.end(); }
  const f = path.resolve(RAIZ, '.' + (u === '/' ? '/index.html' : u));
  const tipo = TIPOS[path.extname(f)];
  if (!f.startsWith(RAIZ + path.sep) || !tipo || f === __filename || !fs.existsSync(f)) { res.writeHead(404, { 'content-type': 'text/plain; charset=utf-8' }); return res.end('No existe'); }
  res.writeHead(200, { 'content-type': tipo, 'cache-control': 'no-cache', 'x-content-type-options': 'nosniff' });
  fs.createReadStream(f).pipe(res);
}).listen(PUERTO, red ? '0.0.0.0' : '127.0.0.1', () => console.log('Demo lista en http://localhost:' + PUERTO));
