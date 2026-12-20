/* SEO 基建：sitemap 追加、rss.xml 生成、search-index 補充 */
const fs = require('fs');
const path = require('path');
const ROOT = 'D:/_____325WWW______21站/fufuloo.com';
const BASE = 'https://fufuloo.com';
const today = '2026-12-20';

const posts = JSON.parse(fs.readFileSync(path.join(ROOT, 'tools/posts.json'), 'utf8'));

/* ---------- 1. sitemap ---------- */
const smPath = path.join(ROOT, 'sitemap.xml');
let sm = fs.readFileSync(smPath, 'utf8');
const have = new Set([...sm.matchAll(/<loc>([^<]+)<\/loc>/g)].map(m => m[1]));
const adds = [];
const want = [
  ['/blog', today], ['/news', today], ['/encyclopedia', today],
  ...posts.map(p => ['/' + p.dir + '/' + p.slug, p.date || today])
];
for (const [u, d] of want) {
  const full = BASE + u;
  if (!have.has(full)) { adds.push({ u: full, d }); have.add(full); }
}
if (adds.length) {
  const block = adds.map(a => `  <url>\n    <loc>${a.u}</loc>\n    <lastmod>${a.d}</lastmod>\n  </url>`).join('\n');
  sm = sm.replace('</urlset>', block + '\n</urlset>');
  fs.writeFileSync(smPath, sm, 'utf8');
}
console.log('sitemap: +' + adds.length + ' → ' + (sm.match(/<loc>/g) || []).length + ' 條');
adds.forEach(a => console.log('  + ' + a.u));

/* ---------- 2. rss ---------- */
const list = posts.slice().sort((a, b) => (b.date || '').localeCompare(a.date || '')).slice(0, 30);
const esc = s => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
const items = list.map(p => {
  const url = `${BASE}/${p.dir}/${p.slug}`;
  const img = (p.img || '').replace(/^\.\.\//, '');
  return `    <item>
      <title>${esc(p.title)}</title>
      <link>${url}</link>
      <guid isPermaLink="true">${url}</guid>
      <pubDate>${new Date((p.date || today) + 'T09:00:00+08:00').toUTCString()}</pubDate>
      <category>${esc(p.dir === 'news' ? '市場觀察' : '部落格')}</category>
      <description>${esc(p.desc)}</description>${img ? `\n      <enclosure url="${BASE}/${img}" type="${img.endsWith('.webp') ? 'image/webp' : 'image/jpeg'}" length="0"/>` : ''}
    </item>`;
}).join('\n');
const rss = `<?xml version="1.0" encoding="UTF-8"?>
<rss version="2.0" xmlns:atom="http://www.w3.org/2005/Atom">
  <channel>
    <title>fufuloo 富富鹿｜教你看懂富貴玉石</title>
    <link>${BASE}/</link>
    <description>玉石、珠寶、寶石的中文知識庫：鑽石 4C、翡翠 ABC、紅藍寶、有機寶石、貴金屬與鑑定工具，每篇都有出處與更新時間。</description>
    <language>zh-TW</language>
    <lastBuildDate>${new Date(today + 'T09:00:00+08:00').toUTCString()}</lastBuildDate>
    <atom:link href="${BASE}/rss.xml" rel="self" type="application/rss+xml"/>
${items}
  </channel>
</rss>
`;
fs.writeFileSync(path.join(ROOT, 'rss.xml'), rss, 'utf8');
console.log('rss: ' + list.length + ' 篇');

/* ---------- 3. search-index ---------- */
const siPath = path.join(ROOT, 'assets/js/search-index.js');
let si = fs.readFileSync(siPath, 'utf8');
const arr = JSON.parse(si.match(/window\.SEARCH_INDEX = (\[[\s\S]*\]);/)[1]);
const exist = new Set(arr.map(a => a.url));
let added = 0;
for (const p of posts) {
  const u = `${p.dir}/${p.slug}.html`;
  if (exist.has(u)) continue;
  arr.push({ title: p.title, category: p.dir === 'news' ? '市場觀察' : '部落格', url: u, excerpt: p.desc, keywords: p.tag || '' });
  exist.add(u); added++;
}
fs.writeFileSync(siPath, '/* 全文檢索索引（建站生成，涵蓋全部文章） */\nwindow.SEARCH_INDEX = ' + JSON.stringify(arr) + ';\n', 'utf8');
console.log('search-index: +' + added + ' → ' + arr.length + ' 筆');
