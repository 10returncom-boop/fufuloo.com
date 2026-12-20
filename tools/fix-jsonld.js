/* 修 JSON-LD：補回被錯放的括號 + 相對網址轉絕對 */
const fs = require('fs');
const path = require('path');
const ROOT = 'D:\\_____325WWW______21站\\fufuloo.com';
const SKIP = /[\\/](_backup|_存檔|node_modules|\.git|tools)[\\/]/i;

function walk(dir, out){
  for (const e of fs.readdirSync(dir,{withFileTypes:true})){
    const p = path.join(dir,e.name);
    if (e.isDirectory()){ if(!SKIP.test(p+path.sep)) walk(p,out); }
    else if (/\.html$/i.test(e.name)) out.push(p);
  }
  return out;
}
const abs = u => 'https://fufuloo.com/' + u.replace(/\\/g,'/').replace(/^\/+/,'');

function fixValue(v, pageAbs){
  if (typeof v === 'string'){
    if (/^(https?:|mailto:|tel:)/.test(v)) return v;
    if (v.startsWith('../') || v.startsWith('./')){
      const p = path.resolve(path.dirname(pageAbs), v);
      const rel = path.relative(ROOT, p).replace(/\\/g,'/');
      return abs(rel);
    }
    return v;
  }
  if (Array.isArray(v)) return v.map(x=>fixValue(x,pageAbs));
  if (v && typeof v === 'object'){
    const o = {};
    for (const k of Object.keys(v)) o[k] = fixValue(v[k], pageAbs);
    return o;
  }
  return v;
}

let fixed = 0, scanned = 0;
for (const f of walk(ROOT, [])){
  let html = fs.readFileSync(f,'utf8');
  const before = html;
  html = html.replace(/(<script[^>]*application\/ld\+json[^>]*>)([\s\S]*?)(<\/script>)/g, (m, open, body, close) => {
    let txt = body.trim();
    if (!txt) return m;
    scanned++;
    // 修復錯位括號："keywords": "..." }, "datePublished"
    txt = txt.replace(/("keywords":\s*"[^"]*")\}\s*,\s*"datePublished"/g, '$1, "datePublished"');
    let obj;
    try { obj = JSON.parse(txt); }
    catch(e){ return m; }
    obj = fixValue(obj, f);
    return open + '\n' + JSON.stringify(obj) + '\n' + close;
  });
  if (html !== before){ fs.writeFileSync(f, html, 'utf8'); fixed++; }
}
console.log('掃描 JSON-LD 頁面:', scanned, ' 修改檔案:', fixed);
