/* 由 tools/posts.json 同步 main.js 的 NAV_DATA（blog / news 分類自動增補、排序、計數）
   只改這兩個分類，其餘分類與 slug 完全不動。 */
const fs = require('fs');
const path = require('path');
const ROOT = 'D:/_____325WWW______21站/fufuloo.com';
const mainPath = path.join(ROOT, 'assets/js/main.js');
const mainJs = fs.readFileSync(mainPath, 'utf8');

const m = mainJs.match(/var NAV_DATA = (\[.*?\]);\s*\n/);
if (!m) throw new Error('NAV_DATA not found');
const NAV = JSON.parse(m[1]);
const posts = JSON.parse(fs.readFileSync(path.join(ROOT, 'tools/posts.json'), 'utf8'));

let added = 0;
for (const dir of ['news', 'blog']) {
  const cat = NAV.find(c => c.id === dir);
  if (!cat) continue;
  const list = posts.filter(p => p.dir === dir).sort((a, b) => (b.date || '').localeCompare(a.date || ''));
  const before = new Set(cat.articles.map(a => a.u));
  cat.articles = list.map(p => ({ t: p.title, u: `${p.dir}/${p.slug}.html` }));
  cat.count = cat.articles.length;
  list.forEach(p => { if (!before.has(`${p.dir}/${p.slug}.html`)) added++; });
}

const out = mainJs.replace(/var NAV_DATA = (\[.*?\]);\s*\n/, 'var NAV_DATA = ' + JSON.stringify(NAV) + ';\n');
fs.writeFileSync(mainPath, out, 'utf8');
console.log('NAV_DATA synced · blog=' + (NAV.find(c => c.id === 'blog') || {}).count + ' · news=' + (NAV.find(c => c.id === 'news') || {}).count + ' · new=' + added);
