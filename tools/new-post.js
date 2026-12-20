/* 每日新文章生成器
   用法：node tools/new-post.js tools/inbox/2026-12-21.json
   JSON 格式：
   { "date":"2026-12-21", "posts":[ { "dir":"blog", "slug":"blog-xxx", "title":"...", "desc":"...",
     "tags":["市場觀察","黃金"], "read":6, "keywords":"...", "img":"../images/x.webp", "imgAlt":"...",
     "imgW":720, "imgH":765, "lead":"...",
     "sections":[{"h2":"標題","html":"<p>…</p>"}],
     "refs":[{"t":"來源名稱","u":"https://…"}] } ] }
*/
const fs = require('fs');
const path = require('path');
const ROOT = 'D:/_____325WWW______21站/fufuloo.com';
const BASE = 'https://fufuloo.com';
const V = '?v=20261220';

const file = process.argv[2];
if (!file) { console.error('缺少 inbox JSON 路徑'); process.exit(1); }
const data = JSON.parse(fs.readFileSync(file, 'utf8'));
const date = data.date;
if (!/^\d{4}-\d{2}-\d{2}$/.test(date || '')) { console.error('date 格式須為 YYYY-MM-DD'); process.exit(1); }
if (!Array.isArray(data.posts) || !data.posts.length) { console.error('posts 為空'); process.exit(1); }

const esc = s => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
const escAttr = s => esc(s).replace(/"/g, '&quot;');

function render(p) {
  const dir = p.dir || 'blog';
  const base = '../';
  const url = `${BASE}/${dir}/${p.slug}`;
  const imgAbs = /^https?:/.test(p.img) ? p.img : BASE + '/' + String(p.img).replace(/^\.\.\//, '');
  const secHtml = (p.sections || []).map((s, i) =>
    `      <h2 id="sec-${i + 1}">${s.h2}</h2>\n${s.html.split('\n').map(l => '      ' + l).join('\n')}`
  ).join('\n\n');
  const refs = (p.refs || []).map(r => `          <li><a href="${r.u}" rel="noopener">${esc(r.t)}</a></li>`).join('\n');
  const ld = {
    '@context': 'https://schema.org', '@type': 'Article',
    headline: p.title, description: p.desc, image: imgAbs, inLanguage: 'zh-TW',
    mainEntityOfPage: { '@type': 'WebPage', '@id': `${dir}/${p.slug}.html` },
    author: { '@type': 'Person', name: 'fufuloo 富富鹿', url: '../index.html' },
    publisher: { '@type': 'Organization', name: 'fufuloo 富富鹿｜教你看懂富貴玉石', logo: { '@type': 'ImageObject', url: '../assets/images/favicon-180.png' } },
    keywords: p.keywords || (p.tags || []).join(', '),
    datePublished: date, dateModified: date
  };
  return `<!DOCTYPE html>
<html lang="zh-Hant" data-theme="auto">
<head>
<meta charset="UTF-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>${esc(p.title)}｜fufuloo 富富鹿</title>
<meta name="description" content="${escAttr(p.desc)}">
<link rel="canonical" href="${url}">
<meta property="og:type" content="article">
<meta property="og:site_name" content="fufuloo 富富鹿｜教你看懂富貴玉石">
<meta property="og:title" content="${escAttr(p.title)}">
<meta property="og:description" content="${escAttr(p.desc)}">
<meta property="og:url" content="${url}">
<meta property="og:locale" content="zh_TW">
<meta property="og:image" content="${imgAbs}">
<meta name="twitter:card" content="summary_large_image">
<link rel="icon" type="image/svg+xml" href="${base}assets/images/favicon.svg">
<link rel="apple-touch-icon" href="${base}assets/images/favicon-180.png">
<link rel="stylesheet" href="${base}assets/css/style.css">
<link rel="stylesheet" href="${base}assets/css/site-2026.css${V}">
<link rel="preconnect" href="https://fonts.googleapis.com">
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Noto+Sans+TC:wght@400;500;700;900&family=Noto+Serif+TC:wght@600;700;900&display=swap" media="print" onload="this.media='all'">
<script type="application/ld+json">${JSON.stringify(ld)}</script>
</head>
<body data-base="${base}" data-on="${dir}" data-page="${dir}/${p.slug}.html">
<a class="skip-link" href="#main">跳到主要內容</a>
<header class="site-header"></header>
<div class="nav-mask"></div>
<div class="layout">
  <aside class="sidebar" aria-label="側邊導覽"></aside>
  <main id="main" class="content">
    <nav class="breadcrumb" aria-label="麵包屑">
      <a href="../">首頁</a><span class="sep">›</span>
      <a href="../#${dir}">${dir === 'news' ? '市場觀察' : '部落格'}</a><span class="sep">›</span>
      <span class="cur">${esc(p.title)}</span>
    </nav>
    <article class="article clamp">
      <header>
        ${(p.tags || []).map(t => `<span class="tag">${esc(t)}</span>`).join('')}
        <h1 class="article-title">${esc(p.title)}</h1>
        <p class="article-meta">欄目：${dir === 'news' ? '市場觀察' : '部落格'} ｜ 更新：${date} ｜ 閱讀約 ${p.read || 6} 分鐘</p>
      </header>
      <p class="lead">${esc(p.lead)}</p>
      <figure>
        <img src="${p.img}" alt="${escAttr(p.imgAlt)}" width="${p.imgW}" height="${p.imgH}" loading="lazy" decoding="async">
        <figcaption>${esc(p.title)}</figcaption>
      </figure>

${secHtml}

      <h2 id="note">提醒</h2>
      <p>本文為科普整理，不構成鑑定結論或投資建議；具體寶石身分仍以獨立實驗室報告為準。購買時務必把材質、處理與售後條件寫進交易文件。</p>

      <section class="refs">
        <h2>參考來源</h2>
        <ol>
${refs || '          <li><a href="https://www.gia.edu/gem-encyclopedia" rel="noopener">GIA — Gem Encyclopedia</a></li>'}
        </ol>
      </section>
      <nav class="pager" aria-label="${dir === 'news' ? '市場觀察' : '部落格'}列表">
        <a href="./${dir === 'news' ? '' : ''}index.html">← 返回${dir === 'news' ? '市場觀察' : '部落格'}列表</a>
      </nav>
    </article>
  </main>
</div>
<footer class="site-footer"></footer>
<script src="${base}assets/js/main.js" defer></script>
</body>
</html>
`;
}

let made = 0;
for (const p of data.posts) {
  const dir = p.dir || 'blog';
  if (!p.slug || !p.title) { console.error('缺 slug 或 title，略過'); continue; }
  const target = path.join(ROOT, dir, p.slug + '.html');
  if (fs.existsSync(target) && !process.argv.includes('--force')) {
    console.log(`skip（已存在）: ${dir}/${p.slug}.html`); continue;
  }
  fs.writeFileSync(target, render(p), 'utf8');
  made++;
  console.log(`write: ${dir}/${p.slug}.html`);
}
console.log('生成 ' + made + ' 篇 · 接著請執行 tools/build.ps1 完成索引與 sitemap 同步');
