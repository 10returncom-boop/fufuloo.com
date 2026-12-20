/* 全站健檢：死鏈、敏感字眼（保證/保值…）、圖片 alt/尺寸、meta、sitemap 一致性、簡體字、空連結 */
const fs = require('fs');
const path = require('path');

const ROOT = process.cwd();
const SKIP_DIR = /[\\/](_backup|_存檔|\.git|node_modules|\.wrangler|tools|functions|_components)[\\/]/;

function walk(dir, out = []) {
  for (const e of fs.readdirSync(dir, { withFileTypes: true })) {
    const p = path.join(dir, e.name);
    if (e.isDirectory()) { if (!SKIP_DIR.test(p + path.sep)) walk(p, out); }
    else if (/\.html$/i.test(e.name)) out.push(p);
  }
  return out;
}

/* 敏感字眼：過度承諾／保證獲利／保值增值 */
const WORDS = [
  '保證', '保固', '保本', '保值', '增值', '升值', '穩賺', '必賺', '必漲', '必升',
  '零風險', '無風險', '百分百', '100%', '絕對', '永遠不', '絕不', '翻倍', '包準',
  '包您', '一定漲', '一定賺', '穩賺不賠', '抗跌', '投資報酬', '獲利', '賺錢',
  '最便宜', '最頂級', '第一名', '唯一', '獨家', '全球最', '台灣最',
  '保證獲利', '保證收益', '保證回報', '保價', '回收價保證'
];
/* 允許出現的上下文（避免誤殺合法說明） */
const WORD_ALLOW = /(不能保證|無法保證|不保證|不代表|並非|不等於|沒有保證|談不上保證|不能保值|未必保值|不保值|保值性|保值能力|保值與否|是否保值|保值空間|保值效果|保值率)/;

const SIMPLIFIED = ['清洁','判断','立体','朦胧','溢价','这个','宝石学','鉴定','宝石','黄金','钻石','价值','价格','说明','介绍','保养','投资','市场','购买','网络','台湾','万','与','为','对','说','时','会','还','让','从','仅','么','亿','众','团','场','庆','规','则','级','线','结','构','图','书','标','准','认','证','鉴'];

const problems = { deadlink: [], words: [], imgAlt: [], imgSize: [], meta: [], sitemap: [], simplified: [], emptyHref: [], canonical: [] };

const htmlFiles = walk(ROOT).sort();
const rel = f => path.relative(ROOT, f).replace(/\\/g, '/');

function fileExists(hrefPath) {
  const p = decodeURIComponent(hrefPath);
  const abs = path.join(ROOT, p);
  if (fs.existsSync(abs)) {
    const st = fs.statSync(abs);
    if (st.isDirectory()) return fs.existsSync(path.join(abs, 'index.html'));
    return true;
  }
  if (!path.extname(p) && fs.existsSync(abs + '.html')) return true;
  if (!path.extname(p) && fs.existsSync(path.join(abs, 'index.html'))) return true;
  if (p.endsWith('/') && fs.existsSync(path.join(abs, 'index.html'))) return true;
  return false;
}

for (const f of htmlFiles) {
  const r = rel(f);
  const src = fs.readFileSync(f, 'utf8');
  const dir = path.dirname(r);

  /* 1. 連結與資源 */
  const attrs = [...src.matchAll(/(?:href|src)\s*=\s*["']([^"']+)["']/gi)].map(m => m[1]);
  for (const a of attrs) {
    if (!a || /^(https?:|mailto:|tel:|javascript:|data:|#|\/\/)/i.test(a)) continue;
    if (a.startsWith('/')) {
      const absP = a.split('#')[0].split('?')[0];
      if (!fileExists(absP)) problems.deadlink.push(`${r} -> ${a}`);
      continue;
    }
    if (a.startsWith('#')) continue;
    const clean = a.split('#')[0].split('?')[0];
    if (!clean) continue;
    const target = path.posix.join(dir, clean);
    if (!fileExists(target)) problems.deadlink.push(`${r} -> ${a}`);
  }
  /* srcset */
  for (const m of src.matchAll(/srcset\s*=\s*["']([^"']+)["']/gi)) {
    for (const part of m[1].split(',')) {
      const u = part.trim().split(/\s+/)[0];
      if (!u || /^https?:/i.test(u)) continue;
      const target = path.posix.join(dir, u.split('#')[0].split('?')[0]);
      if (!fileExists(target)) problems.deadlink.push(`${r} -> srcset ${u}`);
    }
  }

  /* 2. 敏感字眼（去 script/style） */
  const text = src.replace(/<script[\s\S]*?<\/script>/gi, ' ').replace(/<style[\s\S]*?<\/style>/gi, ' ')
    .replace(/<!--[\s\S]*?-->/g, ' ').replace(/<[^>]+>/g, ' ');
  for (const w of WORDS) {
    let idx = -1;
    while ((idx = text.indexOf(w, idx + 1)) !== -1) {
      const ctx = text.slice(Math.max(0, idx - 18), idx + w.length + 18).replace(/\s+/g, ' ').trim();
      if (WORD_ALLOW.test(ctx)) continue;
      const pre = text.slice(Math.max(0, idx - 8), idx);
      if (/(無|不|非|未|沒有|並無|不是|難以|不能|無法|不必|不用)[^。，]{0,4}$/.test(pre)) continue;
      problems.words.push(`${r} [${w}] …${ctx}…`);
      break; /* 每檔每詞只報一次 */
    }
  }

  /* 3. 圖片 alt / 尺寸 */
  for (const m of src.matchAll(/<img\b[^>]*>/gi)) {
    const tag = m[0];
    if (/' \+/.test(tag)) continue;
    const big = /class="[^"]*(hero|cover|banner)/.test(tag);
    const alt = (tag.match(/alt\s*=\s*["']([^"']*)["']/i) || [, null])[1];
    if (alt === null) problems.imgAlt.push(`${r} 缺 alt：${tag.slice(0, 90)}`);
    else if (!alt.trim()) { if (!big) problems.imgAlt.push(`${r} alt 空白：${(tag.match(/src\s*=\s*["']([^"']+)/i) || [, '?'])[1]}`); }
    else if (/^(image|img|photo|picture|圖|圖片|照片|示意圖|banner)$/i.test(alt.trim()))
      problems.imgAlt.push(`${r} alt 過於空泛「${alt}」`);
    if (!/\bwidth\s*=/.test(tag) || !/\bheight\s*=/.test(tag)) problems.imgSize.push(`${r} ${(tag.match(/src\s*=\s*["']([^"']+)/i) || [, '?'])[1]}`);
  }

  /* 4. meta */
  const title = (src.match(/<title>([\s\S]*?)<\/title>/i) || [, ''])[1].trim();
  const desc = (src.match(/<meta\s+name="description"\s+content="([^"]*)"/i) || [, ''])[1].trim();
  if (!title) problems.meta.push(`${r} 缺 title`);
  else if (title.length > 70) problems.meta.push(`${r} title ${title.length} 字過長：${title.slice(0, 40)}…`);
  if (!desc) problems.meta.push(`${r} 缺 description`);
  else if (desc.length < 45) problems.meta.push(`${r} description 僅 ${desc.length} 字過短`);
  else if (desc.length > 190) problems.meta.push(`${r} description ${desc.length} 字過長`);

  /* 5. canonical */
  if (/<link[^>]+rel="canonical"/i.test(src) === false) problems.canonical.push(`${r} 缺 canonical`);

  /* 6. 空連結 */
  for (const m of src.matchAll(/<a\b[^>]*href\s*=\s*["'](#|javascript:void\(0\)|)["'][^>]*>/gi)) {
    if (/' \+|"\s*\+/.test(m[0])) continue;
    if (!/class="[^"]*(fr-top|skip-link|tab|to-top)/.test(m[0])) problems.emptyHref.push(`${r} ${m[0].slice(0, 80)}`);
  }

  /* 7. 簡體字（只查正文） */
  const body = src.replace(/<script[\s\S]*?<\/script>/gi, ' ').replace(/<style[\s\S]*?<\/style>/gi, ' ');
  for (const ch of SIMPLIFIED) {
    if (body.includes(ch)) {
      const i = body.indexOf(ch);
      problems.simplified.push(`${r} [${ch}] …${body.slice(Math.max(0, i - 16), i + 16).replace(/\s+/g, ' ')}…`);
      break;
    }
  }
}

/* 8. sitemap 一致性 */
const smPath = path.join(ROOT, 'sitemap.xml');
if (fs.existsSync(smPath)) {
  const sm = fs.readFileSync(smPath, 'utf8');
  const locs = [...sm.matchAll(/<loc>([^<]+)<\/loc>/g)].map(m => m[1]);
  for (const loc of locs) {
    let u;
    try { u = new URL(loc); } catch { problems.sitemap.push(`格式錯誤 ${loc}`); continue; }
    let p = u.pathname.replace(/^\//, '');
    if (!p || p.endsWith('/')) p += 'index.html';
    if (!fileExists(p)) problems.sitemap.push(`指向不存在 ${loc}`);
  }
  console.log(`sitemap 共 ${locs.length} 條`);
}

/* 9. title/description 重複 */
const tmap = new Map(), dmap = new Map();
for (const f of htmlFiles) {
  const r = rel(f);
  const s = fs.readFileSync(f, 'utf8');
  const t = (s.match(/<title>([\s\S]*?)<\/title>/i) || [, ''])[1].trim();
  const d = (s.match(/<meta\s+name="description"\s+content="([^"]*)"/i) || [, ''])[1].trim();
  if (t) tmap.set(t, [...(tmap.get(t) || []), r]);
  if (d) dmap.set(d, [...(dmap.get(d) || []), r]);
}
const dupT = [...tmap.entries()].filter(([, v]) => v.length > 1);
const dupD = [...dmap.entries()].filter(([, v]) => v.length > 1);

console.log(`\n掃描 HTML：${htmlFiles.length} 頁`);
const dump = (name, arr, limit = 40) => {
  console.log(`\n## ${name}：${arr.length}`);
  arr.slice(0, limit).forEach(x => console.log('  - ' + x));
  if (arr.length > limit) console.log(`  …其餘 ${arr.length - limit} 筆`);
};
dump('死鏈／缺檔', problems.deadlink, 60);
dump('敏感字眼（保證/保值/絕對…）', problems.words, 80);
dump('圖片 alt 問題', problems.imgAlt, 40);
dump('圖片缺 width/height', problems.imgSize, 30);
dump('meta 問題', problems.meta, 40);
dump('缺 canonical', problems.canonical, 20);
dump('空連結', problems.emptyHref, 20);
dump('簡體字', problems.simplified, 30);
dump('sitemap 問題', problems.sitemap, 30);
console.log(`\n## 重複 title：${dupT.length}`);
dupT.slice(0, 15).forEach(([t, v]) => console.log(`  - 「${t.slice(0, 40)}」×${v.length}：${v.slice(0, 3).join(', ')}`));
console.log(`\n## 重複 description：${dupD.length}`);
dupD.slice(0, 15).forEach(([d, v]) => console.log(`  - 「${d.slice(0, 40)}…」×${v.length}：${v.slice(0, 3).join(', ')}`));
