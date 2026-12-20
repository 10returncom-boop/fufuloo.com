const fs = require('fs');
const path = require('path');
const { execFileSync } = require('child_process');

const ROOT = 'D:\\_____325WWW______21站\\fufuloo.com';
const TMP = 'C:\\Users\\susi\\AppData\\Local\\Temp\\fufuog';
const CHROME = 'C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe';

const F = [
  { key:'home', dir:'', kicker:'WORLD GEM & JADE ENCYCLOPEDIA', line1:'看懂富貴玉石', line2:'先學會怎麼看',
    title:'fufuloo 富富鹿｜看懂寶石與玉石：選購、鑑定、保養的白話百科',
    sub:'132 篇知識庫 · 18 種寶石鑑定 · 每日更新',
    accent:'#c9a961', hero:'images/hero/jewelry-32.webp' },
  { key:'encyclopedia', dir:'encyclopedia', kicker:'GEM ENCYCLOPEDIA · 8 CATEGORIES', line1:'寶石百科', line2:'132 篇一次查完',
    title:'寶石百科：132 篇玉石珠寶知識庫｜fufuloo 富富鹿',
    sub:'鑽石 4C、紅藍寶、翡翠 A/B/C、有機寶石與鑑定工具',
    accent:'#d8b56a', hero:'images/hero/jewelry-10.webp' },
  { key:'blog', dir:'blog', kicker:'BLOG · DAILY JEWELRY NOTES', line1:'部落格', line2:'買之前先看這幾篇',
    title:'部落格：寶石選購、佩戴保養與迷思破解｜fufuloo 富富鹿',
    sub:'23 篇白話文章：選購預算、戒圍、保養與證書查驗',
    accent:'#c98d7a', hero:'images/hero/jewelry-01.webp' },
  { key:'news', dir:'news', kicker:'MARKET WATCH · 只寫可查證的數字', line1:'市場觀察', line2:'金價與供給怎麼走',
    title:'市場觀察：金價、鑽石供給與消費趨勢｜fufuloo 富富鹿',
    sub:'金價工費、鑽石供給、翡翠彩寶行情，不預測漲跌',
    accent:'#c58f4e', hero:'images/hero/jewelry-04.webp' },
  { key:'lab', dir:'lab', kicker:'GEM LAB PRO · 互動鑑定實驗室', line1:'鑑定實驗室 Pro', line2:'9 種儀器、60 大圖鑑',
    title:'寶石鑑定實驗室 Pro：18 種寶石、9 種儀器互動演練｜fufuloo 富富鹿',
    sub:'折射儀、比重液、二色鏡、濾鏡與光譜儀，60 張圖鑑免費',
    accent:'#63b6a4', hero:'images/gemologist_workbench_02.webp' },
  { key:'shop', dir:'shop', kicker:'ONLINE SELECT SHOP', line1:'線上選物', line2:'生活器物與珠寶',
    title:'線上選物：生活器物與珠寶配件｜fufuloo 富富鹿',
    sub:'商品分類、購物車、詢價單與訂單查詢',
    accent:'#9fb26a', hero:'images/hero/jewelry-24.webp' },
  { key:'artassessment', dir:'artassessment', kicker:'ART AUTHENTICATION LIBRARY', line1:'藝術品鑑定', line2:'依佳士得部門結構',
    title:'藝術品鑑定知識庫｜依佳士得部門結構的權威鑑定指南',
    sub:'博物館、拍賣行與國際組織公開資料，逐條標示來源',
    accent:'#b4472f', hero:'images/gem_certificate_reading_01.webp' },
  { key:'admin', dir:'admin', kicker:'STORE ADMIN · 331 站群', line1:'商店後台', line2:'訂單 · 金流 · 物流 · 對帳',
    title:'商店後台管理系統｜訂單・金流・物流・對帳',
    sub:'訂單查詢、金流開關、物流出貨與 CSV 對帳',
    accent:'#e9b949', hero:'images/hero/jewelry-08.webp' }
];

function esc(s){ return String(s).replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;').replace(/"/g,'&quot;'); }

function ogHtml(f){
  return `<!doctype html><html lang="zh-Hant"><head><meta charset="utf-8">
<link rel="preconnect" href="https://fonts.googleapis.com"><link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link href="https://fonts.googleapis.com/css2?family=Noto+Serif+TC:wght@700;900&family=Noto+Sans+TC:wght@400;500;700&display=swap" rel="stylesheet">
<style>
*{margin:0;padding:0;box-sizing:border-box}
html,body{width:1200px;height:630px;overflow:hidden}
body{font-family:"Noto Sans TC","Microsoft JhengHei",sans-serif;background:#0a0705;color:#fff}
.wrap{position:relative;width:1200px;height:630px;overflow:hidden;
  background:linear-gradient(100deg,#080604 0%,#100a06 26%,#1b1108 46%,#2a1b0e 66%,#3b2614 84%,#4a3018 100%)}
.photo{position:absolute;top:0;right:0;width:640px;height:630px;
  background-image:url("${path.basename(f.hero)}");background-size:cover;background-position:center;
  -webkit-mask-image:linear-gradient(to right,rgba(0,0,0,0) 0%,rgba(0,0,0,.35) 22%,rgba(0,0,0,1) 58%);
  mask-image:linear-gradient(to right,rgba(0,0,0,0) 0%,rgba(0,0,0,.35) 22%,rgba(0,0,0,1) 58%);
  filter:saturate(1.04) contrast(1.03)}
.veil{position:absolute;inset:0;background:radial-gradient(90% 120% at 8% 50%,rgba(8,6,4,.88) 0%,rgba(8,6,4,.55) 45%,rgba(8,6,4,0) 72%)}
.inner{position:absolute;left:76px;top:0;bottom:0;width:660px;display:flex;flex-direction:column;justify-content:center}
.kicker{font-size:19px;letter-spacing:3.4px;font-weight:700;color:${f.accent};opacity:.92;margin-bottom:22px}
.kicker b{display:inline-block;width:46px;height:2px;background:${f.accent};vertical-align:middle;margin-right:16px;opacity:.85}
h1{font-family:"Noto Serif TC","Microsoft JhengHei",serif;font-weight:900;font-size:${f.line1.length>9?78:88}px;line-height:1.12;letter-spacing:1px;
  text-shadow:0 3px 26px rgba(0,0,0,.62)}
h1 em{font-style:normal;display:block;color:${f.accent};font-size:.62em;letter-spacing:2px;margin-top:10px;text-shadow:0 2px 18px rgba(0,0,0,.6)}
.sub{margin-top:26px;font-size:21px;line-height:1.6;color:rgba(255,255,255,.8);max-width:600px;text-shadow:0 1px 10px rgba(0,0,0,.6)}
.brand{position:absolute;left:76px;bottom:46px;display:flex;align-items:center;gap:14px}
.mark{width:44px;height:44px;border-radius:11px;background:linear-gradient(135deg,#0e3b2e,#145d47);
  box-shadow:inset 0 0 0 1.5px rgba(255,255,255,.22);display:flex;align-items:center;justify-content:center}
.brand b{font-size:19px;font-weight:700;letter-spacing:.6px;color:#f4efe2}
.brand span{display:block;font-size:13.5px;letter-spacing:2px;color:${f.accent};opacity:.85;margin-top:2px}
.grad{position:absolute;inset:0;background:linear-gradient(to top,rgba(8,6,4,.62) 0%,rgba(8,6,4,.18) 18%,rgba(8,6,4,0) 34%)}
.url{position:absolute;right:44px;bottom:48px;font-size:16px;letter-spacing:1.4px;color:rgba(255,255,255,.78);font-weight:600;text-shadow:0 1px 10px rgba(0,0,0,.85)}
.rule{position:absolute;left:0;top:0;width:8px;height:630px;background:linear-gradient(180deg,${f.accent},rgba(0,0,0,0))}
</style></head><body><div class="wrap">
<div class="photo"></div><div class="veil"></div><div class="grad"></div><div class="rule"></div>
<div class="inner">
  <div class="kicker"><b></b>${esc(f.kicker)}</div>
  <h1>${esc(f.line1)}<em>${esc(f.line2)}</em></h1>
  <div class="sub">${esc(f.sub)}</div>
</div>
<div class="brand"><div class="mark">
<svg viewBox="0 0 64 64" width="26" height="26"><path d="M20 18h24l8 12-20 24L12 30z" fill="none" stroke="#f6e7bb" stroke-width="2.6"/><path d="M12 30h40" stroke="#f6e7bb" stroke-width="1.8"/><circle cx="32" cy="41" r="3" fill="#f6e7bb"/></svg>
</div><div><b>fufuloo 富富鹿</b><span>世界玉石珠寶網 · 鑑定百科</span></div></div>
<div class="url">fufuloo.com${f.dir ? '/' + f.dir + '/' : '/'}</div>
</div></body></html>`;
}

function shot(htmlFile, outPng, w, h){
  execFileSync(CHROME, ['--headless=new','--disable-gpu','--hide-scrollbars','--no-first-run',
    '--force-device-scale-factor=1', '--window-size=' + w + ',' + h,
    '--virtual-time-budget=8000','--run-all-compositor-stages-before-draw',
    '--screenshot=' + outPng, 'file:///' + htmlFile.replace(/\\/g,'/')], { stdio:'ignore', timeout: 90000 });
}

fs.mkdirSync(TMP, { recursive:true });
fs.mkdirSync(path.join(ROOT,'assets','og'), { recursive:true });

for (const f of F){
  const src = path.join(ROOT, f.hero.replace(/\//g,'\\'));
  const base = path.basename(f.hero);
  if (fs.existsSync(src)) fs.copyFileSync(src, path.join(TMP, base));
  else console.log('!! 缺圖', f.hero);
  const html = path.join(TMP, f.key + '.html');
  fs.writeFileSync(html, ogHtml(f), 'utf8');
  const out = path.join(TMP, f.key + '.png');
  try{
    shot(html, out, 1200, 630);
    const size = fs.statSync(out).size;
    fs.copyFileSync(out, path.join(ROOT,'assets','og', f.key + '.png'));
    console.log('OK  ', f.key, (size/1024).toFixed(0) + ' KB');
  }catch(e){ console.log('FAIL', f.key, e.message); }
}
