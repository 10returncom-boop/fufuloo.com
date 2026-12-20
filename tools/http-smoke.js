/* HTTP 冒煙測試：本機 server 逐頁、逐資源請求，確認 200 與乾淨路徑行為 */
const fs = require('fs');
const path = require('path');
const ROOT = 'D:\\_____325WWW______21站\\fufuloo.com';
const BASE = 'http://localhost:8899';
const SKIP = /[\\/](_backup|_存檔|node_modules|\.git|tools)[\\/]/i;

function walk(dir,out){
  for (const e of fs.readdirSync(dir,{withFileTypes:true})){
    const p = path.join(dir,e.name);
    if (e.isDirectory()){ if(!SKIP.test(p+path.sep)) walk(p,out); }
    else out.push(p);
  }
  return out;
}
const ALL = walk(ROOT,[]);
const pages = ALL.filter(f=>/\.html$/i.test(f));
const assets = new Set();
for (const f of pages){
  const h = fs.readFileSync(f,'utf8');
  for (const m of h.matchAll(/(?:href|src)="([^"]+)"/g)){
    const u = m[1];
    if (!/^(?:\/|\.\.?\/)/.test(u) || /\{\{|'|\+/.test(u)) continue;
    if (!/\.(css|js|webp|jpe?g|png|svg|ico|xml|webp|woff2?|txt)$/i.test(u.split('?')[0])) continue;
    assets.add(u.split('?')[0]);
  }
}

async function check(urlPath){
  try{
    const r = await fetch(BASE + encodeURI(urlPath), { redirect:'manual' });
    return { urlPath, status: r.status, type: r.headers.get('content-type') || '', len: Number(r.headers.get('content-length')||0) };
  }catch(e){ return { urlPath, status:0, type:'ERR '+e.message, len:0 }; }
}

(async () => {
  const pageUrls = pages.map(f => '/' + path.relative(ROOT,f).replace(/\\/g,'/'))
    .map(u => u.replace(/\/index\.html$/, '/'));
  const unique = [...new Set(pageUrls)];
  const bad = [];
  for (let i=0;i<unique.length;i+=8){
    const res = await Promise.all(unique.slice(i,i+8).map(check));
    for (const r of res) if (r.status !== 200) bad.push(r);
  }
  console.log(`頁面：${unique.length} 個，非 200：${bad.length}`);
  bad.slice(0,20).forEach(b=>console.log('  ✗', b.status, b.urlPath));

  const assetList = [...assets].map(u => u.startsWith('/') ? u : '/' + u.replace(/^\.\.?\//,''));
  const badA = [];
  for (let i=0;i<assetList.length;i+=10){
    const res = await Promise.all(assetList.slice(i,i+10).map(check));
    for (const r of res) if (r.status !== 200) badA.push(r);
  }
  console.log(`資源：${assetList.length} 個，非 200：${badA.length}`);
  badA.slice(0,20).forEach(b=>console.log('  ✗', b.status, b.urlPath));

  // 特殊端點
  const specials = ['/', '/404.html', '/this-page-does-not-exist', '/robots.txt', '/sitemap.xml', '/rss.xml',
    '/blog/', '/news/', '/encyclopedia/', '/lab/', '/shop/', '/admin/', '/artassessment/',
    '/assets/og/home.png', '/assets/icons/lab/favicon.svg', '/search.html'];
  for (const s of specials){
    const r = await check(s);
    console.log(`  ${String(r.status).padEnd(4)} ${s}  ${r.type.split(';')[0]}`);
  }
})();
