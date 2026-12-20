const fs = require('fs');
const path = require('path');
const ROOT = 'D:\\_____325WWW______21站\\fufuloo.com';

const PAGES = [
  { file:'index.html', dir:'', key:'home',
    title:'fufuloo 富富鹿｜看懂寶石與玉石：選購、鑑定、保養的白話百科',
    desc:'把 GIA、IGS、Gem-A 的寶石知識翻成台灣人看得懂的白話：鑽石 4C、翡翠 A／B／C 貨、珍珠分級、黃金成色、證書查驗與防騙，161 篇結構化文章＋互動鑑定實驗室。',
    ogTitle:'看懂富貴玉石，先學會怎麼看｜fufuloo 富富鹿',
    ogDesc:'132 篇知識庫 · 18 種寶石鑑定 · 每日更新，白話不繞口的玉石珠寶百科。',
    ogAlt:'fufuloo 富富鹿：滿鑽黃金腕錶與黃鑽戒指，深咖啡漸層標題',
    accent:'#0e3b2e', icon:'assets/images/favicon.svg', apple:'assets/images/favicon-180.png' },

  { file:'encyclopedia\\index.html', dir:'encyclopedia', key:'encyclopedia',
    title:'寶石百科：132 篇玉石珠寶知識庫｜fufuloo 富富鹿',
    desc:'fufuloo 富富鹿寶石百科，八分類共 132 篇：鑽石 4C、紅藍寶、祖母綠、翡翠 ABC、有機寶石、彩寶、貴金屬與鑑定工具，白話附出處。',
    ogTitle:'寶石百科：132 篇一次查完｜fufuloo 富富鹿',
    ogDesc:'鑽石 4C、紅藍寶、翡翠 A/B/C、有機寶石與鑑定工具，八分類 132 篇。',
    ogAlt:'寶石百科封面：翡翠蛋面戒指與耳釘',
    accent:'#2f6a4c', icon:'../assets/icons/encyclopedia/favicon.svg', apple:'../assets/icons/encyclopedia/apple-touch-icon.png' },

  { file:'blog\\index.html', dir:'blog', key:'blog',
    title:'部落格：寶石選購、佩戴保養與迷思破解｜fufuloo 富富鹿',
    desc:'fufuloo 富富鹿部落格：23 篇寶石與玉石文章，涵蓋選購預算、佩戴保養、迷思破解、生活文化與市場觀察，每日更新，白話不繞口。',
    ogTitle:'部落格：買之前先看這幾篇｜fufuloo 富富鹿',
    ogDesc:'23 篇白話文章：選購預算、戒圍、保養與證書查驗。',
    ogAlt:'部落格封面：金白珠珍珠手鏈',
    accent:'#7d4a3c', icon:'../assets/icons/blog/favicon.svg', apple:'../assets/icons/blog/apple-touch-icon.png' },

  { file:'news\\index.html', dir:'news', key:'news',
    title:'市場觀察：金價、鑽石供給與消費趨勢｜fufuloo 富富鹿',
    desc:'金價與工費、實驗室鑽石價格、翡翠與彩寶供給、鑑定制度變化：只寫可查證的機制與數字區間，不預測行情。',
    ogTitle:'市場觀察：金價與供給怎麼走｜fufuloo 富富鹿',
    ogDesc:'金價工費、鑽石供給、翡翠彩寶行情，不預測漲跌。',
    ogAlt:'市場觀察封面：彩色寶石排列',
    accent:'#6b4a24', icon:'../assets/icons/news/favicon.svg', apple:'../assets/icons/news/apple-touch-icon.png' },

  { file:'lab\\index.html', dir:'lab', key:'lab',
    title:'寶石鑑定實驗室 Pro：18 種寶石、9 種儀器互動演練｜fufuloo 富富鹿',
    desc:'互動鑑定實驗室：18 種寶石資料、9 種儀器讀數（折射儀、比重液、二色鏡、切爾西濾鏡、光譜儀）、估價引擎、產地地圖與 60 張圖鑑測驗，全部免費。',
    ogTitle:'鑑定實驗室 Pro：9 種儀器、60 大圖鑑｜fufuloo 富富鹿',
    ogDesc:'折射儀、比重液、二色鏡、濾鏡與光譜儀，60 張圖鑑免費。',
    ogAlt:'鑑定實驗室封面：折射儀與儀器箱',
    accent:'#2f6a6a', icon:'../assets/icons/lab/favicon.svg', apple:'../assets/icons/lab/apple-touch-icon.png' },

  { file:'shop\\index.html', dir:'shop', key:'shop',
    title:'線上選物：生活器物與珠寶配件｜fufuloo 富富鹿',
    desc:'Fufuloo 生活器物線上選物：商品分類、購物車、詢價單與訂單查詢，一次在同一頁完成。',
    ogTitle:'線上選物：生活器物與珠寶配件',
    ogDesc:'商品分類、購物車、詢價單與訂單查詢。',
    ogAlt:'選物封面：珠寶飾品',
    accent:'#5a6b2f', icon:'../assets/icons/shop/favicon.svg', apple:'../assets/icons/shop/apple-touch-icon.png' },

  { file:'artassessment\\index.html', dir:'artassessment', key:'artassessment',
    title:'藝術品鑑定知識庫｜依佳士得部門結構的權威鑑定指南',
    desc:'整合博物館、拍賣行、寶石實驗室與國際組織公開資料的藝術品鑑定知識庫，依佳士得拍賣分類編排，逐條標示來源。',
    ogTitle:'藝術品鑑定：依佳士得部門結構的知識庫',
    ogDesc:'博物館、拍賣行與國際組織公開資料，逐條標示來源。',
    ogAlt:'藝術品鑑定封面：證書與檔案',
    accent:'#8c1f1a', icon:'../assets/icons/artassessment/favicon.svg', apple:'../assets/icons/artassessment/apple-touch-icon.png' },

  { file:'admin\\index.html', dir:'admin', key:'admin',
    title:'商店後台管理系統｜訂單・金流・物流・對帳',
    desc:'331 站群商店後台：訂單查詢、金流開關、物流出貨、逾期清理與 CSV 對帳匯出。',
    ogTitle:'商店後台：訂單・金流・物流・對帳',
    ogDesc:'訂單查詢、金流開關、物流出貨與 CSV 對帳。',
    ogAlt:'商店後台封面',
    accent:'#0f1b2d', icon:'../assets/icons/admin/favicon.svg', apple:'../assets/icons/admin/apple-touch-icon.png' }
];

function esc(s){ return String(s).replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;').replace(/"/g,'&quot;'); }

function block(p){
  const url = 'https://fufuloo.com/' + (p.dir ? p.dir + '/' : '');
  const img = 'https://fufuloo.com/assets/og/' + p.key + '.png?v=20261220';
  return [
    `<title>${esc(p.title)}</title>`,
    `<meta name="description" content="${esc(p.desc)}">`,
    `<link rel="canonical" href="${url}">`,
    `<meta property="og:type" content="website">`,
    `<meta property="og:site_name" content="fufuloo 富富鹿｜世界玉石珠寶網">`,
    `<meta property="og:title" content="${esc(p.ogTitle)}">`,
    `<meta property="og:description" content="${esc(p.ogDesc)}">`,
    `<meta property="og:url" content="${url}">`,
    `<meta property="og:locale" content="zh_TW">`,
    `<meta property="og:image" content="${img}">`,
    `<meta property="og:image:secure_url" content="${img}">`,
    `<meta property="og:image:type" content="image/png">`,
    `<meta property="og:image:width" content="1200">`,
    `<meta property="og:image:height" content="630">`,
    `<meta property="og:image:alt" content="${esc(p.ogAlt)}">`,
    `<meta name="twitter:card" content="summary_large_image">`,
    `<meta name="twitter:title" content="${esc(p.ogTitle)}">`,
    `<meta name="twitter:description" content="${esc(p.ogDesc)}">`,
    `<meta name="twitter:image" content="${img}">`,
    `<meta name="theme-color" content="${p.accent}">`,
    `<link rel="icon" type="image/svg+xml" href="${p.icon}?v=20261220">`,
    `<link rel="apple-touch-icon" href="${p.apple}?v=20261220">`
  ].join('\n');
}

for (const p of PAGES){
  const abs = path.join(ROOT, p.file);
  let html = fs.readFileSync(abs, 'utf8');
  const iHead = html.indexOf('</head>');
  if (iHead < 0){ console.log('!! 找不到 head', p.file); continue; }
  let head = html.slice(0, iHead);
  const rest = html.slice(iHead);

  head = head.replace(/<title>[\s\S]*?<\/title>\s*/gi, '');
  head = head.replace(/<meta\s+name="description"[^>]*>\s*/gi, '');
  head = head.replace(/<link\s+rel="canonical"[^>]*>\s*/gi, '');
  head = head.replace(/<meta\s+property="og:[^"]*"[^>]*>\s*/gi, '');
  head = head.replace(/<meta\s+name="twitter:[^"]*"[^>]*>\s*/gi, '');
  head = head.replace(/<link\s+rel="(?:shortcut icon|icon|apple-touch-icon|alternate icon|mask-icon)"[^>]*>\s*/gi, '');
  head = head.replace(/<meta\s+name="theme-color"[^>]*>\s*/gi, '');

  // 插在 charset 之後（若無則 viewport 之後、再無則 head 開頭）
  const anchor = /<meta\s+charset="[^"]*"\s*\/?>/.exec(head) || /<meta\s+name="viewport"[^>]*>/.exec(head);
  if (anchor){
    const at = anchor.index + anchor[0].length;
    head = head.slice(0, at) + '\n' + block(p) + head.slice(at);
  } else {
    head = head.replace(/<head[^>]*>/i, m => m + '\n' + block(p));
  }
  fs.writeFileSync(abs, head + rest, 'utf8');
  console.log('patched', p.file);
}
