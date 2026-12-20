/* 由 NAV_DATA + tools/posts.json 產生首頁（可重複執行，slug 不變） */
const fs = require('fs');
const path = require('path');

const ROOT = 'D:/_____325WWW______21站/fufuloo.com';
const mainJs = fs.readFileSync(path.join(ROOT, 'assets/js/main.js'), 'utf8');
const m = mainJs.match(/var NAV_DATA = (\[.*?\]);\s*\n/);
if (!m) throw new Error('NAV_DATA not found');
const NAV = JSON.parse(m[1]);
const posts = JSON.parse(fs.readFileSync(path.join(ROOT, 'tools/posts.json'), 'utf8'));

const CAT_IMG = {
  diamond: ['images/hero/jewelry-32.webp', '黃鑽戒指與滿鑽黃金腕錶，深色背景下的珠寶實拍'],
  'ruby-sapphire': ['images/hero/jewelry-24.webp', '紅寶石戒指實拍，紅色主石與金屬戒台'],
  emerald: ['images/hero/jewelry-08.webp', '祖母綠色刻面寶石戒指與墜飾實拍'],
  jade: ['images/hero/jewelry-10.webp', '翡翠綠蛋面戒指與耳釘實拍'],
  organic: ['images/hero/jewelry-01.webp', '金珠與白珠交錯的珍珠手鏈，置於米白絲緞上'],
  gems: ['images/hero/jewelry-04.webp', '彩色寶石垂墜項鍊實拍'],
  metal: ['images/gold_purity_karat_01.webp', '金色花形吊墜項鍊配戴於頸部，呈現黃金成色與光澤'],
  tools: ['images/gem_testing_toolkit_01.webp', '珠寶鑑定折射儀等工具桌面實拍'],
};
const CAT_EN = {
  diamond: 'Diamond', 'ruby-sapphire': 'Ruby & Sapphire', emerald: 'Emerald & Beryl',
  jade: 'Jade', organic: 'Organic Gems', gems: 'Gemstones', metal: 'Precious Metals',
  tools: 'Tools & Anti-Fraud', news: 'News', blog: 'Blog',
};
const E = s => String(s == null ? '' : s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
const relImg = s => String(s || '').replace(/^\.\.\//, '');

const mainCats = NAV.filter(c => CAT_IMG[c.id]);
const totalArticles = NAV.reduce((a, c) => a + c.articles.length, 0);
const encArticles = mainCats.reduce((a, c) => a + c.articles.length, 0);

/* ---------- 八大分類卡 ---------- */
const catCards = mainCats.map((c, i) => {
  const [img, alt] = CAT_IMG[c.id];
  return `      <a class="fr-cat" href="#${c.id}">
        <div class="fr-cat-img"><img src="${img}" alt="${E(alt)}" width="800" height="500" loading="${i < 4 ? 'eager' : 'lazy'}"><span class="fr-cat-num">${String(i + 1).padStart(2, '0')} · ${E(CAT_EN[c.id] || c.en)}</span></div>
        <div class="fr-cat-body"><h3>${E(c.zh)}</h3><p>${E(c.desc || '')}</p><span class="fr-cat-cnt">${c.articles.length} 篇文章 →</span></div>
      </a>`;
}).join('\n');

/* ---------- 最新文章（blog + news 依日期） ---------- */
const latest = posts.slice().sort((a, b) => (b.date || '').localeCompare(a.date || '')).slice(0, 6);
const latestCards = latest.map(p => `      <a class="fr-post" href="${E(p.dir)}/${E(p.slug)}.html">
        <div class="fr-post-img"><img src="${E(relImg(p.img))}" alt="${E(p.alt)}" width="800" height="500" loading="lazy"><span class="fr-post-tag">${p.dir === 'news' ? '市場觀察' : E(p.tag || '部落格')}</span></div>
        <div class="fr-post-body">
          <span class="fr-post-meta">${E(p.date)} ｜ ${p.read ? '閱讀約 ' + E(p.read) + ' 分鐘' : '深度閱讀'}</span>
          <h3>${E(p.title)}</h3>
          <p>${E(p.desc)}</p>
          <span class="fr-post-more">閱讀全文 →</span>
        </div>
      </a>`).join('\n');

/* ---------- 精選入門 3 條 ---------- */
const picks = [
  ['encyclopedia/tools/buying-gemstones-checklist.html', '第一次買寶石', '十個自保步驟，從問問題到留單據'],
  ['encyclopedia/jade/jadeite-abc-grades.html', '翡翠 A／B／C 貨', '看懂處理與充填，避免買到「美容過」的玉'],
  ['encyclopedia/diamond/diamond-4c-overview.html', '鑽石 4C', '克拉、顏色、淨度、切工，哪一項先妥協'],
];
const pickRows = picks.map(([u, tag, desc]) => {
  const c = NAV.find(x => x.articles.some(a => a.u === u));
  const a = c && c.articles.find(x => x.u === u);
  return `      <a class="fr-tl-item" href="${E(u)}">
        <span class="fr-tl-date"><b>${E(tag)}</b>入門</span>
        <span class="fr-tl-main"><h3>${E(a ? a.t : tag)}</h3><p>${E(desc)}</p></span>
      </a>`;
}).join('\n');

/* ---------- 完整文章索引（8 欄，保留 #id 錨點） ---------- */
const indexHtml = mainCats.map(c => `    <section class="clamp-wide" id="${c.id}" style="margin-top:34px">
      <div class="fr-sec-head" style="padding:0"><h2>${E(c.zh)}</h2><span class="fr-en">${E(CAT_EN[c.id] || c.en)}</span><a class="fr-more" href="#${c.id}">${c.articles.length} 篇</a></div>
      <p class="fr-sec-desc">${E(c.desc || '')}</p>
      <div class="fr-matrix" style="grid-template-columns:repeat(3,1fr);padding:20px 22px">
${c.articles.map(a => `        <a href="${E(a.u)}">${E(a.t)}</a>`).join('\n')}
      </div>
    </section>`).join('\n\n');

/* ---------- FAQ ---------- */
const FAQ = [
  ['這個網站的文章可以當作鑑定報告嗎？', '不行。站上內容是科普整理與選購判斷的輔助，真正的寶石身分、處理狀態與產地判定，仍需由獨立鑑定實驗室以儀器檢測後出具報告。文章會標明更新日期與參考來源，方便你對照原廠資料。'],
  ['證書要怎麼確認是真的？', '三步：一、看開立機構是否為可查詢的獨立實驗室；二、到該機構官方網站輸入證書編號查驗；三、核對證書上的重量、尺寸、照片與實物是否一致。只給「保固卡」而沒有可查編號的，不能當作鑑定依據。'],
  ['買寶石最該先問哪幾件事？', '依序問：這是什麼材質、有沒有經過處理（加熱、充填、染色、注油）、有沒有證書與可查編號、售後能不能改圍或維修、退換貨規則。把答案寫進交易單據，比記在腦裡可靠。'],
  ['翡翠的 A 貨、B 貨、C 貨是什麼？', 'A 貨指天然翡翠僅經琢磨、未經化學處理；B 貨是漂白後以樹脂充填；C 貨是染色處理。B、C 貨並非「假玉」，但價值與耐久性不同，購買時必須被告知並反映在價格上。'],
  ['在家可以自己鑑定寶石嗎？', '可以初篩，不能定論。十倍放大鏡、電子秤測比重、紫外燈看螢光，能幫你發現可疑之處；但合成、優化處理與產地判定需要折射儀、顯微鏡、光譜等設備，仍要送實驗室。'],
  ['你們的圖片怎麼確認和文章相符？', '每張配圖都對應到文章主題，alt 文字描述畫面實際內容（例如「銀飾清潔前後對照」），不用不相關的圖充數。若圖片為示意而非該件實物，會在圖說中註明。'],
];
const faqHtml = FAQ.map(([q, a]) => `      <details><summary>${E(q)}</summary><div class="fr-a">${E(a)}</div></details>`).join('\n');
const faqLd = {
  '@context': 'https://schema.org', '@type': 'FAQPage',
  mainEntity: FAQ.map(([q, a]) => ({ '@type': 'Question', name: q, acceptedAnswer: { '@type': 'Answer', text: a } })),
};

/* ---------- 內鏈矩陣 ---------- */
const matrix = [
  ['熱門主題', [
    ['encyclopedia/diamond/diamond-4c-overview.html', '鑽石 4C 總論'],
    ['encyclopedia/ruby-sapphire/pigeon-blood-ruby.html', '鴿血紅是什麼'],
    ['encyclopedia/emerald/emerald-oiling-treatment.html', '祖母綠注油'],
    ['encyclopedia/jade/jadeite-abc-grades.html', '翡翠 A／B／C 貨'],
    ['encyclopedia/organic/pearl-grading-five-dimensions.html', '珍珠分級五維'],
    ['encyclopedia/gems/tourmaline-guide.html', '碧璽顏色'],
    ['encyclopedia/metal/karat-gold-purity-marks.html', 'K 金純度標記'],
    ['encyclopedia/tools/uv-lamp-fluorescence-testing.html', '紫外燈看螢光'],
  ]],
  ['新手必讀', [
    ['encyclopedia/tools/buying-gemstones-checklist.html', '買寶石十步自保'],
    ['encyclopedia/tools/jewelry-scams.html', '常見珠寶騙局'],
    ['encyclopedia/tools/gem-labs-certificates.html', '鑑定實驗室與證書'],
    ['blog/blog-choosing-first-gemstone.html', '第一顆寶石怎麼挑'],
    ['blog/blog-budget-priorities.html', '預算怎麼分配'],
    ['blog/blog-certificate-equals-safe.html', '有證書就安全嗎'],
    ['blog/blog-bigger-better-myth.html', '越大越值錢？'],
    ['blog/blog-inclusion-means-fake.html', '有內含物就是假的？'],
  ]],
  ['工具與實驗室', [
    ['lab/index.html', '互動鑑定實驗室'],
    ['encyclopedia/tools/gemology-toolkit.html', '入門工具箱'],
    ['encyclopedia/tools/10x-loupe-guide.html', '十倍放大鏡'],
    ['encyclopedia/tools/refractometer-guide.html', '折射儀'],
    ['encyclopedia/tools/specific-gravity-testing.html', '比重測試'],
    ['encyclopedia/tools/gem-identification-process.html', '鑑定流程'],
    ['artassessment/index.html', '藝術品鑑定知識庫'],
    ['search.html', '全站全文檢索'],
  ]],
  ['保養與日常', [
    ['encyclopedia/metal/silver-tarnish-cleaning.html', '銀飾變黑怎麼辦'],
    ['encyclopedia/organic/pearl-necklace-care-styling.html', '珍珠項鍊保養'],
    ['encyclopedia/jade/jade-bracelet-pendant-care.html', '翡翠手串保養'],
    ['encyclopedia/diamond/diamond-jewelry-wear-care.html', '鑽石首飾保養'],
    ['blog/blog-jewelry-cleaning-home.html', '在家清潔首飾'],
    ['blog/blog-jewelry-storage.html', '收納與保存'],
    ['blog/blog-winter-jewelry-static.html', '冬季首飾照顧'],
    ['blog/blog-daily-jewelry-routine.html', '每天該不該摘'],
  ]],
];
const matrixHtml = matrix.map(([title, links]) => `      <div><h3>${E(title)}</h3><ul>
${links.map(([u, t]) => `        <li><a href="${E(u)}">${E(t)}</a></li>`).join('\n')}
      </ul></div>`).join('\n');

const siteLd = {
  '@context': 'https://schema.org',
  '@graph': [
    {
      '@type': 'WebSite', name: 'fufuloo 富富鹿 | 教你看懂富貴', url: 'https://fufuloo.com/',
      inLanguage: 'zh-TW',
      description: '寶石、玉石、貴金屬的白話鑑定百科：選購、保養、證書查驗與防騙，附互動鑑定實驗室。',
      potentialAction: { '@type': 'SearchAction', target: 'https://fufuloo.com/search?q={search_term_string}', 'query-input': 'required name=search_term_string' },
    },
    {
      '@type': 'Organization', name: 'fufuloo 富富鹿', url: 'https://fufuloo.com/',
      logo: { '@type': 'ImageObject', url: 'https://fufuloo.com/assets/images/favicon-180.png' },
      contactPoint: { '@type': 'ContactPoint', contactType: 'customer service', telephone: '+886-968-222201', availableLanguage: ['zh-TW'] },
    },
    {
      '@type': 'WebPage', name: 'fufuloo 富富鹿 | 教你看懂富貴', url: 'https://fufuloo.com/',
      inLanguage: 'zh-TW', isPartOf: { '@type': 'WebSite', url: 'https://fufuloo.com/' },
      about: { '@type': 'Thing', name: '寶石與玉石鑑定' },
    },
    {
      '@type': 'ItemList', name: '八大欄目', numberOfItems: mainCats.length,
      itemListElement: mainCats.map((c, i) => ({ '@type': 'ListItem', position: i + 1, name: c.zh, url: 'https://fufuloo.com/#' + c.id })),
    },
  ],
};

const html = `<!DOCTYPE html>
<html lang="zh-Hant" data-theme="auto">
<head>
<meta charset="UTF-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>fufuloo 富富鹿｜看懂寶石與玉石：選購、鑑定、保養的白話百科</title>
<meta name="description" content="把 GIA、IGS、Gem-A 的寶石知識翻成台灣人看得懂的白話：鑽石 4C、翡翠 A／B／C 貨、珍珠分級、黃金成色、證書查驗與防騙，${totalArticles} 篇結構化文章＋互動鑑定實驗室。">
<link rel="canonical" href="https://fufuloo.com/">
<meta property="og:type" content="website">
<meta property="og:site_name" content="fufuloo 富富鹿｜世界玉石珠寶網">
<meta property="og:title" content="看懂富貴玉石，先學會怎麼看｜fufuloo 富富鹿">
<meta property="og:description" content="132 篇知識庫 · 18 種寶石鑑定 · 每日更新，白話不繞口的玉石珠寶百科。">
<meta property="og:url" content="https://fufuloo.com/">
<meta property="og:locale" content="zh_TW">
<meta property="og:image" content="https://fufuloo.com/assets/og/home.png?v=20261220">
<meta property="og:image:secure_url" content="https://fufuloo.com/assets/og/home.png?v=20261220">
<meta property="og:image:type" content="image/png">
<meta property="og:image:width" content="1200">
<meta property="og:image:height" content="630">
<meta property="og:image:alt" content="fufuloo 富富鹿：滿鑽黃金腕錶與黃鑽戒指，深咖啡漸層標題">
<meta name="twitter:card" content="summary_large_image">
<meta name="twitter:title" content="看懂富貴玉石，先學會怎麼看｜fufuloo 富富鹿">
<meta name="twitter:description" content="132 篇知識庫 · 18 種寶石鑑定 · 每日更新，白話不繞口的玉石珠寶百科。">
<meta name="twitter:image" content="https://fufuloo.com/assets/og/home.png?v=20261220">
<meta name="theme-color" content="#0e3b2e">
<link rel="icon" type="image/svg+xml" href="assets/images/favicon.svg">
<link rel="apple-touch-icon" href="assets/images/favicon-180.png">
<link rel="preload" as="image" href="images/hero/jewelry-32.webp" fetchpriority="high">
<link rel="stylesheet" href="assets/css/style.css">
<link rel="stylesheet" href="assets/css/site-2026.css">
<script type="application/ld+json">${JSON.stringify(siteLd)}</script>
<script type="application/ld+json">${JSON.stringify(faqLd)}</script>
<link rel="preconnect" href="https://fonts.googleapis.com">
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Noto+Sans+TC:wght@400;500;700;900&family=Noto+Serif+TC:wght@600;700;900&display=swap" media="print" onload="this.media='all'">
</head>
<body data-base="./" data-on="" data-page="index.html">
<a class="skip-link" href="#main">跳到主要內容</a>
<header class="site-header"></header>
<div class="nav-mask"></div>
<div class="layout">
  <aside class="sidebar" aria-label="側邊導覽"></aside>
  <main id="main" class="content">

<section class="fr-hero">
  <div class="fr-hero-bg"><img src="images/hero/jewelry-32.webp" alt="黃鑽戒指與滿鑽黃金腕錶，深色背景下的珠寶實拍" width="2848" height="1600" fetchpriority="high"></div>
  <div class="fr-hero-inner">
    <h1>買珠寶之前，<span class="fr-gold">先把眼睛訓練好</span></h1>
    <p class="fr-hero-sub">同樣一顆紅寶石，價差可以到十倍。差別不在運氣，而在你看不看得出顏色、處理與證書之間的關係。fufuloo 富富鹿把 GIA、IGS、Gem-A 的世界級知識，整理成台灣讀者看得懂的白話步驟。</p>
  </div>
</section>

<section class="fr-finder" id="finder">
  <div class="fr-finder-box">
    <div>
      <h2>不知道從哪裡開始？</h2>
      <p>直接從你現在遇到的問題進去，不用先讀完一整本寶石學。</p>
    </div>
    <div class="fr-chips">
      <a href="encyclopedia/diamond/diamond-4c-overview.html">鑽石 4C 怎麼看</a>
      <a href="encyclopedia/jade/jadeite-abc-grades.html">翡翠是不是 A 貨</a>
      <a href="encyclopedia/tools/gem-labs-certificates.html">證書怎麼查</a>
      <a href="encyclopedia/metal/silver-tarnish-cleaning.html">銀飾變黑</a>
      <a href="encyclopedia/organic/pearl-grading-five-dimensions.html">珍珠怎麼分級</a>
      <a href="encyclopedia/metal/karat-gold-purity-marks.html">18K 是幾成金</a>
      <a href="encyclopedia/ruby-sapphire/heat-treated-vs-unheated-corundum.html">有燒／無燒差在哪</a>
      <a href="encyclopedia/tools/jewelry-scams.html">直播買珠寶</a>
    </div>
  </div>
</section>

<section class="fr-sec" aria-labelledby="cats-h">
  <div class="fr-sec-head"><h2 id="cats-h">八大欄目</h2><span class="fr-en">Eight Categories</span><a class="fr-more" href="#all-index">完整文章索引 →</a></div>
  <p class="fr-sec-desc">從礦物家族、處理方式到市場與防騙，每欄都有固定結構：先講原理，再講怎麼判斷，最後給可執行的檢查步驟。</p>
  <div class="fr-cats">
${catCards}
  </div>
</section>

<section class="fr-sec" id="blog" aria-labelledby="latest-h">
  <div class="fr-sec-head"><h2 id="latest-h">最新文章</h2><span class="fr-en">Latest</span><a class="fr-more" href="blog/index.html">全部 ${posts.length} 篇 →</a></div>
  <div class="fr-posts">
${latestCards}
  </div>
</section>

<section class="fr-sec" aria-labelledby="pick-h">
  <div class="fr-sec-head"><h2 id="pick-h">新手從這三篇開始</h2><span class="fr-en">Start Here</span></div>
  <div class="fr-timeline">
${pickRows}
  </div>
</section>

<section class="fr-lab">
  <div class="fr-lab-inner">
    <span class="fr-lab-seal">鑑</span>
    <div class="fr-lab-txt">
      <h2>世界玉石珠寶網 · 鑑定實驗室 Pro</h2>
      <p>18 種寶石鑑定推演、估價引擎、產地地圖、歷史時間軸、寶石對比、吸收光譜與 60 張知識圖鑑。把文章裡的觀念，用互動方式走一遍。</p>
    </div>
    <a class="fr-btn fr-btn-primary" href="lab/index.html">進入實驗室 →</a>
  </div>
</section>

<section class="fr-sec" aria-labelledby="trust-h">
  <div class="fr-sec-head"><h2 id="trust-h">我們怎麼寫、怎麼查</h2><span class="fr-en">Editorial Standards</span></div>
  <div class="fr-trust">
    <div><span class="fr-trust-ico"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><path d="M4 5.5A2.5 2.5 0 0 1 6.5 3H20v15H6.5A2.5 2.5 0 0 0 4 20.5z" stroke-linejoin="round"/><path d="M4 20.5A2.5 2.5 0 0 1 6.5 18H20v3H6.5" stroke-linejoin="round"/></svg></span>
      <b>資料有出處</b><p>礦物性質、分級標準與處理方式，以 GIA、IGS、Gem-A 等公開資料與產業通用規範為基礎，文末列出可延伸查證的來源。</p></div>
    <div><span class="fr-trust-ico"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><circle cx="12" cy="12" r="9"/><path d="M12 7v5l3.5 2" stroke-linecap="round"/></svg></span>
      <b>標示更新時間</b><p>每篇都有更新日期與閱讀時間；價格、法規與市場現象變動快，會在文中說明「以交易當日資訊為準」。</p></div>
    <div><span class="fr-trust-ico"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><rect x="3" y="4" width="18" height="14" rx="1.5"/><circle cx="9" cy="9.5" r="1.6"/><path d="M4.5 16.5l4.5-4.5 3 3 3.5-3.5L19 16.5" stroke-linecap="round" stroke-linejoin="round"/></svg></span>
      <b>圖文互相對應</b><p>配圖依文章主題配置，alt 文字描述畫面實際內容；示意圖與實物照分別標註，不用不相關的圖充數。</p></div>
    <div><span class="fr-trust-ico"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><path d="M12 3l8 3v6c0 5-3.4 8-8 9-4.6-1-8-4-8-9V6z" stroke-linejoin="round"/><path d="M9 12l2 2 4-4" stroke-linecap="round" stroke-linejoin="round"/></svg></span>
      <b>說清楚不能做什麼</b><p>本站不做線上鑑定、不報價、不代購。需要確定的寶石身分，請送獨立實驗室；本文僅供學習與選購判斷參考。</p></div>
  </div>
</section>

<section class="fr-sec" aria-labelledby="faq-h">
  <div class="fr-sec-head"><h2 id="faq-h">常見問題</h2><span class="fr-en">FAQ</span></div>
  <div class="fr-faq">
${faqHtml}
  </div>
</section>

<section class="fr-sec" id="all-index" aria-labelledby="idx-h">
  <div class="fr-sec-head"><h2 id="idx-h">完整文章索引</h2><span class="fr-en">All Articles</span><span class="fr-more" style="font-size:13px;color:var(--fr-text-3)">百科 ${encArticles} 篇</span></div>
${indexHtml}
</section>

<section class="fr-sec" id="news" aria-labelledby="mx-h">
  <div class="fr-sec-head"><h2 id="mx-h">站內快速入口</h2><span class="fr-en">Quick Links</span></div>
  <div class="fr-matrix">
${matrixHtml}
  </div>
</section>

<section class="fr-close">
  <div class="fr-close-inner">
    <h2>先看懂，再決定要不要買</h2>
    <p>把一篇文讀完，你至少會知道該問店家哪三個問題。這比任何折扣都實用。</p>
    <a class="fr-btn fr-btn-primary" href="blog/index.html">讀最新文章 →</a>
    <a class="fr-btn" href="search.html" style="margin-left:10px;background:transparent;border:1px solid var(--fr-border-2);color:var(--fr-text-2)">全站搜尋</a>
  </div>
</section>

  </main>
</div>
<footer class="site-footer"></footer>
<script src="assets/js/main.js" defer></script>
</body>
</html>
`;

fs.writeFileSync(path.join(ROOT, 'index.html'), html, 'utf8');
console.log('index.html rebuilt · articles=' + totalArticles + ' · cats=' + mainCats.length + ' · latest=' + latest.length + ' · bytes=' + Buffer.byteLength(html));
