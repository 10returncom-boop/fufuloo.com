/* 依圖片實際比例校正 <img width/height>（保留宣告寬度，重算高度） */
const fs = require('fs');
const path = require('path');
const ROOT = 'D:\\_____325WWW______21站\\fufuloo.com';
const SKIP = /[\\/](_backup|_存檔|node_modules|\.git|tools)[\\/]/i;

function walk(dir,out){
  for (const e of fs.readdirSync(dir,{withFileTypes:true})){
    const p = path.join(dir,e.name);
    if (e.isDirectory()){ if(!SKIP.test(p+path.sep)) walk(p,out); }
    else if (/\.html$/i.test(e.name)) out.push(p);
  }
  return out;
}
function size(buf){
  if (buf.length>30 && buf.toString('ascii',0,4)==='RIFF' && buf.toString('ascii',8,12)==='WEBP'){
    const c = buf.toString('ascii',12,16);
    if (c==='VP8X') return {w:1+buf.readUIntLE(24,3), h:1+buf.readUIntLE(27,3)};
    if (c==='VP8 ') return {w:buf.readUInt16LE(26)&0x3fff, h:buf.readUInt16LE(28)&0x3fff};
    if (c==='VP8L'){ const b=buf.readUInt32LE(21); return {w:(b&0x3fff)+1,h:((b>>14)&0x3fff)+1}; }
    return null;
  }
  if (buf[0]===0x89&&buf[1]===0x50) return {w:buf.readUInt32BE(16),h:buf.readUInt32BE(20)};
  if (buf[0]===0xFF&&buf[1]===0xD8){
    let i=2;
    while(i<buf.length-9){
      if (buf[i]!==0xFF){i++;continue;}
      const m=buf[i+1];
      if (m>=0xC0&&m<=0xCF&&m!==0xC4&&m!==0xC8&&m!==0xCC) return {h:buf.readUInt16BE(i+5),w:buf.readUInt16BE(i+7)};
      i += 2+buf.readUInt16BE(i+2);
    }
  }
  return null;
}

let touched=0, filesChanged=0;
for (const f of walk(ROOT,[])){
  const html = fs.readFileSync(f,'utf8');
  const out = html.replace(/<img\b[^>]*>/g, tag => {
    const srcM = /\ssrc="([^"?]+)(?:\?[^"]*)?"/.exec(tag);
    const wM = /\swidth="(\d+)"/.exec(tag), hM = /\sheight="(\d+)"/.exec(tag);
    if (!srcM || !wM || !hM) return tag;
    let u = srcM[1];
    if (/^(https?:|data:)/.test(u)) return tag;
    try { u = decodeURIComponent(u); } catch {}
    const abs = u.startsWith('/') ? path.join(ROOT,u.slice(1)) : path.resolve(path.dirname(f),u);
    if (!fs.existsSync(abs)) return tag;
    let s; try { s = size(fs.readFileSync(abs)); } catch { return tag; }
    if (!s || !s.w || !s.h) return tag;
    const dw = Number(wM[1]), dh = Number(hM[1]);
    if (Math.abs(dw/dh - s.w/s.h) <= 0.05) return tag;
    const nh = Math.round(dw * s.h / s.w);
    touched++;
    return tag.replace(/\swidth="\d+"/, ` width="${dw}"`).replace(/\sheight="\d+"/, ` height="${nh}"`);
  });
  if (out !== html){ fs.writeFileSync(f,out,'utf8'); filesChanged++; }
}
console.log('校正 <img> 尺寸:', touched, ' 檔案:', filesChanged);
