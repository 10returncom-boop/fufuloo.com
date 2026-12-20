/* 極簡靜態伺服器：node tools/serve.js 8899
   支援乾淨 URL（無副檔名 → .html 或 /index.html），模擬 Cloudflare Pages 行為 */
const http = require('http');
const fs = require('fs');
const path = require('path');
const ROOT = 'D:/_____325WWW______21站/fufuloo.com';
const port = +process.argv[2] || 8899;
const MIME = { '.html': 'text/html; charset=utf-8', '.css': 'text/css; charset=utf-8', '.js': 'application/javascript; charset=utf-8', '.json': 'application/json; charset=utf-8', '.webp': 'image/webp', '.jpg': 'image/jpeg', '.jpeg': 'image/jpeg', '.png': 'image/png', '.svg': 'image/svg+xml', '.xml': 'application/xml; charset=utf-8', '.txt': 'text/plain; charset=utf-8', '.ico': 'image/x-icon' };

http.createServer((req, res) => {
  let p = decodeURIComponent(req.url.split('?')[0]);
  let abs = path.join(ROOT, p);
  const tryFiles = [abs, abs + '.html', path.join(abs, 'index.html')];
  let file = tryFiles.find(f => { try { return fs.statSync(f).isFile(); } catch { return false; } });
  if (!file) {
    res.writeHead(404, { 'Content-Type': 'text/html; charset=utf-8' });
    res.end(fs.readFileSync(path.join(ROOT, '404.html')));
    return;
  }
  const ext = path.extname(file).toLowerCase();
  res.writeHead(200, { 'Content-Type': MIME[ext] || 'application/octet-stream' });
  fs.createReadStream(file).pipe(res);
}).listen(port, () => console.log('serving ' + ROOT + ' on http://localhost:' + port));
