/* 依 .cfignore 計算真正會上傳的檔案清單與風險 */
const fs = require('fs');
const path = require('path');
const ROOT = process.cwd();

const patterns = fs.readFileSync('.cfignore','utf8').split(/\r?\n/).map(s=>s.trim()).filter(s=>s && !s.startsWith('#'));
function ignored(rel){
  return patterns.some(pat=>{
    if (pat.startsWith('*.')) return rel.endsWith(pat.slice(1));
    const base = pat.replace(/\/$/,'');
    return rel === base || rel.startsWith(base + '/') || rel.startsWith(base + '.') || rel.includes('/' + base + '/');
  });
}

const files = [];
(function walk(dir){
  for (const e of fs.readdirSync(dir, { withFileTypes:true })){
    const abs = path.join(dir, e.name);
    const rel = path.relative(ROOT, abs).split(path.sep).join('/');
    if (ignored(rel)) continue;
    if (e.isDirectory()) walk(abs);
    else files.push({ rel, size: fs.statSync(abs).size });
  }
})(ROOT);

files.sort((a,b)=>b.size-a.size);
const total = files.reduce((a,f)=>a+f.size,0);
console.log('上傳檔案數：', files.length);
console.log('總容量：', (total/1048576).toFixed(1), 'MB');
console.log('單檔 >25MiB：', files.filter(f=>f.size>25*1048576).length);
console.log('前 12 大檔：');
files.slice(0,12).forEach(f=>console.log('  ' + (f.size/1048576).toFixed(2) + ' MB  ' + f.rel));
console.log('分類統計：');
const bucket = {};
for (const f of files){
  const k = f.rel.split('/')[0];
  bucket[k] = bucket[k] || { n:0, size:0 };
  bucket[k].n++; bucket[k].size += f.size;
}
Object.entries(bucket).sort((a,b)=>b[1].size-a[1].size).forEach(([k,v])=>console.log(`  ${k}: ${v.n} 檔, ${(v.size/1048576).toFixed(1)} MB`));
console.log('關鍵檔存在：', ['_headers','_redirects','404.html','index.html','robots.txt','sitemap.xml','rss.xml','assets/og/home.png','assets/icons/lab/favicon.svg'].map(n=>n+'='+files.some(f=>f.rel===n)).join(' '));
