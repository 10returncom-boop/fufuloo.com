/* 依圖片真實像素修正全站 <img> 的 width / height（避免比例標錯造成版面抖動） */
const fs = require('fs');
const path = require('path');
const ROOT = 'D:/_____325WWW______21站/fufuloo.com';
const SKIP = /[\\/](_backup|_存檔|admin|tools|functions|\.wrangler|node_modules|artassessment)[\\/]/;

function walk(dir, out = []) {
  for (const e of fs.readdirSync(dir, { withFileTypes: true })) {
    const p = path.join(dir, e.name);
    if (SKIP.test(p + path.sep)) continue;
    if (e.isDirectory()) walk(p, out); else out.push(p);
  }
  return out;
}
function webpSize(b) {
  let p = 12;
  while (p < b.length - 8) {
    const t = b.toString('ascii', p, p + 4), len = b.readUInt32LE(p + 4);
    if (t === 'VP8X') return { w: b.readUIntLE(p + 12, 3) + 1, h: b.readUIntLE(p + 15, 3) + 1 };
    if (t === 'VP8 ') return { w: b.readUInt16LE(p + 14) & 0x3fff, h: b.readUInt16LE(p + 16) & 0x3fff };
    if (t === 'VP8L') { const x = b.readUInt32LE(p + 9); return { w: (x & 0x3fff) + 1, h: ((x >> 14) & 0x3fff) + 1 }; }
    p += 8 + len + (len % 2);
  }
  return null;
}
function jpgSize(b) {
  let p = 2;
  while (p < b.length) {
    if (b[p] !== 0xff) { p++; continue; }
    const m = b[p + 1], len = b.readUInt16BE(p + 2);
    if (m >= 0xc0 && m <= 0xcf && m !== 0xc4 && m !== 0xc8 && m !== 0xcc) return { h: b.readUInt16BE(p + 5), w: b.readUInt16BE(p + 7) };
    p += 2 + len;
  }
  return null;
}
const cache = new Map();
function sizeOf(abs) {
  if (cache.has(abs)) return cache.get(abs);
  let s = null;
  try {
    const b = fs.readFileSync(abs);
    s = abs.endsWith('.webp') ? webpSize(b) : /\.jpe?g$/i.test(abs) ? jpgSize(b) : null;
  } catch { s = null; }
  cache.set(abs, s); return s;
}

let files = 0, imgs = 0;
for (const f of walk(ROOT).filter(x => x.endsWith('.html'))) {
  const dir = path.dirname(f);
  let html = fs.readFileSync(f, 'utf8');
  let n = 0;
  const out = html.replace(/<img\b[^>]*>/g, tag => {
    const src = (tag.match(/src="([^"]+)"/) || [])[1];
    if (!src || /^https?:|^data:/.test(src)) return tag;
    const abs = path.resolve(dir, src.split('?')[0]);
    const real = sizeOf(abs);
    if (!real) return tag;
    let t = tag;
    if (/width="\d+"/.test(t)) t = t.replace(/width="\d+"/, `width="${real.w}"`);
    else t = t.replace(/<img/, `<img width="${real.w}"`);
    if (/height="\d+"/.test(t)) t = t.replace(/height="\d+"/, `height="${real.h}"`);
    else t = t.replace(/(<img[^>]*?)(\s*>)/, `$1 height="${real.h}"$2`);
    if (t !== tag) n++;
    return t;
  });
  if (n) { fs.writeFileSync(f, out, 'utf8'); files++; imgs += n; }
}
console.log(`圖片尺寸校正：${files} 個檔案、${imgs} 個 <img>`);
