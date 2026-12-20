const fs = require('fs');
const path = require('path');
const { execFileSync } = require('child_process');

const ROOT = 'D:\\_____325WWW______21站\\fufuloo.com';
const TMP = 'C:\\Users\\susi\\AppData\\Local\\Temp\\fufuicon';
const CHROME = 'C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe';

const SET = {
  encyclopedia: { c1:'#0e3b2e', c2:'#2f6a4c', ink:'#f6e7bb',
    glyph:`<path d="M16 18h32v30a4 4 0 0 1-4 4H20a4 4 0 0 1-4-4z" fill="none" stroke="currentColor" stroke-width="2.6"/>
<path d="M24 18v34" stroke="currentColor" stroke-width="2.2"/><path d="M31 27h12M31 34h12M31 41h8" stroke="currentColor" stroke-width="2.2" stroke-linecap="round"/>` },
  blog: { c1:'#3a2420', c2:'#7d4a3c', ink:'#f7e9d6',
    glyph:`<path d="M20 46l4-12 20-20 8 8-20 20z" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linejoin="round"/>
<path d="M24 34l8 8" stroke="currentColor" stroke-width="2.2"/><path d="M20 46l-2 4 4-2" fill="currentColor"/>` },
  news: { c1:'#2b1f12', c2:'#6b4a24', ink:'#f3e3c4',
    glyph:`<rect x="12" y="18" width="40" height="30" rx="3" fill="none" stroke="currentColor" stroke-width="2.6"/>
<rect x="18" y="24" width="12" height="10" fill="currentColor" opacity=".85"/>
<path d="M34 26h12M34 32h12M18 40h28M18 45h20" stroke="currentColor" stroke-width="2.2" stroke-linecap="round"/>` },
  lab: { c1:'#10262b', c2:'#2f6a6a', ink:'#d8f0e9',
    glyph:`<path d="M26 14h12v10l9 20a5 5 0 0 1-4.6 7H21.6A5 5 0 0 1 17 44l9-20z" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linejoin="round"/>
<path d="M22 34h20" stroke="currentColor" stroke-width="2.2"/><circle cx="28" cy="42" r="2.4" fill="currentColor"/><circle cx="35" cy="45" r="1.8" fill="currentColor"/>` },
  shop: { c1:'#232a14', c2:'#5a6b2f', ink:'#eef3d8',
    glyph:`<path d="M16 24h32l-2 26a3 3 0 0 1-3 3H21a3 3 0 0 1-3-3z" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linejoin="round"/>
<path d="M24 24v-3a8 8 0 0 1 16 0v3" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round"/>` },
  artassessment: { c1:'#3b1310', c2:'#8c1f1a', ink:'#f6dfd0',
    glyph:`<rect x="13" y="13" width="38" height="38" rx="2" fill="none" stroke="currentColor" stroke-width="2.8"/>
<rect x="21" y="21" width="22" height="22" fill="none" stroke="currentColor" stroke-width="2.2" opacity=".75"/>
<path d="M13 51l38-38" stroke="currentColor" stroke-width="1.6" opacity=".45"/>` },
  admin: { c1:'#0f1b2d', c2:'#26374f', ink:'#e9b949',
    glyph:`<path d="M14 22l6-8h24l6 8z" fill="currentColor" opacity=".9"/>
<path d="M16 22h32v26a3 3 0 0 1-3 3H19a3 3 0 0 1-3-3z" fill="none" stroke="currentColor" stroke-width="2.6"/>
<rect x="27" y="34" width="10" height="17" fill="currentColor" opacity=".8"/>` }
};

function svg(key, s, rx, size){
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 64 64" width="${size}" height="${size}">
<defs><linearGradient id="b" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="${s.c1}"/><stop offset="1" stop-color="${s.c2}"/></linearGradient></defs>
<rect x="0" y="0" width="64" height="64" rx="${rx}" fill="url(#b)"/>
<g style="color:${s.ink}">${s.glyph}</g></svg>`;
}

fs.mkdirSync(TMP, { recursive:true });
const iconsDir = path.join(ROOT,'assets','icons');
fs.mkdirSync(iconsDir, { recursive:true });

for (const key of Object.keys(SET)){
  const s = SET[key];
  const dir = path.join(iconsDir, key);
  fs.mkdirSync(dir, { recursive:true });
  // favicon.svg（圓角）
  fs.writeFileSync(path.join(dir,'favicon.svg'), svg(key, s, 14, 64), 'utf8');
  // apple-touch 180（直角，iOS 自己切圓角）
  const big = svg(key, s, 0, 180);
  const html = path.join(TMP, key + '.html');
  fs.writeFileSync(html, `<!doctype html><html><head><meta charset="utf-8"><style>*{margin:0;padding:0}body{width:180px;height:180px;overflow:hidden}</style></head><body>${big}</body></html>`, 'utf8');
  const out = path.join(TMP, key + '.png');
  try{
    execFileSync(CHROME, ['--headless=new','--disable-gpu','--hide-scrollbars','--no-first-run',
      '--force-device-scale-factor=1','--window-size=180,180','--virtual-time-budget=1500',
      '--screenshot=' + out, 'file:///' + html.replace(/\\/g,'/')], { stdio:'ignore', timeout:60000 });
    fs.copyFileSync(out, path.join(dir,'apple-touch-icon.png'));
    console.log('OK  ', key, fs.statSync(path.join(dir,'apple-touch-icon.png')).size + ' B');
  }catch(e){ console.log('FAIL', key, e.message); }
}
