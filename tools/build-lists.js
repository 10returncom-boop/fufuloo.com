/* 生成 encyclopedia/index.html 與 news/index.html 兩個欄目總覽頁 */
const fs = require('fs');
const path = require('path');
const ROOT = 'D:/_____325WWW______21站/fufuloo.com';
const BASE = 'https://fufuloo.com';
const mainJs = fs.readFileSync(path.join(ROOT, 'assets/js/main.js'), 'utf8');
const NAV = JSON.parse(mainJs.match(/var NAV_DATA = (\[.*?\]);\s*\n/)[1]);
const posts = JSON.parse(fs.readFileSync(path.join(ROOT, 'tools/posts.json'), 'utf8'));

const CAT_IMG = {
  diamond: 'images/hero/jewelry-32.webp',
  'ruby-sapphire': 'images/hero/jewelry-24.webp',
  emerald: 'images/hero/jewelry-08.webp',
  jade: 'images/hero/jewelry-10.webp',
  organic: 'images/hero/jewelry-01.webp',
  gems: 'images/hero/jewelry-04.webp',
  metal: 'images/gold_purity_karat_01.webp',
  tools: 'images/gem_testing_toolkit_01.webp'
};
const CAT_ALT = {
  diamond: '黃鑽戒指與滿鑽黃金腕錶，鑽石分類主視覺',
  'ruby-sapphire': '紅寶石戒指特寫，紅寶石與藍寶石同屬剛玉家族',
  emerald: '祖母綠刻面寶石戒指，綠色寶石分類主視覺',
  jade: '翡翠蛋面戒指與耳釘，玉石分類主視覺',
  organic: '金珠與白珠交替的珍珠手鏈，有機寶石分類主視覺',
  gems: '彩色寶石垂墜項鍊，彩色寶石分類主視覺',
  metal: '頸部配戴金色花形吊墜項鍊，貴金屬分類主視覺',
  tools: '折射儀等寶石鑑定工具排列於桌面，鑑定工具分類主視覺'
};

const mainCats = NAV.filter(c => CAT_IMG[c.id]);
const total = mainCats.reduce((a, c) => a + c.articles.length, 0);

const HTML_HEAD = (title, desc, canonical, ogImg, on, page, jsonld) => `<!DOCTYPE html>
<html lang="zh-Hant" data-theme="auto">
<head>
<meta charset="UTF-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>${title}</title>
<meta name="description" content="${desc}">
<link rel="canonical" href="${canonical}">
<meta property="og:type" content="website">
<meta property="og:site_name" content="fufuloo 富富鹿｜教你看懂富貴玉石">
<meta property="og:title" content="${title.split('｜')[0]}">
<meta property="og:description" content="${desc}">
<meta property="og:url" content="${canonical}">
<meta property="og:locale" content="zh_TW">
<meta property="og:image" content="${ogImg}">
<meta name="twitter:card" content="summary_large_image">
<link rel="icon" type="image/svg+xml" href="../assets/images/favicon.svg">
<link rel="apple-touch-icon" href="../assets/images/favicon-180.png">
<link rel="stylesheet" href="../assets/css/style.css">
<link rel="stylesheet" href="../assets/css/site-2026.css?v=20261220">
<link rel="preconnect" href="https://fonts.googleapis.com">
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Noto+Sans+TC:wght@400;500;700;900&family=Noto+Serif+TC:wght@600;700;900&display=swap" media="print" onload="this.media='all'">
<script type="application/ld+json">${JSON.stringify(jsonld)}</script>
</head>
<body data-base="../" data-on="${on}" data-page="${page}">
<a class="skip-link" href="#main">跳到主要內容</a>
<header class="site-header"></header>
<div class="nav-mask"></div>
<div class="layout">
  <aside class="sidebar" aria-label="側邊導覽"></aside>
  <main id="main" class="content">`;

const HTML_FOOT = `
  </main>
</div>
<footer class="site-footer"></footer>
<button class="fr-top" type="button" aria-label="回到頂端">↑</button>
<div class="fr-progress" aria-hidden="true"></div>
<script src="../assets/js/main.js" defer></script>
</body>
</html>
`;

/* ---------- 1. encyclopedia/index.html ---------- */
const crumb = `
    <nav class="breadcrumb" aria-label="麵包屑">
      <a href="../">首頁</a><span class="sep">›</span><span class="cur">寶石百科</span>
    </nav>`;

const sections = mainCats.map(c => {
  const first = c.articles.slice(0, 3).map(a => {
    const u = a.u.replace(/^encyclopedia\//, '');
    return `        <a class="fr-linkrow" href="${u}"><span>${a.t}</span><span class="fr-arr">→</span></a>`;
  }).join('\n');
  const rest = c.articles.slice(3).map(a => {
    const u = a.u.replace(/^encyclopedia\//, '');
    return `<a href="${u}">${a.t}</a>`;
  }).join(' · ');
  return `
    <section class="fr-catblock" id="${c.id}" aria-labelledby="h-${c.id}">
      <div class="fr-catblock-head">
        <div class="fr-catblock-txt">
          <span class="fr-catblock-en">${c.en || ''}</span>
          <h2 id="h-${c.id}">${c.zh}</h2>
          <p>${c.desc || ''}</p>
        </div>
        <div class="fr-catblock-cover"><img src="../${CAT_IMG[c.id]}" alt="${CAT_ALT[c.id]}" width="2848" height="1600" loading="lazy" decoding="async"></div>
      </div>
      <div class="fr-linklist">
${first}
      </div>
      ${rest ? `<details class="fr-morelist"><summary>${c.zh}全部 ${c.articles.length} 篇</summary><p>${rest}</p></details>` : ''}
      <p class="fr-catblock-count">共 ${c.articles.length} 篇 · <a href="../index.html#${c.id}">在首頁看這個分類</a></p>
    </section>`;
}).join('\n');

const encLd = {
  '@context': 'https://schema.org', '@type': 'CollectionPage',
  name: '寶石百科：玉石、珠寶、寶石知識庫',
  description: `fufuloo 富富鹿寶石百科，八個分類共 ${total} 篇結構化文章。`,
  inLanguage: 'zh-TW',
  isPartOf: { '@type': 'WebSite', name: 'fufuloo 富富鹿', url: BASE + '/' },
  mainEntity: {
    '@type': 'ItemList', numberOfItems: mainCats.length,
    itemListElement: mainCats.map((c, i) => ({ '@type': 'ListItem', position: i + 1, name: c.zh, url: `${BASE}/encyclopedia/#${c.id}` }))
  }
};

const encBody = `
${crumb}

    <header class="fr-pagehead">
      <h1>寶石百科：${total} 篇，從 4C 到產地一次讀懂</h1>
      <p>這裡是 fufuloo 富富鹿的知識主幹：鑽石、紅寶石與藍寶石、祖母綠、翡翠與和田玉、有機寶石、彩色寶石、貴金屬、鑑定工具，八個分類、${total} 篇。每一篇都照同一個順序寫：先講清楚它是什麼，再講怎麼判斷好壞，最後講你會在哪裡被話術繞進去。</p>
      <p>看不到想找的關鍵字，可以用右上角搜尋（⌘K / Ctrl+K）。想先建立判斷力，從「鑑定與防騙」那一欄開始最省時間。</p>
      <div class="fr-chips" style="margin-top:16px">
        <a href="../blog/">部落格：生活與選購</a>
        <a href="../news/">市場觀察</a>
        <a href="tools/buying-gemstones-checklist.html">買寶十步自保</a>
      </div>
    </header>
${sections}

    <section class="fr-close" aria-labelledby="enc-close">
      <h2 id="enc-close">還想更進一步？</h2>
      <p>百科講的是「怎麼判斷」，部落格講的是「怎麼用」。兩邊交叉看，買珠寶前會踏實很多。</p>
      <div class="fr-close-actions">
        <a class="fr-btn fr-btn-primary" href="../blog/">讀部落格</a>
        <a class="fr-btn" href="../news/">看市場觀察</a>
        <a class="fr-btn" href="../search.html">站內搜尋</a>
      </div>
    </section>
`;

fs.writeFileSync(path.join(ROOT, 'encyclopedia/index.html'),
  HTML_HEAD(`寶石百科：${total} 篇玉石珠寶知識庫｜fufuloo 富富鹿`,
    `fufuloo 富富鹿寶石百科，八分類共 ${total} 篇：鑽石 4C、紅藍寶、祖母綠、翡翠 ABC、有機寶石、彩寶、貴金屬與鑑定工具，白話附出處。`,
    BASE + '/encyclopedia/', BASE + '/images/hero/jewelry-32.webp', 'encyclopedia', 'encyclopedia/index.html', encLd)
  + encBody + HTML_FOOT, 'utf8');
console.log('encyclopedia/index.html · cats=' + mainCats.length + ' · articles=' + total);

/* ---------- 2. news/index.html ---------- */
const news = posts.filter(p => p.dir === 'news').sort((a, b) => (b.date || '').localeCompare(a.date || ''));
const newsCards = news.map(p => `      <a class="fr-post" href="${p.slug}.html">
        <div class="fr-post-img"><img src="../${String(p.img).replace(/^\.\.\//, '')}" alt="${p.alt || p.title}" width="800" height="500" loading="lazy" decoding="async"><span class="fr-post-tag">市場觀察</span></div>
        <div class="fr-post-body">
          <span class="fr-post-meta">${p.date} ｜ 閱讀約 ${p.read || 5} 分鐘</span>
          <h3>${p.title}</h3>
          <p>${p.desc}</p>
          <span class="fr-post-more">閱讀全文 →</span>
        </div>
      </a>`).join('\n');

const newsLd = {
  '@context': 'https://schema.org', '@type': 'CollectionPage',
  name: '市場觀察', description: '寶石與珠寶市場的價格、供給與消費趨勢觀察。',
  inLanguage: 'zh-TW',
  isPartOf: { '@type': 'WebSite', name: 'fufuloo 富富鹿', url: BASE + '/' },
  mainEntity: {
    '@type': 'ItemList', numberOfItems: news.length,
    itemListElement: news.map((p, i) => ({ '@type': 'ListItem', position: i + 1, url: `${BASE}/news/${p.slug}`, name: p.title }))
  }
};

const newsBody = `
    <nav class="breadcrumb" aria-label="麵包屑">
      <a href="../">首頁</a><span class="sep">›</span><span class="cur">市場觀察</span>
    </nav>

    <header class="fr-pagehead">
      <h1>市場觀察：價格、供給與消費趨勢</h1>
      <p>這一區處理「現在發生什麼事」：金價與工費怎麼連動、實驗室鑽石壓價壓到哪裡、翡翠與彩寶的供給端變化、鑑定制度與消費爭議。原則是只寫可查證的機制與數字區間，不預測行情、不喊進場。</p>
      <div class="fr-chips" style="margin-top:16px">
        <a href="../encyclopedia/#tools">鑑定與防騙</a>
        <a href="../blog/">部落格</a>
        <a href="../index.html#metal">貴金屬</a>
      </div>
    </header>

    <section aria-labelledby="news-h">
      <div class="fr-sec-head" style="padding:0"><h2 id="news-h">全部觀察</h2><span class="fr-en">Market Notes</span>
        <span class="fr-more" style="margin-left:auto;font-size:13px;color:var(--fr-text-3)">共 ${news.length} 篇 · 隨事件更新</span>
      </div>
      <div class="fr-posts">
${newsCards}
      </div>
    </section>
`;

fs.writeFileSync(path.join(ROOT, 'news/index.html'),
  HTML_HEAD('市場觀察：金價、鑽石供給與消費趨勢｜fufuloo 富富鹿',
    '金價與工費、實驗室鑽石價格、翡翠與彩寶供給、鑑定制度變化：只寫可查證的機制與數字區間，不預測行情。',
    BASE + '/news/', BASE + '/images/hero/jewelry-04.webp', 'news', 'news/index.html', newsLd)
  + newsBody + HTML_FOOT, 'utf8');
console.log('news/index.html · posts=' + news.length);
