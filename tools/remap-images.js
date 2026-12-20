/* 圖文相符修復：把 news/blog 文章的通用圖換成 images/ 內語義精準的圖，並同步 alt / og:image / JSON-LD image */
const fs = require('fs');
const path = require('path');
const ROOT = 'D:/_____325WWW______21站/fufuloo.com';

function webpSize(buf) {
  let p = 12;
  while (p < buf.length - 8) {
    const tag = buf.toString('ascii', p, p + 4);
    const len = buf.readUInt32LE(p + 4);
    if (tag === 'VP8X') return { w: buf.readUIntLE(p + 12, 3) + 1, h: buf.readUIntLE(p + 15, 3) + 1 };
    if (tag === 'VP8 ') return { w: buf.readUInt16LE(p + 14) & 0x3fff, h: buf.readUInt16LE(p + 16) & 0x3fff };
    if (tag === 'VP8L') {
      const b = buf.readUInt32LE(p + 9);
      return { w: (b & 0x3fff) + 1, h: ((b >> 14) & 0x3fff) + 1 };
    }
    p += 8 + len + (len % 2);
  }
  return null;
}
function jpgSize(buf) {
  let p = 2;
  while (p < buf.length) {
    if (buf[p] !== 0xff) { p++; continue; }
    const m = buf[p + 1];
    const len = buf.readUInt16BE(p + 2);
    if (m >= 0xc0 && m <= 0xcf && m !== 0xc4 && m !== 0xc8 && m !== 0xcc) {
      return { h: buf.readUInt16BE(p + 5), w: buf.readUInt16BE(p + 7) };
    }
    p += 2 + len;
  }
  return null;
}
function size(rel) {
  const b = fs.readFileSync(path.join(ROOT, rel));
  return rel.endsWith('.webp') ? webpSize(b) : jpgSize(b);
}

const MAP = {
  'blog/blog-ring-size-fit.html': ['images/news/unsplash-gold-ring.jpg', '手掌上配戴素圈金戒指的特寫，戒圍看的是內圈直徑與周長，不是手指粗細'],
  'blog/blog-birthstone-guide.html': ['images/news/unsplash-gem-rough-specimens.jpg', '多種寶石原石標本並排，不同月份誕生石對應不同寶石品種，並非同一種石'],
  'blog/blog-watch-jewelry-overlap.html': ['images/hero/jewelry-32.webp', '黃鑽戒指與滿鑽黃金腕錶同框，腕錶與戒指的佩戴位置與刮傷風險是同一件事'],
  'blog/blog-pearl-silver-organic-care.html': ['images/organic_gem_care_collection_01.webp', '珍珠與粉珊瑚珠串置於貝殼上，有機寶石怕酸、怕乾、怕香水'],
  'blog/blog-inclusion-means-fake.html': ['images/emerald_jardin_inclusions_01.webp', '鑷子夾持的祖母綠裸石特寫，石體內部可見天然生長痕與內含物（業界稱「花園」）'],
  'blog/blog-gem-color-story.html': ['images/tourmaline_color_spectrum_02.webp', '兩顆粉紅到深紅的碧璽裸石，同一礦物因致色元素不同而呈現不同色調'],
  'blog/blog-jewelry-gift-occasion.html': ['images/hero/jewelry-01.webp', '米白絲緞上的珍珠手鏈，金珠與白珠交替、鑽石隔片與玫瑰金扣頭'],
  'blog/blog-color-treatments-myth.html': ['images/heat_treated_vs_unheated_ruby_01.webp', '加熱處理與未加熱紅寶石對照，顏色與淨度的差異肉眼難以判斷，須靠證書'],
  'blog/blog-jewelry-cleaning-home.html': ['images/silver_tarnish_care_01.webp', '銀飾清潔前後對照，日常清潔只需軟布與溫和皂水，不需超音波'],
  'blog/blog-certificate-equals-safe.html': ['images/gia_ssef_gubelin_report_02.webp', 'GIA、SSEF、Gübelin 三家實驗室報告並列，證書要看開立機構、日期與項目是否對應'],
  'news/news-jade-jadeite-buying-avoid.html': ['images/jade_type_abc_01.webp', '綠色翡翠蛋面置於展示盒中，前方立牌標示「Gems with Reports by GIA」，買翡翠先看證書再看價'],
  'news/news-lab-grown-vs-natural-2026.html': ['images/lab_grown_vs_natural_diamond_01.webp', '光暈鑲嵌的鑽石戒指，培育鑽與天然鑽肉眼無法分辨，差別在證書與價格'],
  'news/news-gold-jewelry-wear-care.html': ['images/karat_comparison_18k_14k_10k_01.webp', '黃色黃金多層鏤空鏈條項鍊，純金與 K 金的差別在成色與硬度'],
  'news/news-gemstone-inspection-report.html': ['images/gem_certificate_reading_01.webp', '寶石鑑定報告的閱讀重點：開立機構、編號、重量、尺寸與處理註記']
};

let n = 0;
for (const [rel, [img, alt]] of Object.entries(MAP)) {
  const file = path.join(ROOT, rel);
  let html = fs.readFileSync(file, 'utf8');
  const s = size(img);
  const dirAbs = '/' + img; // 站根相對
  const relFromPage = '../' + img;
  const absUrl = 'https://fufuloo.com/' + img;

  // 1) 內文第一張 img
  let done = false;
  html = html.replace(/<img\b[^>]*>/g, (tag) => {
    if (done) return tag;
    done = true;
    const cls = (tag.match(/class="([^"]*)"/) || [])[1];
    return `<img src="${relFromPage}" alt="${alt}"${cls ? ` class="${cls}"` : ''} width="${s.w}" height="${s.h}" loading="lazy" decoding="async">`;
  });

  // 2) og / twitter image
  html = html.replace(/(<meta\s+(?:property|name)="(?:og:image|twitter:image)"\s+content=")[^"]*(")/g, `$1${absUrl}$2`);
  html = html.replace(/(<meta\s+content=")[^"]*("\s+(?:property|name)="(?:og:image|twitter:image)")/g, `$1${absUrl}$2`);
  // 3) JSON-LD image
  html = html.replace(/("image"\s*:\s*")[^"]*(")/g, `$1${absUrl}$2`);

  fs.writeFileSync(file, html, 'utf8');
  n++;
  console.log(`${rel} → ${img} (${s.w}x${s.h})`);
}
console.log('replaced', n);
