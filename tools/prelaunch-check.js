/* 上線前全面檢查：靜態結構 + 資源存在 + 內容品質 + 部署風險 */
const fs = require('fs');
const path = require('path');

const ROOT = 'D:\\_____325WWW______21站\\fufuloo.com';
const SKIP_DIRS = /[\\/](_backup|_存檔|node_modules|\.git|\.wrangler|images-png|tools)[\\/]/i;

const R = { dead:[], missing:[], anchor:[], case:[], space:[], mixed:[], localpath:[],
  imgDim:[], alt:[], h1:[], title:[], desc:[], canon:[], dupTitle:[], dupDesc:[],
  simp:[], risky:[], jsonld:[], js:[], css:[], rss:[], sitemap:[], misc:[] };

const SIMPLIFIED = eval(fs.readFileSync(path.join(ROOT,'tools','audit-full.js'),'utf8').match(/const SIMPLIFIED = (\[[\s\S]*?\]);/)[1]);

const RISKY = ['保證','保值','絕對','穩賺','100%','零風險','無風險','必漲','包賺','最便宜','第一名','永久不變','絕不褪色','保證金'];

function walk(dir, out){
  for (const e of fs.readdirSync(dir, { withFileTypes:true })){
    const p = path.join(dir, e.name);
    if (e.isDirectory()){ if (!SKIP_DIRS.test(p + path.sep)) walk(p, out); }
    else out.push(p);
  }
  return out;
}
const ALL = walk(ROOT, []);
const REL = f => path.relative(ROOT, f).replace(/\\/g,'/');

// 精確大小寫存在檢查
const dirCache = new Map();
function existsExact(abs){
  const dir = path.dirname(abs), name = path.basename(abs);
  if (!dirCache.has(dir)){ try { dirCache.set(dir, new Set(fs.readdirSync(dir))); } catch { dirCache.set(dir, new Set()); } }
  return dirCache.get(dir).has(name);
}

function resolveRef(pageAbs, url){
  let u = url.split('#')[0].split('?')[0];
  if (!u) return null;
  try { u = decodeURIComponent(u); } catch {}
  let abs;
  if (u.startsWith('/')) abs = path.join(ROOT, u.slice(1));
  else abs = path.resolve(path.dirname(pageAbs), u);
  if (u.endsWith('/') || u === '' ) abs = path.join(abs, 'index.html');
  else if (!path.extname(abs)) {
    const a1 = abs + '.html';
    const a2 = path.join(abs, 'index.html');
    if (fs.existsSync(a1)) abs = a1; else if (fs.existsSync(a2)) abs = a2;
  }
  return abs;
}

// 圖片尺寸解析
function imgSize(buf){
  if (buf.length > 30 && buf.toString('ascii',0,4) === 'RIFF'){
    const kind = buf.toString('ascii',8,12);
    if (kind === 'WEBP'){
      const chunk = buf.toString('ascii',12,16);
      if (chunk === 'VP8X') return { w: 1 + buf.readUIntLE(24,3), h: 1 + buf.readUIntLE(27,3) };
      if (chunk === 'VP8 '){ return { w: buf.readUInt16LE(26) & 0x3fff, h: buf.readUInt16LE(28) & 0x3fff }; }
      if (chunk === 'VP8L'){ const b = buf.readUInt32LE(21); return { w: (b & 0x3fff) + 1, h: ((b >> 14) & 0x3fff) + 1 }; }
    }
    return { w: 0, h: 0 };
  }
  if (buf[0] === 0x89 && buf[1] === 0x50) return { w: buf.readUInt32BE(16), h: buf.readUInt32BE(20) };
  if (buf[0] === 0xFF && buf[1] === 0xD8){
    let i = 2;
    while (i < buf.length - 9){
      if (buf[i] !== 0xFF){ i++; continue; }
      const m = buf[i+1];
      if (m >= 0xC0 && m <= 0xCF && m !== 0xC4 && m !== 0xC8 && m !== 0xCC){
        return { h: buf.readUInt16BE(i+5), w: buf.readUInt16BE(i+7) };
      }
      i += 2 + buf.readUInt16BE(i+2);
    }
  }
  return { w: 0, h: 0 };
}

const htmlFiles = ALL.filter(f => f.toLowerCase().endsWith('.html'));
const pages = new Map();
for (const f of htmlFiles) pages.set(f, fs.readFileSync(f, 'utf8'));

const titles = new Map(), descs = new Map();
const cssVersions = new Set(), jsVersions = new Set();

for (const [f, html] of pages){
  const rel = REL(f);
  const isTpl = rel.includes('_components/');
  // 結構
  const th = [...html.matchAll(/<title>([\s\S]*?)<\/title>/g)].map(m=>m[1].trim());
  if (th.length === 0) R.title.push(rel + '：缺 title');
  else if (th.length > 1) R.title.push(rel + `：title x${th.length}`);
  else { titles.set(th[0], (titles.get(th[0])||[]).concat(rel)); }
  const dm = /<meta\s+name="description"\s+content="([^"]*)"/.exec(html);
  if (!dm) R.desc.push(rel + '：缺 description');
  else { descs.set(dm[1], (descs.get(dm[1])||[]).concat(rel)); }
  const h1s = [...html.matchAll(/<h1[^>]*>[\s\S]*?<\/h1>/g)];
  if (h1s.length === 0 && !isTpl) R.h1.push(rel + '：無 H1');
  if (h1s.length > 1) R.h1.push(rel + `：H1 x${h1s.length}`);
  if (!/<html[^>]*lang="zh-Hant/i.test(html)) R.misc.push(rel + '：html lang 非 zh-Hant');
  if (!/<meta\s+charset/i.test(html)) R.misc.push(rel + '：缺 charset');

  // 重複 id
  const ids = [...html.matchAll(/\sid="([^"]+)"/g)].map(m=>m[1]);
  const dup = ids.filter((v,i)=>ids.indexOf(v)!==i);
  if (dup.length) R.misc.push(rel + '：重複 id ' + [...new Set(dup)].slice(0,5).join(','));

  // 連結與資源
  for (const m of html.matchAll(/(?:href|src)="([^"]+)"/g)){
    const url = m[1];
    if (/\{\{|'|\+|\$\{/.test(url)) continue;
    if (/^(https?:|mailto:|tel:|javascript:|data:|#)/i.test(url)){
      if (/^http:\/\//i.test(url) && !/localhost|127\.0\.0\.1/.test(url)) R.mixed.push(rel + ' → ' + url);
      if (/file:\/\//i.test(url)) R.localpath.push(rel + ' → ' + url);
      if (/^https?:\/\/localhost/i.test(url)) R.localpath.push(rel + ' → ' + url);
      continue;
    }
    if (/^\/(assets|images|blog|encyclopedia|news|lab|shop|admin)\//.test(url) === false && url.startsWith('/') && !url.startsWith('//')){
      // 根絕對路徑：允許，但檢查存在
    }
    const abs = resolveRef(f, url);
    if (!abs) continue;
    if (!fs.existsSync(abs)){ R.dead.push(rel + ' → ' + url); continue; }
    if (!existsExact(abs)) R.case.push(rel + ' → ' + url);
    if (/[\u4e00-\u9fa5\s]/.test(decodeURIComponent(url.split('#')[0].split('?')[0]))) R.space.push(rel + ' → ' + url);
    // 錨點
    const hash = url.split('#')[1];
    if (hash && /\.(html|htm)$/i.test(abs)){
      const target = pages.get(abs);
      if (target){
        const tIds = new Set([...target.matchAll(/\sid="([^"]+)"/g)].map(x=>x[1]));
        const name = decodeURIComponent(hash);
        if (!tIds.has(name) && name !== '' ) R.anchor.push(rel + ' → ' + url);
      }
    }

  }

  // img 尺寸與 alt
  for (const m of html.matchAll(/<img\b[^>]*>/g)){
    const tag = m[0];
    const sm = /\ssrc="([^"]+)"/.exec(tag);
    if (!sm) continue;
    const u2 = sm[1].split('?')[0];
    if (/^(https?:|data:)/.test(u2)) continue;
    let a2; try { a2 = decodeURIComponent(u2); } catch { a2 = u2; }
    const abs2 = a2.startsWith('/') ? path.join(ROOT, a2.slice(1)) : path.resolve(path.dirname(f), a2);
    const w = /\swidth="(\d+)"/.exec(tag), hh = /\sheight="(\d+)"/.exec(tag);
    if (!w || !hh || !fs.existsSync(abs2)) continue;
    const s2 = imgSize(fs.readFileSync(abs2));
    if (s2.w && s2.h && Math.abs((Number(w[1])/Number(hh[1])) - (s2.w/s2.h)) > 0.06){
      R.imgDim.push(`${rel} → ${u2}：標 ${w[1]}x${hh[1]}，實 ${s2.w}x${s2.h}`);
    }
  }
  // img alt
  for (const m of html.matchAll(/<img\b[^>]*>/g)){
    const t = m[0];
    if (!/\salt="/.test(t)) R.alt.push(rel + ' → ' + (/(?:src)="([^"]*)"/.exec(t) || [,'?'])[1]);
  }

  // 簡體 / 敏感字
  const text = html.replace(/<script[\s\S]*?<\/script>/g,'').replace(/<style[\s\S]*?<\/style>/g,'');
  const simp = new Set();
  for (const w of SIMPLIFIED){ if (text.includes(w)) simp.add(w); }
  if (simp.size) R.simp.push(rel + '：' + [...simp].join('、'));
  for (const w of RISKY){
    if (text.includes(w)) R.risky.push(rel + '：' + w);
  }

  // JSON-LD
  for (const m of html.matchAll(/<script[^>]*application\/ld\+json[^>]*>([\s\S]*?)<\/script>/g)){
    try { JSON.parse(m[1]); } catch(e){ R.jsonld.push(rel + '：' + e.message.slice(0,80)); }
  }
  // inline JS
  for (const m of html.matchAll(/<script(?![^>]*src=)(?![^>]*ld\+json)[^>]*>([\s\S]*?)<\/script>/g)){
    if (!m[1].trim()) continue;
    try { new Function(m[1]); } catch(e){ R.js.push(rel + '：' + e.message.slice(0,80)); }
  }
  // css 版本
  for (const m of html.matchAll(/assets\/css\/site-2026\.css(\?v=[\w]+)?/g)) cssVersions.add(m[1] || '(none)');
  for (const m of html.matchAll(/assets\/js\/main\.js(\?v=[\w]+)?/g)) jsVersions.add(m[1] || '(none)');
}

for (const [t, list] of titles) if (list.length > 1 && !t.includes('商店後台')) R.dupTitle.push(t + ' ← ' + list.join(' , '));
for (const [d, list] of descs) if (list.length > 1) R.dupDesc.push(d.slice(0,40) + '… ← ' + list.join(' , '));

// sitemap
const smPath = path.join(ROOT,'sitemap.xml');
if (fs.existsSync(smPath)){
  const sm = fs.readFileSync(smPath,'utf8');
  for (const m of sm.matchAll(/<loc>([^<]+)<\/loc>/g)){
    const u = m[1].trim();
    if (!u.startsWith('https://fufuloo.com')){ R.sitemap.push('非本站 ' + u); continue; }
    let p = u.replace('https://fufuloo.com','');
    if (p === '' ) p = '/';
    const abs = resolveRef(path.join(ROOT,'x.html'), p);
    if (!abs || !fs.existsSync(abs)) R.sitemap.push('查無檔案 ' + u);
  }
}
// rss
const rssPath = path.join(ROOT,'rss.xml');
if (fs.existsSync(rssPath)){
  const rss = fs.readFileSync(rssPath,'utf8');
  const items = [...rss.matchAll(/<item>[\s\S]*?<\/item>/g)];
  if (!items.length) R.rss.push('無 item');
  for (const it of items){
    const l = /<link>([^<]+)<\/link>/.exec(it[0]);
    if (!l) { R.rss.push('item 缺 link'); continue; }
    const abs = resolveRef(path.join(ROOT,'x.html'), l[1].replace('https://fufuloo.com',''));
    if (!abs || !fs.existsSync(abs)) R.rss.push('rss 連結查無檔案 ' + l[1]);
  }
  if (!/<rss[^>]*version="2\.0"/.test(rss)) R.rss.push('缺 rss 2.0 宣告');
}

// 部署風險
const deploy = ALL.filter(f => !/\.(bak|zip|psd|ai)$/i.test(f));
const heavy = deploy.filter(f => fs.statSync(f).size > 25*1024*1024);
const total = deploy.reduce((a,f)=>a+fs.statSync(f).size,0);
const junk = ALL.filter(f => /(Thumbs\.db|\.DS_Store|desktop\.ini)$/i.test(f));

// 輸出
const lines = [];
const push = (t, arr) => { lines.push(`\n## ${t}：${arr.length}`); arr.slice(0,200).forEach(x=>lines.push(' - ' + x)); };
push('死鏈／缺檔', R.dead);
push('大小寫不一致（CF 會 404）', R.case);
push('中文或空白檔名（需 URL 編碼）', [...new Set(R.space)]);
push('錨點不存在', R.anchor);
push('圖片寬高與實際比例不符', R.imgDim);
push('圖片缺 alt', R.alt);
push('H1 異常', R.h1);
push('title 問題', R.title);
push('description 缺漏', R.desc);
push('重複 title', R.dupTitle);
push('重複 description', R.dupDesc);
push('簡體字', R.simp);
push('敏感字眼（保證/保值…）', R.risky);
push('JSON-LD 解析失敗', R.jsonld);
push('頁內 JS 語法錯誤', R.js);
push('sitemap 問題', R.sitemap);
push('rss 問題', R.rss);
push('http:// 混合內容', R.mixed);
push('本機路徑洩漏', R.localpath);
push('其他結構問題', R.misc);

lines.push('\n## 部署風險');
lines.push(` - 檔案總數（不含備份）：${deploy.length}`);
lines.push(` - 總容量：${(total/1024/1024).toFixed(1)} MB`);
lines.push(` - 單檔 >25MiB：${heavy.length} ${heavy.map(f=>REL(f)).slice(0,5).join(', ')}`);
lines.push(` - 系統垃圾檔：${junk.length} ${junk.map(f=>REL(f)).slice(0,5).join(', ')}`);
lines.push(` - site-2026.css 版本：${[...cssVersions].join(' | ')}`);
lines.push(` - main.js 版本：${[...jsVersions].join(' | ')}`);
lines.push(` - 檢查頁面數：${htmlFiles.length}`);

const out = lines.join('\n');
fs.writeFileSync(path.join(ROOT,'tools','prelaunch-report.txt'), out, 'utf8');
console.log(out);
