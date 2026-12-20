/* 全站稽核：死鏈、缺圖、圖片尺寸標註、標題/描述/canonical/H1、簡體字
   用法：node tools/audit.js  → 產生 tools/audit-report.txt */
const fs = require('fs');
const path = require('path');
const ROOT = 'D:/_____325WWW______21站/fufuloo.com';
const SKIP = /[\\/](_backup|_存檔|admin|tools|functions|\.wrangler|node_modules|artassessment)[\\/]/;

function walk(dir, out = []) {
  for (const e of fs.readdirSync(dir, { withFileTypes: true })) {
    const p = path.join(dir, e.name);
    if (SKIP.test(p + path.sep)) continue;
    if (e.isDirectory()) walk(p, out);
    else out.push(p);
  }
  return out;
}
const files = walk(ROOT);
const htmls = files.filter(f => f.endsWith('.html'));
const rel = f => path.relative(ROOT, f).replace(/\\/g, '/');

function webpSize(buf) {
  let p = 12;
  while (p < buf.length - 8) {
    const tag = buf.toString('ascii', p, p + 4);
    const len = buf.readUInt32LE(p + 4);
    if (tag === 'VP8X') return { w: buf.readUIntLE(p + 12, 3) + 1, h: buf.readUIntLE(p + 15, 3) + 1 };
    if (tag === 'VP8 ') return { w: buf.readUInt16LE(p + 14) & 0x3fff, h: buf.readUInt16LE(p + 16) & 0x3fff };
    if (tag === 'VP8L') { const b = buf.readUInt32LE(p + 9); return { w: (b & 0x3fff) + 1, h: ((b >> 14) & 0x3fff) + 1 }; }
    p += 8 + len + (len % 2);
  }
  return null;
}
function jpgSize(buf) {
  let p = 2;
  while (p < buf.length) {
    if (buf[p] !== 0xff) { p++; continue; }
    const m = buf[p + 1], len = buf.readUInt16BE(p + 2);
    if (m >= 0xc0 && m <= 0xcf && m !== 0xc4 && m !== 0xc8 && m !== 0xcc) return { h: buf.readUInt16BE(p + 5), w: buf.readUInt16BE(p + 7) };
    p += 2 + len;
  }
  return null;
}
const sizeCache = new Map();
function sizeOf(abs) {
  if (sizeCache.has(abs)) return sizeCache.get(abs);
  let s = null;
  try {
    const b = fs.readFileSync(abs);
    s = abs.endsWith('.webp') ? webpSize(b) : /\.jpe?g$/i.test(abs) ? jpgSize(b) : null;
  } catch (e) { s = null; }
  sizeCache.set(abs, s);
  return s;
}

const SIMP = '这个们说时会发现间题实际经营应该让对从为电话车门问长见观认识语读写记张网络术学习动体变边开关节义议论试验价钱银钻宝质优势构权场众号标联级统计图书处断洁剂养兽两严丽举么乡乱争亚产亲亿仅仓仪伟传伪尽层属岁岛币师带帮庆库废异弃弹归当录彻径态总恶惊惯愿战户扫扬执扩抚报担拟拥择挂挤挥损换据敌数斋斗斩无旧显晒晓机杀杂条来极构树样档桥检梦楼欢欧歼残毁毕气汇汉汤沟没沥沦沧沪泪泼泽洒浅浆浇测济浏浑浓涂涛润涧涨涩渊渐渔渗温湾湿溃满滤滨滩潜澜灭灯灵灾灿炉点炼烂烛烟烦烧热焕爱爷牵牺状犹独狭狮狱猎猪猫献玛环现玺珑琐琼瑶瓮疮疯痒痪痴瘫瘾癣皱盏盐监盖盗盘睁睐瞒瞩矫矾矿码砖砚砺础硕确碍碱礼祷祸禄禅离秃秆种积称秽税稳穷窃窍窑窜窝窥竖竞笃笋笔笼筑筛筝筹签简类粮紧纠红纤约级纪纬纯纱纲纳纵纷纸纹纺纽线练组绅细织终绊绍绎经绑绒结绕绘给络绝绞统绢绣继绩绪续绮绳维绵绷绸综绽绿缀缅缆缉缎缓缔缕编缘缚缝缠缤缩缪缭缮缴罗罚罢羁羡翘耸耻聂聋职聪肃肠肤肾肿胀胁胆胜胶脉脏脐脑脓脚脱脸腊腻腾舆舰舱艰艳艺芜芦苇苍苏苹茎茧荆荐荞荟荡荣荤荧荫药莱莲获莹莺萝萤营萦萧萨葱蒋蒌蓝蓟蓠蓦蔷蔹蔺蔼蕴薮藓虏虑虚虫虽虾蚀蚁蚂蚕蛊蛎蛮蛰蜕蜗蜡蝇蝉蝎蝼衅衔补衬袄袅袜袭装裤褛褴规觅视览觉觊觎触誉计订认讥讨让讪讫训议讯讲讳讶许论讼讽设访诀证评诅诈诉诊词译试诗诚话诞诠诡询诣该详诧诫诬误诱诲说诵请诸诺诽课谁调谅谈谊谋谍谎谐谓谕谗谙谚谛谜谢谣谤谦谨谬谱谴贝贞负贡财责贤败账货贩贪贫贬购贮贯贰贱贴贵贷贸费贺贼贾贿赁赂赃资赋赌赎赏赐赔赖赚赛赞赠赡赢赵赶趋跃践跷跻踊踪躯轧轨轩转轮软轰轴轶轻载轿较辅辆辈辉辑输辖辗辙辞辩辫辽达迁过迈运还进远违连迟迹适选递逻遗遥邓邮邹邻郑酝酱酿释鉴针钉钓钗钙钛钝钞钟钠钡钢钥钦钧钨钩钮钱钳钴钻钾铀铁铂铃铅铆铜铝铠铡铣铨铬铭铮铰铲铵银铸铺链销锁锄锅锈锋锌锐错锚锡锢锣锤锥锦锭键锯锰锷锹锻镀镁镇镉镍镑镖镗镜镝镣镧镯镰镶闩闪闭问闯闰闲间闷闸闹闺闻闽阀阁阂阅阉阎阐阑阔阕阖阙队阳阴阵阶际陆陇陈陕陨险随隐隶难雏雾';
const SIMPSET = new Set(SIMP.split(''));

const problems = { deadlink: [], missingimg: [], sizemismatch: [], meta: [], simp: [], multiH1: [] };
const pageRef = new Map();

for (const f of htmls) {
  const html = fs.readFileSync(f, 'utf8');
  const dir = path.dirname(f);
  const title = (html.match(/<title>([\s\S]*?)<\/title>/) || [])[1];
  const desc = (html.match(/<meta\s+name="description"\s+content="([^"]*)"/) || [])[1];
  const canon = (html.match(/<link\s+rel="canonical"\s+href="([^"]*)"/) || [])[1];
  const h1n = (html.match(/<h1[\s>]/g) || []).length;
  if (!title) problems.meta.push([rel(f), '缺 title']);
  if (!desc) problems.meta.push([rel(f), '缺 description']);
  if (!canon && rel(f) !== '404.html') problems.meta.push([rel(f), '缺 canonical']);
  if (h1n !== 1 && !/^(lab|shop)\//.test(rel(f))) problems.multiH1.push([rel(f), 'h1=' + h1n]);

  // 簡體字
  const alts = [...html.matchAll(/alt="([^"]*)"/g)].map(m => m[1]).join(' ');
  const text = html.replace(/<script[\s\S]*?<\/script>/g, '').replace(/<style[\s\S]*?<\/style>/g, '').replace(/<[^>]+>/g, ' ') + ' ' + alts;
  const hits = new Set();
  for (const ch of text) if (SIMPSET.has(ch)) hits.add(ch);
  if (hits.size) problems.simp.push([rel(f), [...hits].join('')]);

  // 連結與圖片
  for (const m of html.matchAll(/(?:href|src)="([^"]+)"/g)) {
    const u = m[1];
    if (/^(https?:|mailto:|tel:|data:|#|\/\/|'|\+)/.test(u)) continue;
    const clean = u.split('#')[0].split('?')[0];
    if (!clean) continue;
    let abs = clean.startsWith('/') ? path.join(ROOT, clean) : path.resolve(dir, clean);
    let ok = fs.existsSync(abs);
    if (!ok && !path.extname(clean)) { ok = fs.existsSync(abs + '.html') || fs.existsSync(path.join(abs, 'index.html')); }
    if (!ok) {
      const isImg = /\.(webp|jpe?g|png|gif|svg|avif)$/i.test(clean);
      (isImg ? problems.missingimg : problems.deadlink).push([rel(f), u]);
    }
  }

  // img 尺寸標註
  for (const m of html.matchAll(/<img\b[^>]*src="([^"]+)"[^>]*>/g)) {
    const tag = m[0], src = m[1];
    if (/^https?:/.test(src)) continue;
    const abs = path.resolve(dir, src.split('?')[0]);
    const real = sizeOf(abs);
    if (!real) continue;
    const w = (tag.match(/width="(\d+)"/) || [])[1];
    const h = (tag.match(/height="(\d+)"/) || [])[1];
    if (!w || !h) { problems.sizemismatch.push([rel(f), src, '無尺寸']); continue; }
    const wr = Math.round((+w / +h) * 1000), rr = Math.round((real.w / real.h) * 1000);
    if (Math.abs(wr - rr) > 30) problems.sizemismatch.push([rel(f), src, `${w}x${h} vs 實際 ${real.w}x${real.h}`]);
  }
}

const L = [];
const sec = (t, arr, fmt) => {
  L.push(`\n## ${t}：${arr.length}`);
  arr.slice(0, 60).forEach(a => L.push('  - ' + fmt(a)));
  if (arr.length > 60) L.push(`  … 另 ${arr.length - 60} 筆`);
};
L.push(`# fufuloo 全站稽核 ${new Date().toISOString().slice(0, 10)}`);
L.push(`HTML 頁面：${htmls.length}`);
sec('死鏈', problems.deadlink, a => `${a[0]} → ${a[1]}`);
sec('缺圖', problems.missingimg, a => `${a[0]} → ${a[1]}`);
sec('圖片尺寸比例不符', problems.sizemismatch, a => `${a[0]} → ${a[1]}（${a[2]}）`);
sec('meta 缺漏', problems.meta, a => `${a[0]} → ${a[1]}`);
sec('H1 數量異常', problems.multiH1, a => `${a[0]} → ${a[1]}`);
sec('簡體字', problems.simp, a => `${a[0]} → ${a[1]}`);
fs.writeFileSync(path.join(ROOT, 'tools/audit-report.txt'), L.join('\n'), 'utf8');
console.log(L.slice(0, 40).join('\n'));
console.log('\n（完整報告：tools/audit-report.txt）');
