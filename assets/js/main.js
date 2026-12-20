/* ============================================================
   fufuloo 富富鹿 · 站體外框注入腳本 v2（2026-12）
   單一來源：header 雙層 + megamenu、sidebar 文章樹、麵包屑、
   footer 內鏈矩陣、閱讀進度、相關文章、回到頂端、主題、全文檢索。
   資料由 NAV_DATA 驅動：新增文章只要補進 NAV_DATA（或由
   tools/build.ps1 自動掃描補入），導覽／側欄／麵包屑／內鏈同步長出。
   路徑一律以 body[data-base] 為根，維持既有 slug 不變。
   ============================================================ */
(function () {
  'use strict';

  var BASE = document.body.getAttribute('data-base') || './';
  var CURRENT_CAT = document.body.getAttribute('data-on') || '';
  var CURRENT_PAGE = document.body.getAttribute('data-page') || '';
  if (BASE && BASE.charAt(BASE.length - 1) !== '/') BASE += '/';

  var SITE = {
    name: 'fufuloo 富富鹿',
    nameEn: 'World Jade Jewelry · Gem Identification Encyclopedia',
    tagline: '把 GIA、IGS、Gem-A 等世界級寶石知識，翻譯成人人看得懂的白話寶典',
    credit: '規劃設計開發：<b>舒安境</b>　·　Line：<b>331.today</b>　·　📱 0968-222201',
    copyright: 'fufuloo 富富鹿 © 2026 — 內容為原創科普整理，僅供學習參考，不構成鑑定或投資建議'
  };

var NAV_DATA = [{"id":"diamond","zh":"鑽石","en":"Diamond","desc":"4C、仿鑽、培育鑽、彩鑽與切工科學","count":21,"articles":[{"t":"鑽石4C總論：一顆鑽石的四大身分證","u":"encyclopedia/diamond/diamond-4c-overview.html"},{"t":"克拉重量與「克拉溢價」：多 0.3 分為何貴一倍","u":"encyclopedia/diamond/carat-weight-carat-premium.html"},{"t":"鑽石顏色分級 D–Z：無色到淡黃的真相","u":"encyclopedia/diamond/diamond-color-grading-d-z.html"},{"t":"淨度分級與內含物：羽裂、針點與晶體的世界","u":"encyclopedia/diamond/diamond-clarity-inclusions.html"},{"t":"切工、亮光與火光：為什麼切工是 4C 之王","u":"encyclopedia/diamond/diamond-cut-brilliance-fire.html"},{"t":"圓明亮式 57 面之謎：每顆鑽石的數學課","u":"encyclopedia/diamond/round-brilliant-57-facets.html"},{"t":"莫桑石 vs 鑽石：火光更強卻便宜百倍的對手","u":"encyclopedia/diamond/moissanite-vs-diamond.html"},{"t":"立方氧化鋯與仿鑽家族：一眼識破的訣竅","u":"encyclopedia/diamond/cubic-zirconia-diamond-simulants.html"},{"t":"鑽石螢光：加價還是砍價的秘密","u":"encyclopedia/diamond/diamond-fluorescence.html"},{"t":"奶咖綠鑽石：證書上不會寫的三個字","u":"encyclopedia/diamond/milky-brown-green-diamonds.html"},{"t":"培育鑽石 vs 天然鑽石：肉眼無法分辨的戰爭","u":"encyclopedia/diamond/lab-grown-vs-natural-diamond.html"},{"t":"HPHT 與 CVD：兩條培育鑽石的科技路線","u":"encyclopedia/diamond/hpht-cvd-diamond-growth.html"},{"t":"彩鑽成因：粉鑽、藍鑽、黃鑽的顏色密碼","u":"encyclopedia/diamond/fancy-colored-diamond-origin.html"},{"t":"紅鑽與變色鑽石：最稀有的色彩傳說","u":"encyclopedia/diamond/red-chameleon-diamonds.html"},{"t":"鑽石鑑定證書解讀：GIA 報告每一格的含義","u":"encyclopedia/diamond/gia-report-reading-guide.html"},{"t":"熱導儀的極限：它其實測不出「是不是鑽石」","u":"encyclopedia/diamond/diamond-tester-limits.html"},{"t":"硬度不等於堅韌：一錘能敲碎的鑽石","u":"encyclopedia/diamond/diamond-hardness-vs-toughness.html"},{"t":"八心八箭：行銷神話還是工藝真功夫","u":"encyclopedia/diamond/eight-hearts-eight-arrows.html"},{"t":"花式切工：公主方、祖母綠形與心形的性格","u":"encyclopedia/diamond/fancy-diamond-cuts.html"},{"t":"二手鑽石能賣多少：買進就打七折？","u":"encyclopedia/diamond/secondhand-diamond-value.html"},{"t":"鑽石首飾日常佩戴與保養：最硬的石頭也要善待","u":"encyclopedia/diamond/diamond-jewelry-wear-care.html"}]},{"id":"ruby-sapphire","zh":"紅藍寶石","en":"Ruby & Sapphire","desc":"剛玉家族、鴿血紅、皇家藍、產地與處理","count":20,"articles":[{"t":"紅藍寶石總論：剛玉家族的兩位巨星","u":"encyclopedia/ruby-sapphire/ruby-sapphire-overview.html"},{"t":"鴿血紅：顏色之外的產地與螢光秘密","u":"encyclopedia/ruby-sapphire/pigeon-blood-ruby.html"},{"t":"皇家藍與矢車菊藍：藍寶石的兩種頂級人格","u":"encyclopedia/ruby-sapphire/royal-blue-cornflower-blue-sapphire.html"},{"t":"星光效應：三組針狀物織出的六道光芒","u":"encyclopedia/ruby-sapphire/asterism-star-ruby-sapphire.html"},{"t":"帕帕拉恰：蓮花色藍寶石的東西方之爭","u":"encyclopedia/ruby-sapphire/padparadscha-sapphire.html"},{"t":"熱處理 vs 無燒：加熱過的紅寶石算天然嗎","u":"encyclopedia/ruby-sapphire/heat-treated-vs-unheated-corundum.html"},{"t":"紅寶石產地：緬甸、莫三比克與泰國的基因","u":"encyclopedia/ruby-sapphire/ruby-origins-myanmar-mozambique.html"},{"t":"藍寶石產地：喀什米爾、斯里蘭卡與澳洲","u":"encyclopedia/ruby-sapphire/sapphire-origins-kashmir-sri-lanka.html"},{"t":"玻璃充填紅寶石：最危險的「美容術」","u":"encyclopedia/ruby-sapphire/glass-filled-ruby.html"},{"t":"合成紅藍寶石：焰熔法到水熱法的進化","u":"encyclopedia/ruby-sapphire/synthetic-ruby-sapphire.html"},{"t":"金紅石針與絲狀物：紅寶石體內的定時指紋","u":"encyclopedia/ruby-sapphire/rutile-silk-inclusions.html"},{"t":"變色藍寶石：白天藍、晚上紫的魔術師","u":"encyclopedia/ruby-sapphire/color-change-sapphire.html"},{"t":"藍寶石顏色科學：鐵與鈦的藍色配方","u":"encyclopedia/ruby-sapphire/sapphire-color-science.html"},{"t":"緬甸紅與螢光：為什麼緬甸紅寶特別紅","u":"encyclopedia/ruby-sapphire/burmese-ruby-fluorescence.html"},{"t":"星光藍寶與貓眼：剛玉界的特異功能","u":"encyclopedia/ruby-sapphire/star-sapphire-catseye-corundum.html"},{"t":"剛玉硬度與包裹體判讀：讀懂寶石的年輪","u":"encyclopedia/ruby-sapphire/corundum-hardness-inclusions.html"},{"t":"加熱工藝細節：窯裡發生了什麼化學反應","u":"encyclopedia/ruby-sapphire/ruby-heat-treatment-process.html"},{"t":"擴散處理與鈹擴散：顏色只有一層皮的真相","u":"encyclopedia/ruby-sapphire/diffusion-treated-sapphire.html"},{"t":"紅藍寶石的選購與投資指南","u":"encyclopedia/ruby-sapphire/ruby-sapphire-buying-guide.html"},{"t":"著名紅藍寶石：那些載入史冊的巨寶","u":"encyclopedia/ruby-sapphire/famous-rubies-sapphires.html"}]},{"id":"emerald","zh":"祖母綠與綠柱石","en":"Emerald & Beryl","desc":"注油、產地傳說、鉻釩致色與選購保養","count":10,"articles":[{"t":"祖母綠總論：比鑽石更貴的綠色奇蹟","u":"encyclopedia/emerald/emerald-overview.html"},{"t":"祖母綠注油：幾乎每一顆都「動過手腳」","u":"encyclopedia/emerald/emerald-oiling-treatment.html"},{"t":"哥倫比亞祖母綠：木佐與契沃爾的傳說","u":"encyclopedia/emerald/colombian-emerald-muzo-chivor.html"},{"t":"贊比亞與巴西祖母綠：新興產地崛起","u":"encyclopedia/emerald/zambian-brazilian-emerald.html"},{"t":"鉻致色與釩致色：祖母綠為什麼是綠的","u":"encyclopedia/emerald/emerald-chromium-vanadium-color.html"},{"t":"花園 jardin：祖母綠內含物之美","u":"encyclopedia/emerald/emerald-jardin-inclusions.html"},{"t":"海藍寶石：綠柱石家族的海之精靈","u":"encyclopedia/emerald/aquamarine-guide.html"},{"t":"摩根石與金綠柱石：粉紅與金色的兄弟","u":"encyclopedia/emerald/morganite-golden-beryl.html"},{"t":"合成祖母綠與仿品：實驗室的綠色挑戰","u":"encyclopedia/emerald/synthetic-emerald.html"},{"t":"祖母綠的選購與保養：脆弱的美人","u":"encyclopedia/emerald/emerald-buying-care-guide.html"}]},{"id":"jade","zh":"翡翠與和田玉","en":"Jade","desc":"種水色、ABC 貨、賭石與玉文化","count":15,"articles":[{"t":"翡翠總論：硬玉與軟玉的千年誤會","u":"encyclopedia/jade/jadeite-nephrite-overview.html"},{"t":"翡翠的「種」：玻璃種、冰種、糯種、豆種","u":"encyclopedia/jade/jadeite-zhong-grades.html"},{"t":"翡翠的水與色：透明度與綠色的交易","u":"encyclopedia/jade/jadeite-water-color-value.html"},{"t":"A貨、B貨、C貨：翡翠世界的紅綠燈","u":"encyclopedia/jade/jadeite-abc-grades.html"},{"t":"翡翠鑑定：比重、折射率與紫外燈快篩","u":"encyclopedia/jade/jadeite-testing-methods.html"},{"t":"緬甸翡翠：老坑與新坑的傳說","u":"encyclopedia/jade/myanmar-jadeite-mines.html"},{"t":"紫羅蘭與多色翡翠：綠以外的繽紛","u":"encyclopedia/jade/lavender-multicolor-jadeite.html"},{"t":"和田玉：羊脂白玉的千年溫潤","u":"encyclopedia/jade/hetian-nephrite-jade.html"},{"t":"翡翠仿品大全：玻璃、石英岩與水沫子","u":"encyclopedia/jade/jadeite-simulants.html"},{"t":"賭石：一刀窮一刀富的風險美學","u":"encyclopedia/jade/jade-gambling-rough-stones.html"},{"t":"翡翠選購五步：種水色工藝證書","u":"encyclopedia/jade/jadeite-buying-guide.html"},{"t":"玉的文化：從禮器到傳家寶","u":"encyclopedia/jade/jade-culture-heritage.html"},{"t":"羊脂白玉：一兩黃金難換一兩玉","u":"encyclopedia/jade/mutton-fat-white-jade.html"},{"t":"青海料、俄料、韓料：和田玉的產地拼圖","u":"encyclopedia/jade/jade-origins-qinghai-russian-korean.html"},{"t":"翡翠手串與平安扣佩戴保養：避開碰撞與酸鹼","u":"encyclopedia/jade/jade-bracelet-pendant-care.html"}]},{"id":"organic","zh":"有機寶石","en":"Organic Gems","desc":"珍珠、珊瑚、琥珀、象牙與玳瑁","count":15,"articles":[{"t":"有機寶石總論：生命創造的珍寶","u":"encyclopedia/organic/organic-gem-overview.html"},{"t":"珍珠總論：暈彩與圓潤的奧秘","u":"encyclopedia/organic/pearl-overview.html"},{"t":"海水珠與淡水珠：家族的戰爭","u":"encyclopedia/organic/saltwater-vs-freshwater-pearls.html"},{"t":"天然珍珠與養殖珍珠：身世之謎","u":"encyclopedia/organic/natural-vs-cultured-pearls.html"},{"t":"珍珠分級：光澤圓度大小的五維評分","u":"encyclopedia/organic/pearl-grading-five-dimensions.html"},{"t":"珍珠仿品與優化：玻璃珠與染色珠","u":"encyclopedia/organic/pearl-simulants-treatments.html"},{"t":"琥珀：千萬年前的樹淚","u":"encyclopedia/organic/amber-guide.html"},{"t":"蜜蠟：不透明琥珀的溫潤哲學","u":"encyclopedia/organic/honey-wax-amber.html"},{"t":"紅珊瑚：海底的千年火","u":"encyclopedia/organic/red-coral-guide.html"},{"t":"象牙與骨雕：禁區中的白色藝術","u":"encyclopedia/organic/ivory-bone-carving.html"},{"t":"玳瑁與貝殼寶石：海洋的斑斕","u":"encyclopedia/organic/hawksbill-shell-gems.html"},{"t":"有機寶石選購與保養：嬌客的日常","u":"encyclopedia/organic/organic-gem-care-guide.html"},{"t":"大溪地黑珍珠：不是黑的黑色珍珠","u":"encyclopedia/organic/tahitian-black-pearls.html"},{"t":"蟲珀與內含物：封存時間的膠囊","u":"encyclopedia/organic/insect-inclusion-amber.html"},{"t":"珍珠項鍊搭配與保養：怕酸怕乾的嬌客怎麼戴","u":"encyclopedia/organic/pearl-necklace-care-styling.html"}]},{"id":"gems","zh":"其他寶石","en":"Gemstones","desc":"紫水晶、碧璽、蛋白石、坦桑石等寶石","count":22,"articles":[{"t":"紫水晶：石英的紫色貴族","u":"encyclopedia/gems/amethyst-guide.html"},{"t":"黃水晶與煙水晶：陽光的兩種樣貌","u":"encyclopedia/gems/citrine-smoky-quartz.html"},{"t":"石榴石：被低估的紅色寶石","u":"encyclopedia/gems/garnet-guide.html"},{"t":"尖晶石：紅寶石的「雙胞胎」","u":"encyclopedia/gems/spinel-guide.html"},{"t":"橄欖石：火山與隕石裡的綠","u":"encyclopedia/gems/peridot-guide.html"},{"t":"鋯石：鑽石的古老替身","u":"encyclopedia/gems/zircon-guide.html"},{"t":"托帕石：帝王色的尊貴","u":"encyclopedia/gems/topaz-guide.html"},{"t":"碧璽：彩虹礦物之王","u":"encyclopedia/gems/tourmaline-guide.html"},{"t":"綠松石：天空之石","u":"encyclopedia/gems/turquoise-guide.html"},{"t":"月光石：凝結的月光","u":"encyclopedia/gems/moonstone-guide.html"},{"t":"蛋白石：彩虹凝固的火焰","u":"encyclopedia/gems/opal-guide.html"},{"t":"石英家族：瑪瑙、玉髓與虎眼石","u":"encyclopedia/gems/chalcedony-agate-tigers-eye.html"},{"t":"稀有寶石巡禮：坦桑石、丹泉石與沙弗萊","u":"encyclopedia/gems/tanzanite-iolite-tsavorite.html"},{"t":"人造寶石與仿品：實驗室的雙面鏡","u":"encyclopedia/gems/synthetic-gems-imitations.html"},{"t":"彩色寶石選購總綱：從入門到收藏","u":"encyclopedia/gems/colored-gem-buying-guide.html"},{"t":"西瓜碧璽與帕拉伊巴：碧璽的雙面人生","u":"encyclopedia/gems/watermelon-tourmaline-paraiba.html"},{"t":"坦桑石：地球上只有一座山的寶石","u":"encyclopedia/gems/tanzanite-guide.html"},{"t":"黑歐泊與火歐泊：澳洲與衣索比亞的對決","u":"encyclopedia/gems/black-opal-fire-opal.html"},{"t":"貓眼與亞歷山大變石：金綠寶石的雙絕","u":"encyclopedia/gems/catseye-alexandrite-chrysoberyl.html"},{"t":"鋰輝石家族：紫鋰輝石與翠綠鋰輝石","u":"encyclopedia/gems/spodumene-kunzite-hiddenite.html"},{"t":"寶石原石標本入門與收藏：從晶體看起的第一課","u":"encyclopedia/gems/rough-gemstone-collecting-guide.html"},{"t":"彩寶色彩入門：飽和度、色帶與淨度怎麼看","u":"encyclopedia/gems/colored-gem-color-basics.html"}]},{"id":"metal","zh":"貴金屬與工藝","en":"Precious Metals","desc":"金銀鉑鈀、K金純度、鑑定與鑲嵌工藝","count":15,"articles":[{"t":"黃金總論：穿越五千年的硬通貨","u":"encyclopedia/metal/gold-overview.html"},{"t":"白銀：平民的貴金屬","u":"encyclopedia/metal/silver-guide.html"},{"t":"鉑金與鈀金：白色貴族的雙雄","u":"encyclopedia/metal/platinum-palladium.html"},{"t":"K金與純度標記：24K、18K、14K 怎麼分","u":"encyclopedia/metal/karat-gold-purity-marks.html"},{"t":"黃金鑑定：從掂重到火試金","u":"encyclopedia/metal/gold-testing-methods.html"},{"t":"白銀鑑定：冰塊、硝酸與重量","u":"encyclopedia/metal/silver-testing-methods.html"},{"t":"鉑金鑑定：密度與酸性的雙重考驗","u":"encyclopedia/metal/platinum-testing-methods.html"},{"t":"貴金屬投資：金條、金幣與 ETF","u":"encyclopedia/metal/precious-metal-investment.html"},{"t":"貴金屬選購與保養：金屬的日常","u":"encyclopedia/metal/precious-metal-buying-care.html"},{"t":"貴金屬與珠寶：金屬選擇的智慧","u":"encyclopedia/metal/precious-metals-in-jewelry.html"},{"t":"鍍金、包金與注金：一層皮能撐多久","u":"encyclopedia/metal/gold-plating-gold-filled-vermeil.html"},{"t":"鑲嵌工藝：爪鑲、包鑲與密釘鑲的學問","u":"encyclopedia/metal/jewelry-setting-techniques.html"},{"t":"珠寶製作流程：從蠟模到成品的手藝","u":"encyclopedia/metal/jewelry-making-process.html"},{"t":"銀飾氧化與保養：黑掉不是壞掉","u":"encyclopedia/metal/silver-tarnish-cleaning.html"},{"t":"從設計草圖到成品：一件珠寶的設計流程","u":"encyclopedia/metal/jewelry-design-process.html"}]},{"id":"tools","zh":"鑑定工具與防騙","en":"Tools & Anti-Fraud","desc":"放大鏡、折射儀、紫外燈與買寶自保","count":14,"articles":[{"t":"十倍放大鏡：鑑定師的第一件工具","u":"encyclopedia/tools/10x-loupe-guide.html"},{"t":"折射儀：寶石身份證的掃描器","u":"encyclopedia/tools/refractometer-guide.html"},{"t":"比重測試：寶石的「體重計」","u":"encyclopedia/tools/specific-gravity-testing.html"},{"t":"偏光鏡與二色鏡：看穿寶石的光性","u":"encyclopedia/tools/polariscope-dichroscope.html"},{"t":"顯微鏡：寶石的內在世界","u":"encyclopedia/tools/gem-microscope-guide.html"},{"t":"紫外燈：螢光裡的秘密","u":"encyclopedia/tools/uv-lamp-fluorescence-testing.html"},{"t":"分光鏡：寶石的顏色光譜","u":"encyclopedia/tools/spectroscope-guide.html"},{"t":"熱導儀與硬度計：鑽石的試金石","u":"encyclopedia/tools/diamond-tester-mohs-hardness.html"},{"t":"寶石鑑定流程：從肉眼到實驗室","u":"encyclopedia/tools/gem-identification-process.html"},{"t":"鑑定實驗室與證書：權威的力量","u":"encyclopedia/tools/gem-labs-certificates.html"},{"t":"鑑定工具總論：入門珠寶工具箱指南","u":"encyclopedia/tools/gemology-toolkit.html"},{"t":"常見珠寶騙局：直播、旅遊與地攤的劇本","u":"encyclopedia/tools/jewelry-scams.html"},{"t":"二手珠寶與估價陷阱：估價單不等於收購價","u":"encyclopedia/tools/secondhand-jewelry-appraisal.html"},{"t":"買寶石的十個自保步驟","u":"encyclopedia/tools/buying-gemstones-checklist.html"}]},{"id":"news","zh":"最新新聞","en":"News","desc":"珠寶玉石市場觀察、選購與自保","count":6,"articles":[{"t":"培育鑽石與天然鑽石：2026 市場觀察與選購判斷","u":"news/news-lab-grown-vs-natural-2026.html"},{"t":"彩色寶石為何受到關注：入門收藏先看這四點","u":"news/news-colored-gemstone-trend.html"},{"t":"銀項鍊日常佩戴與防氧化：變黑不是壞掉","u":"news/news-silver-necklace-wear-care.html"},{"t":"黃金首飾變現與佩戴：純金、K金怎麼挑不踩雷","u":"news/news-gold-jewelry-wear-care.html"},{"t":"玉石翡翠消費避坑：先認證書再談價格","u":"news/news-jade-jadeite-buying-avoid.html"},{"t":"珠寶送檢與證書怎麼看：消費者自保流程","u":"news/news-gemstone-inspection-report.html"}]},{"id":"blog","zh":"部落格","en":"Blog","desc":"寶石選購、佩戴保養、迷思破解與生活文化","count":23,"articles":[{"t":"年底舊金換新金：折價、扣重與工費怎麼算才不吃虧","u":"blog/blog-year-end-gold-trade-in.html"},{"t":"冬季首飾照顧指南：靜電、毛衣勾紗與銀飾變快黑的三個原因","u":"blog/blog-winter-jewelry-static.html"},{"t":"腕錶與戒指手鏈一起戴：互相刮磨怎麼避免","u":"blog/blog-watch-jewelry-overlap.html"},{"t":"合成、養殖、仿品到底差在哪：三個名詞一次講清","u":"blog/blog-synthetic-vs-natural.html"},{"t":"珍珠、銀飾與有機寶石的共同保養原則","u":"blog/blog-pearl-silver-organic-care.html"},{"t":"農曆年前送珠寶：長輩、伴侶、自己的三套預算與選品思路","u":"blog/blog-lunar-new-year-gift-guide.html"},{"t":"珠寶收納與保存：分開放、防潮防刮","u":"blog/blog-jewelry-storage.html"},{"t":"在家清潔首飾：可以用什麼、不能用什麼","u":"blog/blog-jewelry-cleaning-home.html"},{"t":"有內含物就是假的？認識天然寶石的指紋","u":"blog/blog-inclusion-means-fake.html"},{"t":"首飾日常佩戴流程：什麼時候該摘下來","u":"blog/blog-daily-jewelry-routine.html"},{"t":"顏色越濃豔越好？認識染色、充填與加熱","u":"blog/blog-color-treatments-myth.html"},{"t":"有證書就安全嗎：證書要看什麼、怎麼查","u":"blog/blog-certificate-equals-safe.html"},{"t":"「越大越值錢」為什麼不一定對","u":"blog/blog-bigger-better-myth.html"},{"t":"網路買珠寶與店面買珠寶：差別與自保重點","u":"blog/blog-shop-online-vs-offline.html"},{"t":"戒指尺寸怎麼量：戒圍、季節與佩戴鬆緊","u":"blog/blog-ring-size-fit.html"},{"t":"第一顆寶石怎麼挑：別先問「值不值錢」","u":"blog/blog-choosing-first-gemstone.html"},{"t":"有限預算怎麼分配：顏色、大小、淨度先選哪個","u":"blog/blog-budget-priorities.html"},{"t":"誕生石是什麼：送禮挑選與常見誤解","u":"blog/blog-birthstone-guide.html"},{"t":"一件訂製珠寶從溝通到交貨：流程與時間","u":"blog/blog-jewelry-handcraft-process.html"},{"t":"送珠寶給長輩、伴侶或自己：場合與選品思路","u":"blog/blog-jewelry-gift-occasion.html"},{"t":"買珠寶也看永續與倫理：來源、保育與說實話","u":"blog/blog-gem-ethics-sustainability.html"},{"t":"寶石顏色背後的地質故事：顏色怎麼來","u":"blog/blog-gem-color-story.html"},{"t":"想收集寶石標本：新手從哪幾種開始入門","u":"blog/blog-gem-collection-beginner.html"}]}];
  var SUB_NAV = {
    "diamond": [
      {"t":"4C 品級評判","u":"encyclopedia/diamond/diamond-4c-overview.html"},
      {"t":"鑽石證書解讀","u":"encyclopedia/diamond/gia-report-reading-guide.html"},
      {"t":"鑽石處理與優化","u":"encyclopedia/diamond/hpht-cvd-diamond-growth.html"},
      {"t":"合成鑽石與仿鑑別","u":"encyclopedia/diamond/lab-grown-vs-natural-diamond.html"},
      {"t":"鑽石款式與選購","u":"encyclopedia/diamond/secondhand-diamond-value.html"}
    ],
    "ruby-sapphire": [
      {"t":"紅藍寶石產地特徵","u":"encyclopedia/ruby-sapphire/ruby-origins-myanmar-mozambique.html"},
      {"t":"顏色與飽和度分級","u":"encyclopedia/ruby-sapphire/royal-blue-cornflower-blue-sapphire.html"},
      {"t":"加熱處理辨識","u":"encyclopedia/ruby-sapphire/heat-treated-vs-unheated-corundum.html"},
      {"t":"包裹體鑑定特徵","u":"encyclopedia/ruby-sapphire/rutile-silk-inclusions.html"},
      {"t":"紅藍寶石市場選購","u":"encyclopedia/ruby-sapphire/ruby-sapphire-buying-guide.html"}
    ],
    "emerald": [
      {"t":"祖母綠產地差異","u":"encyclopedia/emerald/colombian-emerald-muzo-chivor.html"},
      {"t":"浸油充填辨識","u":"encyclopedia/emerald/emerald-oiling-treatment.html"},
      {"t":"各類綠柱石家族","u":"encyclopedia/emerald/morganite-golden-beryl.html"},
      {"t":"淨度評估標準","u":"encyclopedia/emerald/emerald-jardin-inclusions.html"},
      {"t":"綠柱石收藏選購","u":"encyclopedia/emerald/emerald-buying-care-guide.html"}
    ],
    "jade": [
      {"t":"翡翠種水色分類","u":"encyclopedia/jade/jadeite-zhong-grades.html"},
      {"t":"和田玉產地與玉質","u":"encyclopedia/jade/hetian-nephrite-jade.html"},
      {"t":"B 貨 C 貨處理辨識","u":"encyclopedia/jade/jadeite-abc-grades.html"},
      {"t":"玉石皮殼與沁色","u":"encyclopedia/jade/jade-gambling-rough-stones.html"},
      {"t":"玉石選購與避坑","u":"encyclopedia/jade/jadeite-buying-guide.html"}
    ],
    "organic": [
      {"t":"琥珀與蜜蠟鑑別","u":"encyclopedia/organic/amber-guide.html"},
      {"t":"珍珠品級分類","u":"encyclopedia/organic/pearl-grading-five-dimensions.html"},
      {"t":"珊瑚與象牙認知","u":"encyclopedia/organic/red-coral-guide.html"},
      {"t":"有機寶石優化處理","u":"encyclopedia/organic/pearl-simulants-treatments.html"},
      {"t":"保養與保存守則","u":"encyclopedia/organic/organic-gem-care-guide.html"}
    ],
    "gems": [
      {"t":"變色寶石族","u":"encyclopedia/gems/catseye-alexandrite-chrysoberyl.html"},
      {"t":"尖晶石、石榴石家族","u":"encyclopedia/gems/spinel-guide.html"},
      {"t":"水晶石英族寶石","u":"encyclopedia/gems/chalcedony-agate-tigers-eye.html"},
      {"t":"稀少彩色寶石","u":"encyclopedia/gems/tanzanite-iolite-tsavorite.html"},
      {"t":"礦物標本鑑賞","u":"encyclopedia/gems/black-opal-fire-opal.html"}
    ],
    "metal": [
      {"t":"K 金、純金成色辨識","u":"encyclopedia/metal/karat-gold-purity-marks.html"},
      {"t":"鉑金銀飾品鑑定","u":"encyclopedia/metal/platinum-testing-methods.html"},
      {"t":"珠寶鑲嵌工藝種類","u":"encyclopedia/metal/jewelry-setting-techniques.html"},
      {"t":"復古古董珠寶判讀","u":"encyclopedia/metal/precious-metals-in-jewelry.html"},
      {"t":"金屬保養與修復","u":"encyclopedia/metal/precious-metal-buying-care.html"}
    ],
    "tools": [
      {"t":"家用簡易鑑定工具","u":"encyclopedia/tools/gemology-toolkit.html"},
      {"t":"實驗室專業儀器","u":"encyclopedia/tools/gem-microscope-guide.html"},
      {"t":"證書真偽查驗","u":"encyclopedia/tools/gem-labs-certificates.html"},
      {"t":"市面常見詐騙手段","u":"encyclopedia/tools/jewelry-scams.html"},
      {"t":"送檢流程與注意事項","u":"encyclopedia/tools/gem-identification-process.html"}
    ],
    "news": [
      {"t":"培育鑽與天然鑽觀察","u":"news/news-lab-grown-vs-natural-2026.html"},
      {"t":"彩寶入門收藏","u":"news/news-colored-gemstone-trend.html"},
      {"t":"黃金首飾佩戴","u":"news/news-gold-jewelry-wear-care.html"},
      {"t":"翡翠玉石避坑","u":"news/news-jade-jadeite-buying-avoid.html"},
      {"t":"送檢與證書自保","u":"news/news-gemstone-inspection-report.html"}
    ],
    "blog":[{"u":"blog-choosing-first-gemstone.html"},{"u":"blog-daily-jewelry-routine.html"},{"u":"blog-bigger-better-myth.html"},{"u":"blog-jewelry-handcraft-process.html"},{"u":"blog-gem-ethics-sustainability.html"}],
    "lab": [
      {"t":"寶石圖鑑資料庫","u":"lab/index.html#lab-sub-gemlib"},
      {"t":"光譜觀測模組","u":"lab/index.html#lab-sub-spectrum"},
      {"t":"寶石知識測驗","u":"lab/index.html#lab-sub-quiz"},
      {"t":"寶石對比比對工具","u":"lab/index.html#lab-sub-compare"},
      {"t":"珠寶時間軸瀏覽","u":"lab/index.html#lab-sub-timeline"}
    ]
  };

  var GROUPS = {
    "diamond": [
      {"label":"4C 與切工", "items":["encyclopedia/diamond/diamond-4c-overview.html","encyclopedia/diamond/carat-weight-carat-premium.html","encyclopedia/diamond/diamond-color-grading-d-z.html","encyclopedia/diamond/diamond-clarity-inclusions.html","encyclopedia/diamond/diamond-cut-brilliance-fire.html","encyclopedia/diamond/round-brilliant-57-facets.html","encyclopedia/diamond/eight-hearts-eight-arrows.html","encyclopedia/diamond/fancy-diamond-cuts.html"]},
      {"label":"培育合成與仿鑑別", "items":["encyclopedia/diamond/moissanite-vs-diamond.html","encyclopedia/diamond/cubic-zirconia-diamond-simulants.html","encyclopedia/diamond/lab-grown-vs-natural-diamond.html","encyclopedia/diamond/hpht-cvd-diamond-growth.html"]},
      {"label":"彩鑽與特徵", "items":["encyclopedia/diamond/diamond-fluorescence.html","encyclopedia/diamond/milky-brown-green-diamonds.html","encyclopedia/diamond/fancy-colored-diamond-origin.html","encyclopedia/diamond/red-chameleon-diamonds.html","encyclopedia/diamond/diamond-hardness-vs-toughness.html"]},
      {"label":"鑑定與證書", "items":["encyclopedia/diamond/gia-report-reading-guide.html","encyclopedia/diamond/diamond-tester-limits.html"]},
      {"label":"選購與保養", "items":["encyclopedia/diamond/secondhand-diamond-value.html","encyclopedia/diamond/diamond-jewelry-wear-care.html"]}
    ],
    "ruby-sapphire": [
      {"label":"總論與顏色", "items":["encyclopedia/ruby-sapphire/ruby-sapphire-overview.html","encyclopedia/ruby-sapphire/pigeon-blood-ruby.html","encyclopedia/ruby-sapphire/royal-blue-cornflower-blue-sapphire.html","encyclopedia/ruby-sapphire/padparadscha-sapphire.html","encyclopedia/ruby-sapphire/color-change-sapphire.html","encyclopedia/ruby-sapphire/sapphire-color-science.html"]},
      {"label":"星光與包裹體", "items":["encyclopedia/ruby-sapphire/asterism-star-ruby-sapphire.html","encyclopedia/ruby-sapphire/rutile-silk-inclusions.html","encyclopedia/ruby-sapphire/burmese-ruby-fluorescence.html","encyclopedia/ruby-sapphire/star-sapphire-catseye-corundum.html","encyclopedia/ruby-sapphire/corundum-hardness-inclusions.html"]},
      {"label":"產地", "items":["encyclopedia/ruby-sapphire/ruby-origins-myanmar-mozambique.html","encyclopedia/ruby-sapphire/sapphire-origins-kashmir-sri-lanka.html"]},
      {"label":"處理與合成", "items":["encyclopedia/ruby-sapphire/heat-treated-vs-unheated-corundum.html","encyclopedia/ruby-sapphire/glass-filled-ruby.html","encyclopedia/ruby-sapphire/synthetic-ruby-sapphire.html","encyclopedia/ruby-sapphire/ruby-heat-treatment-process.html","encyclopedia/ruby-sapphire/diffusion-treated-sapphire.html"]},
      {"label":"選購與名鑽", "items":["encyclopedia/ruby-sapphire/ruby-sapphire-buying-guide.html","encyclopedia/ruby-sapphire/famous-rubies-sapphires.html"]}
    ],
    "emerald": [
      {"label":"總論與產地", "items":["encyclopedia/emerald/emerald-overview.html","encyclopedia/emerald/colombian-emerald-muzo-chivor.html","encyclopedia/emerald/zambian-brazilian-emerald.html"]},
      {"label":"致色與淨度", "items":["encyclopedia/emerald/emerald-chromium-vanadium-color.html","encyclopedia/emerald/emerald-jardin-inclusions.html"]},
      {"label":"注油處理", "items":["encyclopedia/emerald/emerald-oiling-treatment.html"]},
      {"label":"綠柱石家族", "items":["encyclopedia/emerald/aquamarine-guide.html","encyclopedia/emerald/morganite-golden-beryl.html"]},
      {"label":"合成與選購", "items":["encyclopedia/emerald/synthetic-emerald.html","encyclopedia/emerald/emerald-buying-care-guide.html"]}
    ],
    "jade": [
      {"label":"總論與種水色", "items":["encyclopedia/jade/jadeite-nephrite-overview.html","encyclopedia/jade/jadeite-zhong-grades.html","encyclopedia/jade/jadeite-water-color-value.html","encyclopedia/jade/jadeite-abc-grades.html"]},
      {"label":"產地與玉質", "items":["encyclopedia/jade/myanmar-jadeite-mines.html","encyclopedia/jade/lavender-multicolor-jadeite.html","encyclopedia/jade/hetian-nephrite-jade.html","encyclopedia/jade/mutton-fat-white-jade.html","encyclopedia/jade/jade-origins-qinghai-russian-korean.html"]},
      {"label":"鑑定與仿品", "items":["encyclopedia/jade/jadeite-testing-methods.html","encyclopedia/jade/jadeite-simulants.html"]},
      {"label":"賭石與文化", "items":["encyclopedia/jade/jade-gambling-rough-stones.html","encyclopedia/jade/jade-culture-heritage.html"]},
      {"label":"選購與保養", "items":["encyclopedia/jade/jadeite-buying-guide.html","encyclopedia/jade/jade-bracelet-pendant-care.html"]}
    ],
    "organic": [
      {"label":"珍珠", "items":["encyclopedia/organic/pearl-overview.html","encyclopedia/organic/saltwater-vs-freshwater-pearls.html","encyclopedia/organic/natural-vs-cultured-pearls.html","encyclopedia/organic/pearl-grading-five-dimensions.html","encyclopedia/organic/pearl-simulants-treatments.html","encyclopedia/organic/tahitian-black-pearls.html","encyclopedia/organic/pearl-necklace-care-styling.html"]},
      {"label":"琥珀蜜蠟", "items":["encyclopedia/organic/amber-guide.html","encyclopedia/organic/honey-wax-amber.html","encyclopedia/organic/insect-inclusion-amber.html"]},
      {"label":"珊瑚與其他有機", "items":["encyclopedia/organic/red-coral-guide.html","encyclopedia/organic/ivory-bone-carving.html","encyclopedia/organic/hawksbill-shell-gems.html"]},
      {"label":"總論與保養", "items":["encyclopedia/organic/organic-gem-overview.html","encyclopedia/organic/organic-gem-care-guide.html"]}
    ],
    "gems": [
      {"label":"石英家族", "items":["encyclopedia/gems/amethyst-guide.html","encyclopedia/gems/citrine-smoky-quartz.html","encyclopedia/gems/chalcedony-agate-tigers-eye.html"]},
      {"label":"常見彩色寶石", "items":["encyclopedia/gems/garnet-guide.html","encyclopedia/gems/spinel-guide.html","encyclopedia/gems/peridot-guide.html","encyclopedia/gems/zircon-guide.html","encyclopedia/gems/topaz-guide.html","encyclopedia/gems/tourmaline-guide.html","encyclopedia/gems/turquoise-guide.html","encyclopedia/gems/moonstone-guide.html","encyclopedia/gems/opal-guide.html"]},
      {"label":"稀有寶石", "items":["encyclopedia/gems/tanzanite-iolite-tsavorite.html","encyclopedia/gems/watermelon-tourmaline-paraiba.html","encyclopedia/gems/tanzanite-guide.html","encyclopedia/gems/black-opal-fire-opal.html","encyclopedia/gems/catseye-alexandrite-chrysoberyl.html","encyclopedia/gems/spodumene-kunzite-hiddenite.html"]},
      {"label":"仿品與選購", "items":["encyclopedia/gems/synthetic-gems-imitations.html","encyclopedia/gems/colored-gem-buying-guide.html"]},
      {"label":"標本與色彩基礎", "items":["encyclopedia/gems/rough-gemstone-collecting-guide.html","encyclopedia/gems/colored-gem-color-basics.html"]}
    ],
    "metal": [
      {"label":"金屬總論與成色", "items":["encyclopedia/metal/gold-overview.html","encyclopedia/metal/silver-guide.html","encyclopedia/metal/platinum-palladium.html","encyclopedia/metal/karat-gold-purity-marks.html"]},
      {"label":"金屬鑑定", "items":["encyclopedia/metal/gold-testing-methods.html","encyclopedia/metal/silver-testing-methods.html","encyclopedia/metal/platinum-testing-methods.html"]},
      {"label":"持有與選購", "items":["encyclopedia/metal/precious-metal-investment.html","encyclopedia/metal/precious-metal-buying-care.html","encyclopedia/metal/precious-metals-in-jewelry.html","encyclopedia/metal/silver-tarnish-cleaning.html"]},
      {"label":"工藝與訂製", "items":["encyclopedia/metal/gold-plating-gold-filled-vermeil.html","encyclopedia/metal/jewelry-setting-techniques.html","encyclopedia/metal/jewelry-making-process.html","encyclopedia/metal/jewelry-design-process.html"]}
    ],
    "tools": [
      {"label":"鑑定儀器工具", "items":["encyclopedia/tools/10x-loupe-guide.html","encyclopedia/tools/refractometer-guide.html","encyclopedia/tools/specific-gravity-testing.html","encyclopedia/tools/polariscope-dichroscope.html","encyclopedia/tools/gem-microscope-guide.html","encyclopedia/tools/uv-lamp-fluorescence-testing.html","encyclopedia/tools/spectroscope-guide.html","encyclopedia/tools/diamond-tester-mohs-hardness.html","encyclopedia/tools/gemology-toolkit.html"]},
      {"label":"流程與證書", "items":["encyclopedia/tools/gem-identification-process.html","encyclopedia/tools/gem-labs-certificates.html"]},
      {"label":"防騙與自保", "items":["encyclopedia/tools/jewelry-scams.html","encyclopedia/tools/secondhand-jewelry-appraisal.html","encyclopedia/tools/buying-gemstones-checklist.html"]}
    ],
    "news": [
      {"label":"市場觀察", "items":["news/news-lab-grown-vs-natural-2026.html","news/news-colored-gemstone-trend.html"]},
      {"label":"佩戴保養", "items":["news/news-silver-necklace-wear-care.html","news/news-gold-jewelry-wear-care.html"]},
      {"label":"消費自保", "items":["news/news-jade-jadeite-buying-avoid.html","news/news-gemstone-inspection-report.html"]}
    ],"blog":[{"label":"選購觀點","items":["blog/blog-choosing-first-gemstone.html","blog/blog-budget-priorities.html","blog/blog-shop-online-vs-offline.html","blog/blog-ring-size-fit.html","blog/blog-birthstone-guide.html"]},{"label":"佩戴保養","items":["blog/blog-daily-jewelry-routine.html","blog/blog-jewelry-storage.html","blog/blog-pearl-silver-organic-care.html","blog/blog-jewelry-cleaning-home.html","blog/blog-watch-jewelry-overlap.html"]},{"label":"迷思破解","items":["blog/blog-bigger-better-myth.html","blog/blog-inclusion-means-fake.html","blog/blog-color-treatments-myth.html","blog/blog-certificate-equals-safe.html","blog/blog-synthetic-vs-natural.html"]},{"label":"生活文化與職人","items":["blog/blog-gem-color-story.html","blog/blog-jewelry-handcraft-process.html","blog/blog-gem-collection-beginner.html","blog/blog-jewelry-gift-occasion.html","blog/blog-gem-ethics-sustainability.html"]}]
  };

  var ICONS = {
    gem: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" aria-hidden="true"><path d="M6 3h12l4 6-10 12L2 9z"/><path d="M2 9h20M9 3l3 6 3-6M12 9l-4.5 12M12 9l4.5 12" stroke-linecap="round" stroke-linejoin="round"/></svg>',
    search: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><circle cx="11" cy="11" r="7"/><path d="M21 21l-4.3-4.3" stroke-linecap="round"/></svg>',
    sun: '<svg class="fr-tg-sun" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><circle cx="12" cy="12" r="4.5"/><path d="M12 2v2.5M12 19.5V22M4.9 4.9l1.8 1.8M17.3 17.3l1.8 1.8M2 12h2.5M19.5 12H22M4.9 19.1l1.8-1.8M17.3 6.7l1.8-1.8" stroke-linecap="round"/></svg>',
    moon: '<svg class="fr-tg-moon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><path d="M21 12.8A9 9 0 1 1 11.2 3 7 7 0 0 0 21 12.8z" stroke-linecap="round" stroke-linejoin="round"/></svg>',
    menu: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><path d="M4 6h16M4 12h16M4 18h16" stroke-linecap="round"/></svg>',
    close: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><path d="M6 6l12 12M18 6L6 18" stroke-linecap="round"/></svg>',
    chev: '<svg class="fr-chev" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" aria-hidden="true"><path d="M6 9l6 6 6-6" stroke-linecap="round" stroke-linejoin="round"/></svg>',
    home: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" aria-hidden="true"><path d="M3 11l9-8 9 8M5 9.5V21h5v-6h4v6h5V9.5" stroke-linecap="round" stroke-linejoin="round"/></svg>',
    flask: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" aria-hidden="true"><path d="M10 3h4M11 3v5l6.5 10.4A1.6 1.6 0 0 1 16.2 21H7.8a1.6 1.6 0 0 1-1.3-2.6L13 8" stroke-linecap="round" stroke-linejoin="round"/><path d="M7.5 15h9" stroke-linecap="round"/></svg>',
    art: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" aria-hidden="true"><rect x="3" y="4" width="18" height="14" rx="1.5"/><circle cx="9" cy="9.5" r="1.6"/><path d="M4.5 16.5l4.5-4.5 3 3 3.5-3.5L19 16.5" stroke-linecap="round" stroke-linejoin="round"/></svg>',
    arrowUp: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" aria-hidden="true"><path d="M12 19V5M5 12l7-7 7 7" stroke-linecap="round" stroke-linejoin="round"/></svg>',
    shield: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" aria-hidden="true"><path d="M12 3l8 3v6c0 5-3.4 8-8 9-4.6-1-8-4-8-9V6z" stroke-linejoin="round"/><path d="M9 12l2 2 4-4" stroke-linecap="round" stroke-linejoin="round"/></svg>',
    book: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" aria-hidden="true"><path d="M4 5.5A2.5 2.5 0 0 1 6.5 3H20v15H6.5A2.5 2.5 0 0 0 4 20.5z" stroke-linejoin="round"/><path d="M4 20.5A2.5 2.5 0 0 1 6.5 18H20v3H6.5" stroke-linejoin="round"/></svg>',
    compass: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" aria-hidden="true"><circle cx="12" cy="12" r="9"/><path d="M15.5 8.5l-2 5-5 2 2-5z" stroke-linejoin="round"/></svg>'
  };

  function esc(s) {
    return String(s == null ? '' : s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
  }
  function catById(id) {
    for (var i = 0; i < NAV_DATA.length; i++) if (NAV_DATA[i].id === id) return NAV_DATA[i];
    return null;
  }

  /* ---------- 路徑 → 標題／分類 ---------- */
  var TITLE_BY_URL = {};
  var CAT_BY_URL = {};
  NAV_DATA.forEach(function (c) {
    c.articles.forEach(function (a) { TITLE_BY_URL[a.u] = a.t; CAT_BY_URL[a.u] = c.id; });
  });

  /* ---------- 主題 ---------- */
  function applyTheme(t) { document.documentElement.setAttribute('data-theme', t); }
  function savedTheme() { try { return localStorage.getItem('gem-theme'); } catch (e) { return null; } }
  (function initTheme() {
    var t = savedTheme();
    if (t !== 'light' && t !== 'dark') {
      var h = new Date().getHours();
      t = 'light';
      void h;
    }
    applyTheme(t);
  })();
  function toggleTheme() {
    var cur = document.documentElement.getAttribute('data-theme') === 'dark' ? 'light' : 'dark';
    applyTheme(cur);
    try { localStorage.setItem('gem-theme', cur); } catch (e) {}
  }

  /* ---------- 檢索 ---------- */
  var searchIndex = null, searchIndexLoading = false;
  function loadSearchIndex(cb) {
    if (searchIndex) { cb && cb(); return; }
    if (searchIndexLoading) return;
    searchIndexLoading = true;
    var s = document.createElement('script');
    s.src = BASE + 'assets/js/search-index.js';
    s.onload = function () { searchIndex = window.SEARCH_INDEX || []; cb && cb(); };
    s.onerror = function () { searchIndex = []; cb && cb(); };
    document.head.appendChild(s);
  }
  function doSearch(q, limit) {
    q = (q || '').trim().toLowerCase();
    if (!q || !searchIndex) return [];
    var out = [];
    for (var i = 0; i < searchIndex.length; i++) {
      var it = searchIndex[i];
      var hay = ((it.title || '') + ' ' + (it.category || '') + ' ' + (it.excerpt || '') + ' ' + (it.keywords || '')).toLowerCase();
      if (hay.indexOf(q) !== -1) { out.push(it); if (limit && out.length >= limit) break; }
    }
    return out;
  }
  function searchUrl(q) { return BASE + 'search.html?q=' + encodeURIComponent(q); }
  function renderDrop(drop, q) {
    if (!q) { drop.classList.remove('open'); return; }
    var items = doSearch(q, 8), html = '';
    if (!items.length) {
      html = '<div class="fr-sd-empty">找不到「' + esc(q) + '」相關內容，換個關鍵字試試。</div>';
    } else {
      items.forEach(function (it) {
        html += '<a class="fr-sd-item" href="' + esc(BASE + it.url) + '"><span class="fr-sd-t">' + esc(it.title) + '</span>' +
          '<span class="fr-sd-m">' + esc(it.category || '') + '</span></a>';
      });
      html += '<a class="fr-sd-all" href="' + esc(searchUrl(q)) + '">查看全部搜尋結果 →</a>';
    }
    drop.innerHTML = html;
    drop.classList.add('open');
  }
  function bindSearch(input, drop, goBtn) {
    if (!input) return;
    var t = null;
    input.addEventListener('input', function () {
      clearTimeout(t);
      t = setTimeout(function () { loadSearchIndex(function () { renderDrop(drop, input.value); }); }, 120);
    });
    input.addEventListener('focus', function () { if (input.value) renderDrop(drop, input.value); });
    input.addEventListener('keydown', function (e) {
      if (e.key === 'Enter') { e.preventDefault(); if (input.value.trim()) window.location.href = searchUrl(input.value.trim()); }
      if (e.key === 'Escape') drop.classList.remove('open');
    });
    if (goBtn) goBtn.addEventListener('click', function () { if (input.value.trim()) window.location.href = searchUrl(input.value.trim()); });
    document.addEventListener('click', function (e) {
      if (!drop.contains(e.target) && e.target !== input) drop.classList.remove('open');
    });
  }

  /* ---------- Header ---------- */
  function megaCols(id) {
    var groups = GROUPS[id] || [];
    if (groups.length) {
      var h = '';
      groups.forEach(function (g) {
        var links = '';
        g.items.forEach(function (u) {
          if (TITLE_BY_URL[u]) links += '<a href="' + esc(BASE + u) + '"><i>·</i><span>' + esc(TITLE_BY_URL[u]) + '</span></a>';
        });
        if (links) h += '<div class="fr-mega-col"><h4>' + esc(g.label) + '</h4>' + links + '</div>';
      });
      return h;
    }
    var subs = SUB_NAV[id] || [], h2 = '<div class="fr-mega-col"><h4>主題</h4>';
    subs.forEach(function (s, k) {
      h2 += '<a href="' + esc(BASE + s.u) + '"><i>' + (k + 1) + '</i><span>' + esc(s.t || s.u) + '</span></a>';
    });
    return h2 + '</div>';
  }

  /* 八大百科欄目整合成單一「寶石百科」megamenu（5 大類分組） */
  var MEGA_GROUPS = [
    { label: '鑽石', ids: ['diamond'] },
    { label: '有色寶石', ids: ['ruby-sapphire', 'emerald', 'gems'] },
    { label: '玉石', ids: ['jade'] },
    { label: '有機寶石', ids: ['organic'] },
    { label: '貴金屬與鑑定', ids: ['metal', 'tools'] }
  ];
  var CAT_BY_ID = {};
  NAV_DATA.forEach(function (c) { CAT_BY_ID[c.id] = c; });

  function megaMaster() {
    var total = 0, cats = 0, html = '';
    MEGA_GROUPS.forEach(function (g) {
      var inner = '', cnt = 0;
      g.ids.forEach(function (id) {
        var c = CAT_BY_ID[id];
        if (!c) return;
        var arts = c.articles || [], n = arts.length;
        cnt += n; cats += 1;
        inner += '<a class="fr-mg-cat" href="' + esc(BASE + 'index.html#' + id) + '"><b>' + esc(c.zh) + '</b><em>' + n + '</em></a>';
        arts.slice(0, 4).forEach(function (a) {
          inner += '<a class="fr-mg-link" href="' + esc(BASE + a.u) + '">' + esc(a.t) + '</a>';
        });
      });
      total += cnt;
      html += '<div class="fr-mg"><h4>' + esc(g.label) + '<span>' + cnt + ' 篇</span></h4>' + inner + '</div>';
    });
    return '<div class="fr-nav-item fr-nav-master" data-cat="all">' +
      '<button class="fr-nav-link" type="button" aria-expanded="false" aria-haspopup="true">寶石百科' + ICONS.chev + '</button>' +
      '<div class="fr-mega fr-mega-xl" role="menu">' +
        '<div class="fr-mega-head">' +
          '<a class="fr-mh-t" href="' + esc(BASE + 'encyclopedia/index.html') + '">寶石百科</a>' +
          '<span class="fr-mh-en">Encyclopedia</span>' +
          '<span class="fr-mh-desc">5 大類 · ' + cats + ' 個知識欄目 · ' + total + ' 篇結構化文章</span>' +
        '</div>' +
        '<div class="fr-mega-groups">' + html + '</div>' +
        '<div class="fr-mega-foot"><a href="' + esc(BASE + 'encyclopedia/index.html') + '">進入百科總覽 →</a>' +
          '<span>GIA · IGS · Gem-A 的知識，翻成台灣讀者看懂的白話</span></div>' +
      '</div></div>';
  }

  function megaItem(c) {
    var count = (c.articles || []).length;
    return '<div class="fr-nav-item" data-cat="' + esc(c.id) + '">' +
      '<button class="fr-nav-link" type="button" aria-expanded="false" aria-haspopup="true">' + esc(c.zh) + ICONS.chev + '</button>' +
      '<div class="fr-mega" role="menu">' +
        '<div class="fr-mega-head">' +
          '<a class="fr-mh-t" href="' + esc(BASE + 'index.html#' + c.id) + '">' + esc(c.zh) + '</a>' +
          '<span class="fr-mh-en">' + esc(c.en) + '</span>' +
          '<span class="fr-mh-desc">' + esc(c.desc || '') + '</span>' +
        '</div>' +
        '<div class="fr-mega-cols">' + megaCols(c.id) + '</div>' +
        '<div class="fr-mega-foot"><a href="' + esc(BASE + 'index.html#' + c.id) + '">查看全部 ' + count + ' 篇 →</a>' +
          '<span>' + esc(c.en) + ' · ' + count + ' articles</span></div>' +
      '</div></div>';
  }

  function buildHeader() {
    var header = document.querySelector('.site-header');
    if (!header) {
      header = document.createElement('header');
      header.className = 'site-header';
      document.body.insertBefore(header, document.body.firstChild);
    }
    var navHtml = megaMaster();
    NAV_DATA.forEach(function (c) {
      /* 八個百科欄目已收進「寶石百科」mega，其餘（新聞、部落格）獨立成項 */
      if (c.id === 'news' || c.id === 'blog') navHtml += megaItem(c);
    });

    var isTop = (CURRENT_PAGE === 'index.html' || CURRENT_PAGE === '');
    header.className = 'site-header fr-header';
    header.innerHTML =
      '<div class="fr-bar">' +
        '<button class="fr-iconbtn fr-burger" type="button" aria-label="開啟選單" aria-expanded="false">' + ICONS.menu + '</button>' +
        '<a class="fr-brand" href="' + esc(BASE + 'index.html') + '" aria-label="fufuloo 富富鹿 首頁">' +
          '<span class="fr-brand-mark">' + ICONS.gem + '</span>' +
          '<span class="fr-brand-txt"><b>fufuloo 富富鹿</b><small>世界玉石珠寶網 · 鑑定百科</small></span>' +
        '</a>' +
        '<div class="fr-bar-mid">' +
          '<div class="fr-search">' +
            '<span class="fr-search-ico">' + ICONS.search + '</span>' +
            '<input type="search" placeholder="搜尋寶石、玉石、證書、保養…" aria-label="全站全文檢索" autocomplete="off">' +
            '<span class="fr-search-kbd">⌘K</span>' +
            '<div class="fr-search-drop" role="listbox"></div>' +
          '</div>' +
          '<button class="fr-iconbtn fr-tg" type="button" aria-label="切換深色／淺色">' + ICONS.sun + ICONS.moon + '</button>' +
        '</div>' +
      '</div>' +
      '<div class="fr-navwrap"><nav class="fr-nav" aria-label="分類導覽">' + navHtml +
        '<div class="fr-nav-end">' +
          '<a href="' + esc(BASE + 'lab/index.html') + '">鑑定實驗室</a>' +
          '<a href="' + esc(BASE + 'artassessment/index.html') + '">藝術品鑑定</a>' +
          '<a class="fr-cta" href="' + esc(BASE + 'blog/index.html') + '">最新文章</a>' +
        '</div>' +
      '</nav></div>';

    /* 目前欄目高亮 */
    if (CURRENT_CAT) {
      header.querySelectorAll('.fr-nav-item').forEach(function (item) {
        if (item.getAttribute('data-cat') === CURRENT_CAT) {
          item.classList.add('is-active');
          var a = item.querySelector('.fr-nav-link');
          /* 若當前頁就是分類文章，直接讓標題可點回分類首頁 */
          a.setAttribute('aria-current', 'true');
        }
      });
      /* 八大百科分類頁 → 高亮「寶石百科」這個總項 */
      if (CAT_BY_ID[CURRENT_CAT]) {
        var master = header.querySelector('.fr-nav-master');
        if (master) {
          master.classList.add('is-active');
          master.querySelector('.fr-nav-link').setAttribute('aria-current', 'true');
        }
      }
    }

    /* megamenu 開合（hover + 鍵盤 + 點擊） */
    var openTimer = null;
    function closeAll(except) {
      header.querySelectorAll('.fr-nav-item.is-open').forEach(function (it) {
        if (it !== except) {
          it.classList.remove('is-open');
          var b = it.querySelector('.fr-nav-link');
          if (b) b.setAttribute('aria-expanded', 'false');
        }
      });
    }
    header.querySelectorAll('.fr-nav-item').forEach(function (item) {
      var btn = item.querySelector('.fr-nav-link');
      function open() {
        clearTimeout(openTimer);
        closeAll(item);
        item.classList.add('is-open');
        btn.setAttribute('aria-expanded', 'true');
        var mega = item.querySelector('.fr-mega');
        if (mega) {
          mega.style.left = '0px';
          var r = mega.getBoundingClientRect();
          if (r.right > window.innerWidth - 16) {
            mega.style.left = 'auto';
            mega.style.right = '0px';
          } else {
            mega.style.right = 'auto';
          }
        }
      }
      item.addEventListener('mouseenter', open);
      item.addEventListener('mouseleave', function () {
        openTimer = setTimeout(function () {
          item.classList.remove('is-open');
          btn.setAttribute('aria-expanded', 'false');
        }, 140);
      });
      btn.addEventListener('click', function (e) {
        e.preventDefault();
        if (item.classList.contains('is-open')) {
          item.classList.remove('is-open');
          btn.setAttribute('aria-expanded', 'false');
        } else open();
      });
      item.addEventListener('focusin', open);
      item.addEventListener('keydown', function (e) {
        if (e.key === 'Escape') {
          item.classList.remove('is-open');
          btn.setAttribute('aria-expanded', 'false');
          btn.focus();
        }
      });
    });

    /* 搜尋 */
    var input = header.querySelector('.fr-search input');
    var drop = header.querySelector('.fr-search-drop');
    bindSearch(input, drop, null);

    /* ⌘K / Ctrl+K */
    document.addEventListener('keydown', function (e) {
      if ((e.metaKey || e.ctrlKey) && (e.key === 'k' || e.key === 'K')) {
        e.preventDefault();
        input && input.focus();
      }
    });

    /* 主題 */
    var tg = header.querySelector('.fr-tg');
    if (tg) tg.addEventListener('click', toggleTheme);

    /* burger */
    var burger = header.querySelector('.fr-burger');
    if (burger) burger.addEventListener('click', openDrawer);

    /* sticky 陰影 */
    var onScroll = function () {
      if (window.scrollY > 8) header.classList.add('is-stuck');
      else header.classList.remove('is-stuck');
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();
    void isTop;
  }

  /* ---------- Sidebar ---------- */
  function sideLink(u) {
    var t = TITLE_BY_URL[u] || u;
    var cur = (u === CURRENT_PAGE) ? ' class="current"' : '';
    return '<li><a href="' + esc(BASE + u) + '"' + cur + '>' + esc(t) + '</a></li>';
  }

  function sideTree() {
    var html = '';
    NAV_DATA.forEach(function (c) {
      if (c.id === 'lab') return;
      var groups = GROUPS[c.id] || [];
      var body = '';
      if (groups.length) {
        var grouped = {};
        groups.forEach(function (g) {
          var lis = '';
          g.items.forEach(function (u) { if (TITLE_BY_URL[u]) { lis += sideLink(u); grouped[u] = true; } });
          if (lis) body += '<div class="fr-sg-label">' + esc(g.label) + '</div><ul>' + lis + '</ul>';
        });
        var rest = '';
        c.articles.forEach(function (a) { if (!grouped[a.u]) rest += sideLink(a.u); });
        if (rest) body += '<div class="fr-sg-label">其他主題</div><ul>' + rest + '</ul>';
      } else {
        var flat = '';
        c.articles.forEach(function (a) { flat += sideLink(a.u); });
        body = '<ul>' + flat + '</ul>';
      }
      var isOpen = (c.id === CURRENT_CAT);
      html += '<div class="fr-sgroup' + (isOpen ? ' is-open' : '') + '" data-cat="' + esc(c.id) + '">' +
        '<button class="fr-sgroup-head" type="button" aria-expanded="' + (isOpen ? 'true' : 'false') + '">' +
          '<span class="fr-sg-t"><b>' + esc(c.zh) + '</b><em>' + esc(c.en) + '</em></span>' +
          '<span class="fr-sg-cnt">' + (c.articles || []).length + '</span>' + ICONS.chev +
        '</button>' +
        '<div class="fr-sgroup-body">' + body + '</div></div>';
    });
    return html;
  }

  function sideBrand() {
    return '<div class="fr-side-brand"><span class="fr-brand-mark">' + ICONS.gem + '</span>' +
      '<span><b>fufuloo 富富鹿</b><small>寶石玉石鑑定百科</small></span></div>';
  }

  function sideQuick() {
    return '<div class="fr-side-quick">' +
      '<a href="' + esc(BASE + 'index.html') + '">' + ICONS.home + '首頁</a>' +
      '<a href="' + esc(BASE + 'search.html') + '">' + ICONS.search + '全文檢索</a>' +
      '<a href="' + esc(BASE + 'blog/index.html') + '">' + ICONS.book + '最新文章</a>' +
      '<a href="' + esc(BASE + 'lab/index.html') + '">' + ICONS.flask + '鑑定實驗室</a>' +
      '</div>';
  }

  function bindCollapse(root) {
    if (!root) return;
    root.querySelectorAll('.fr-sgroup-head').forEach(function (head) {
      head.addEventListener('click', function () {
        var g = head.parentNode;
        var open = g.classList.toggle('is-open');
        head.setAttribute('aria-expanded', open ? 'true' : 'false');
      });
    });
  }

  function buildSidebar() {
    var aside = document.querySelector('.sidebar');
    if (!aside) return;
    aside.className = 'sidebar';
    aside.innerHTML =
      '<div class="fr-side">' +
        '<div class="fr-side-card">' + sideBrand() + sideQuick() + '</div>' +
        '<div class="fr-side-card"><div class="fr-side-tree">' + sideTree() + '</div></div>' +
        '<div class="fr-side-note">' + esc(SITE.tagline) +
          '<br><br><a href="' + esc(BASE + 'blog/index.html') + '">→ 每日新文章</a>' +
        '</div>' +
      '</div>';
    bindCollapse(aside);
    /* 當前項自動滾入視野 */
    var cur = aside.querySelector('.fr-sgroup-body a.current');
    if (cur && cur.scrollIntoView) {
      try { cur.scrollIntoView({ block: 'nearest' }); } catch (e) {}
    }
  }

  /* ---------- 行動抽屜 ---------- */
  var drawer = null;
  function buildDrawer() {
    drawer = document.createElement('div');
    drawer.className = 'fr-drawer';
    drawer.setAttribute('role', 'dialog');
    drawer.setAttribute('aria-label', '行動版導覽');
    var nav = '';
    NAV_DATA.forEach(function (c) {
      nav += '<a href="' + esc(BASE + 'index.html#' + c.id) + '">' + esc(c.zh) +
        '<span class="cnt">' + (c.articles || []).length + '</span></a>';
    });
    drawer.innerHTML =
      '<div class="fr-drawer-head"><span class="fr-brand-mark">' + ICONS.gem + '</span><b>fufuloo 富富鹿</b>' +
        '<button class="fr-iconbtn fr-drawer-close" type="button" aria-label="關閉選單">' + ICONS.close + '</button></div>' +
      '<div class="fr-drawer-body">' +
        '<div class="fr-dnav">' +
          '<a href="' + esc(BASE + 'index.html') + '">首頁</a>' +
          '<a href="' + esc(BASE + 'blog/index.html') + '">最新文章</a>' +
          '<a href="' + esc(BASE + 'lab/index.html') + '">鑑定實驗室</a>' +
          '<a href="' + esc(BASE + 'artassessment/index.html') + '">藝術品鑑定</a>' +
          '<a href="' + esc(BASE + 'search.html') + '">全文檢索</a>' +
        '</div>' +
        '<div style="height:14px"></div><div class="fr-sg-label" style="padding-left:10px">八大欄目</div>' +
        '<div class="fr-dnav">' + nav + '</div>' +
      '</div>';
    document.body.appendChild(drawer);
    var mask = document.createElement('div');
    mask.className = 'fr-mask';
    document.body.appendChild(mask);
    mask.addEventListener('click', closeDrawer);
    drawer.querySelector('.fr-drawer-close').addEventListener('click', closeDrawer);
    drawer.addEventListener('keydown', function (e) { if (e.key === 'Escape') closeDrawer(); });
  }
  function openDrawer() {
    if (!drawer) buildDrawer();
    drawer.classList.add('open');
    document.body.classList.add('nav-open');
    document.querySelector('.fr-mask').classList.add('show');
    var b = document.querySelector('.fr-burger');
    if (b) b.setAttribute('aria-expanded', 'true');
  }
  function closeDrawer() {
    if (drawer) drawer.classList.remove('open');
    document.body.classList.remove('nav-open');
    var m = document.querySelector('.fr-mask');
    if (m) m.classList.remove('show');
    var b = document.querySelector('.fr-burger');
    if (b) b.setAttribute('aria-expanded', 'false');
  }
  document.addEventListener('keydown', function (e) { if (e.key === 'Escape') closeDrawer(); });

  /* ---------- Footer（四欄內鏈矩陣） ---------- */
  function buildFooter() {
    var footer = document.querySelector('.site-footer');
    if (!footer) return;
    var catLinks = NAV_DATA.slice(0, 10).map(function (c) {
      return '<li><a href="' + esc(BASE + 'index.html#' + c.id) + '">' + esc(c.zh) + '（' + (c.articles || []).length + '）</a></li>';
    }).join('');

    var picks = ['encyclopedia/tools/buying-gemstones-checklist.html',
      'encyclopedia/tools/jewelry-scams.html',
      'encyclopedia/tools/gem-labs-certificates.html',
      'encyclopedia/jade/jadeite-abc-grades.html',
      'encyclopedia/diamond/diamond-4c-overview.html',
      'encyclopedia/metal/karat-gold-purity-marks.html'];
    var pickLinks = picks.filter(function (u) { return TITLE_BY_URL[u]; }).map(function (u) {
      return '<li><a href="' + esc(BASE + u) + '">' + esc(TITLE_BY_URL[u]) + '</a></li>';
    }).join('');

    footer.innerHTML =
      '<div class="fr-footer">' +
        '<div class="fr-footer-grid">' +
          '<div class="fr-f-brand">' +
            '<span class="fr-brand-mark">' + ICONS.gem + '</span>' +
            '<h3>fufuloo 富富鹿</h3>' +
            '<p>世界玉石珠寶網 · 寶石鑑定白話百科。把 GIA、IGS、Gem-A 的世界級知識，翻成台灣讀者看得懂的日常語言，從選購、鑑定到保養與防騙。</p>' +
            '<div class="fr-f-contact">' +
              '<span>規劃設計開發：<b>舒安境</b></span>' +
              '<span>Line：<b>331.today</b>　·　📱 <b>0968-222201</b></span>' +
            '</div>' +
            '<div class="fr-f-tags">' +
              '<a href="' + esc(BASE + 'blog/index.html') + '">每日新文章</a>' +
              '<a href="' + esc(BASE + 'rss.xml') + '">RSS 訂閱</a>' +
              '<a href="' + esc(BASE + 'sitemap.xml') + '">網站地圖</a>' +
            '</div>' +
          '</div>' +
          '<div class="fr-f-col"><h4>八大欄目</h4><ul>' + catLinks + '</ul></div>' +
          '<div class="fr-f-col"><h4>新手必讀</h4><ul>' + pickLinks + '</ul></div>' +
          '<div class="fr-f-col fr-f-sub"><h4>追蹤與聯絡</h4>' +
            '<p>想收到新文章與市場觀察？訂閱 RSS 最直接，或直接用 Line 問我們。</p>' +
            '<div class="fr-f-form">' +
              '<input type="email" placeholder="your@email" aria-label="電子郵件" id="fr-sub-mail">' +
              '<button type="button" id="fr-sub-go">訂閱</button>' +
            '</div>' +
            '<p style="margin-top:8px;font-size:11.5px">送出後會開啟您的郵件軟體，寄到 fufuloo 訂閱信箱。</p>' +
          '</div>' +
        '</div>' +
        '<div class="fr-footer-bar">' +
          '<span>' + esc(SITE.copyright) + '</span>' +
          '<div class="fr-f-links">' +
            '<a href="' + esc(BASE + 'index.html') + '">首頁</a>' +
            '<a href="' + esc(BASE + 'blog/index.html') + '">文章</a>' +
            '<a href="' + esc(BASE + 'lab/index.html') + '">實驗室</a>' +
            '<a href="' + esc(BASE + 'artassessment/index.html') + '">藝術品鑑定</a>' +
            '<a href="' + esc(BASE + 'sitemap.xml') + '">Sitemap</a>' +
          '</div>' +
        '</div>' +
      '</div>';

    var go = footer.querySelector('#fr-sub-go');
    if (go) go.addEventListener('click', function () {
      var m = footer.querySelector('#fr-sub-mail');
      var v = (m && m.value || '').trim();
      if (!v || v.indexOf('@') < 0) { if (m) m.focus(); return; }
      window.location.href = 'mailto:service@fufuloo.com?subject=' + encodeURIComponent('訂閱 fufuloo 新文章') +
        '&body=' + encodeURIComponent('我想訂閱新文章通知，我的信箱：' + v);
    });
  }

  /* ---------- 麵包屑（自動生成 + BreadcrumbList） ---------- */
  function crumbItems() {
    var items = [{ t: '首頁', u: BASE }];
    var cat = catById(CURRENT_CAT);
    if (cat) items.push({ t: cat.zh, u: BASE + 'index.html#' + cat.id });
    if (CURRENT_PAGE === 'index.html' || CURRENT_PAGE === '') return items;
    var title = TITLE_BY_URL[CURRENT_PAGE];
    if (!title) {
      var h1 = document.querySelector('#main h1, h1');
      title = h1 ? h1.textContent.trim() : (document.title || '').split('｜')[0].split('|')[0].trim();
    }
    if (!title) title = '內容';
    items.push({ t: title, u: null });
    return items;
  }

  function buildBreadcrumb() {
    if (CURRENT_PAGE === 'index.html' || CURRENT_PAGE === '') return;
    var main = document.getElementById('main');
    if (!main) return;
    var items = crumbItems();
    if (items.length < 2) return;
    var nav = main.querySelector('.breadcrumb');
    if (!nav) {
      nav = document.createElement('nav');
      nav.className = 'breadcrumb';
      main.insertBefore(nav, main.firstChild);
    }
    nav.setAttribute('aria-label', '麵包屑導覽');
    var html = '';
    items.forEach(function (it, i) {
      if (i) html += '<span class="sep" aria-hidden="true">›</span>';
      if (it.u) html += '<a href="' + esc(it.u) + '">' + (i === 0 ? ICONS.home : '') + esc(it.t) + '</a>';
      else html += '<span class="cur" aria-current="page">' + esc(it.t) + '</span>';
    });
    nav.innerHTML = html;

    var ld = {
      '@context': 'https://schema.org', '@type': 'BreadcrumbList',
      itemListElement: items.map(function (it, i) {
        var o = { '@type': 'ListItem', position: i + 1, name: it.t };
        if (it.u) o.item = 'https://fufuloo.com/' + it.u.replace(/^\.\//, '').replace(/index\.html$/, '').replace(/index\.html#/, '#');
        return o;
      })
    };
    var s = document.createElement('script');
    s.type = 'application/ld+json';
    s.textContent = JSON.stringify(ld);
    document.head.appendChild(s);
  }

  /* ---------- 相關文章（文章頁底部） ---------- */
  function buildRelated() {
    var art = document.querySelector('#main article, #main .article');
    if (!art || !CURRENT_PAGE || CURRENT_PAGE === 'index.html') return;
    var catId = CAT_BY_URL[CURRENT_PAGE] || CURRENT_CAT;
    var cat = catById(catId);
    if (!cat) return;
    var list = cat.articles.filter(function (a) { return a.u !== CURRENT_PAGE; }).slice(0, 4);
    if (list.length < 2) return;
    var box = document.createElement('section');
    box.className = 'fr-artfoot';
    var h = '<h2>繼續讀：' + esc(cat.zh) + '相關主題</h2><div class="fr-related">';
    list.forEach(function (a) {
      h += '<a href="' + esc(BASE + a.u) + '"><span>' + esc(cat.zh) + '</span><b>' + esc(a.t) + '</b></a>';
    });
    h += '</div>';
    box.innerHTML = h;
    art.appendChild(box);
  }

  /* ---------- 閱讀進度 + 回到頂端 ---------- */
  function buildProgress() {
    var bar = document.createElement('div');
    bar.className = 'fr-progress';
    document.body.appendChild(bar);
    var top = document.createElement('button');
    top.className = 'fr-top';
    top.type = 'button';
    top.setAttribute('aria-label', '回到頂端');
    top.innerHTML = ICONS.arrowUp;
    document.body.appendChild(top);
    top.addEventListener('click', function () { window.scrollTo({ top: 0, behavior: 'smooth' }); });

    var hasArticle = !!document.querySelector('#main article, #main .article');
    function onScroll() {
      var h = document.documentElement.scrollHeight - window.innerHeight;
      var p = h > 0 ? (window.scrollY / h) * 100 : 0;
      bar.style.width = (hasArticle ? Math.min(p, 100) : Math.min(p, 100)) + '%';
      if (window.scrollY > 520) top.classList.add('show');
      else top.classList.remove('show');
    }
    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();
  }

  /* ---------- 圖片防呆：缺圖不破版、延遲解碼 ---------- */
  function hardenImages() {
    var imgs = document.querySelectorAll('#main img, .fr-post img, .fr-cat img');
    for (var i = 0; i < imgs.length; i++) {
      var im = imgs[i];
      if (!im.getAttribute('loading')) im.setAttribute('loading', 'lazy');
      if (!im.getAttribute('decoding')) im.setAttribute('decoding', 'async');
      im.addEventListener('error', function () {
        this.style.visibility = 'hidden';
        var p = this.parentNode;
        if (p) p.style.background = 'linear-gradient(135deg,#1a4a33,#0d2419)';
      });
    }
  }

  /* ---------- 啟動 ---------- */
  function init() {
    buildHeader();
    buildSidebar();
    buildFooter();
    buildBreadcrumb();
    buildRelated();
    buildProgress();
    hardenImages();
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init);
  else init();
})();
