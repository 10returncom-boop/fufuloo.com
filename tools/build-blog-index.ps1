# 由 tools/posts.json 重建 blog/index.html（可重複執行，維持既有 slug 不變）
param([switch]$Quiet)

$root  = 'D:\_____325WWW______21站\fufuloo.com'
$json  = Join-Path $root 'tools\posts.json'
if (-not (Test-Path -LiteralPath $json)) { & (Join-Path $root 'tools\scan-posts.ps1') | Out-Null }
$posts = Get-Content -LiteralPath $json -Raw -Encoding UTF8 | ConvertFrom-Json

$blogs = @($posts | Where-Object { $_.dir -eq 'blog' })
$news  = @($posts | Where-Object { $_.dir -eq 'news' })

function HT($s) { $s -replace '&','&amp;' -replace '<','&lt;' -replace '>','&gt;' -replace '"','&quot;' }
function Rel($img) { $img }
function DT($d) { if ($d) { $d } else { '' } }
function DayNo($d) { if ($d -match '^\d{4}-(\d{2})-(\d{2})$') { "$($Matches[1]).$($Matches[2])" } else { '' } }

# ---- 頭條 3 篇（大卡）
$top = $blogs | Select-Object -First 3
$topHtml = ''
foreach ($p in $top) {
  $topHtml += @"
      <a class="fr-post" href="$($p.slug).html">
        <div class="fr-post-img"><img src="$(Rel $p.img)" alt="$(HT $p.alt)" width="800" height="500" loading="lazy"><span class="fr-post-tag">$(HT $p.tag)</span></div>
        <div class="fr-post-body">
          <span class="fr-post-meta">$(DT $p.date) ｜ 閱讀約 $(DT $p.read) 分鐘</span>
          <h3>$(HT $p.title)</h3>
          <p>$(HT $p.desc)</p>
          <span class="fr-post-more">閱讀全文 →</span>
        </div>
      </a>

"@
}

# ---- 按月分組時間線
$groups = $blogs | Group-Object { if ($_.date) { $_.date.Substring(0,7) } else { '未標日期' } } |
  Sort-Object Name -Descending
$listHtml = ''
foreach ($g in $groups) {
  $label = $g.Name
  if ($label -match '^(\d{4})-(\d{2})$') { $label = "$($Matches[1]) 年 $([int]$Matches[2]) 月" }
  $listHtml += "    <h3 class=""fr-mg-month"">$label<span>$($g.Count) 篇</span></h3>`n    <div class=""fr-timeline"">`n"
  foreach ($p in ($g.Group | Sort-Object date -Descending)) {
    $listHtml += @"
      <a class="fr-tl-item" href="$($p.slug).html">
        <span class="fr-tl-date"><b>$(DayNo $p.date)</b>$(DT $p.read) 分鐘</span>
        <span class="fr-tl-main"><h3><span class="fr-tl-tag">$(HT $p.tag)</span>$(HT $p.title)</h3><p>$(HT $p.desc)</p></span>
      </a>

"@
  }
  $listHtml += "    </div>`n"
}

# ---- 市場觀察（news）
$newsHtml = ''
foreach ($p in $news) {
  $newsHtml += @"
      <a class="fr-post" href="../news/$($p.slug).html">
        <div class="fr-post-img"><img src="$(Rel $p.img)" alt="$(HT $p.alt)" width="800" height="500" loading="lazy"><span class="fr-post-tag">市場觀察</span></div>
        <div class="fr-post-body">
          <span class="fr-post-meta">$(DT $p.date)</span>
          <h3>$(HT $p.title)</h3>
          <p>$(HT $p.desc)</p>
          <span class="fr-post-more">閱讀全文 →</span>
        </div>
      </a>

"@
}

# ---- ItemList JSON-LD
$ldItems = @()
$i = 0
foreach ($p in $blogs) {
  $i++
  $ldItems += [ordered]@{ '@type' = 'ListItem'; position = $i; url = "https://fufuloo.com/blog/$($p.slug)"; name = $p.title }
}
$ld = [ordered]@{
  '@context' = 'https://schema.org'
  '@type' = 'CollectionPage'
  name = 'fufuloo 富富鹿 部落格'
  description = '寶石、玉石、貴金屬的選購、佩戴保養、迷思破解與生活文化文章，每日更新。'
  inLanguage = 'zh-TW'
  isPartOf = [ordered]@{ '@type' = 'WebSite'; name = 'fufuloo 富富鹿'; url = 'https://fufuloo.com/' }
  mainEntity = [ordered]@{ '@type' = 'ItemList'; numberOfItems = $blogs.Count; itemListElement = $ldItems }
} | ConvertTo-Json -Depth 8 -Compress

$html = @"
<!DOCTYPE html>
<html lang="zh-Hant" data-theme="auto">
<head>
<meta charset="UTF-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>部落格：寶石選購、佩戴保養與迷思破解｜fufuloo 富富鹿</title>
<meta name="description" content="fufuloo 富富鹿部落格：$(($blogs.Count)) 篇寶石與玉石文章，涵蓋選購預算、佩戴保養、迷思破解、生活文化與市場觀察，每日更新，白話不繞口。">
<link rel="canonical" href="https://fufuloo.com/blog/">
<meta property="og:type" content="website">
<meta property="og:site_name" content="fufuloo 富富鹿｜教你看懂富貴玉石">
<meta property="og:title" content="部落格：寶石選購、佩戴保養與迷思破解">
<meta property="og:description" content="$(($blogs.Count)) 篇寶石與玉石文章：選購預算、佩戴保養、迷思破解、生活文化與市場觀察。">
<meta property="og:url" content="https://fufuloo.com/blog/">
<meta property="og:locale" content="zh_TW">
<meta property="og:image" content="https://fufuloo.com/images/hero/jewelry-01.webp">
<meta name="twitter:card" content="summary_large_image">
<link rel="icon" type="image/svg+xml" href="../assets/images/favicon.svg">
<link rel="apple-touch-icon" href="../assets/images/favicon-180.png">
<link rel="stylesheet" href="../assets/css/style.css">
<link rel="stylesheet" href="../assets/css/site-2026.css">
<script type="application/ld+json">$ld</script>
<link rel="preconnect" href="https://fonts.googleapis.com">
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Noto+Sans+TC:wght@400;500;700;900&family=Noto+Serif+TC:wght@600;700;900&display=swap" media="print" onload="this.media='all'">
</head>
<body data-base="../" data-on="blog" data-page="blog/index.html">
<a class="skip-link" href="#main">跳到主要內容</a>
<header class="site-header"></header>
<div class="nav-mask"></div>
<div class="layout">
  <aside class="sidebar" aria-label="側邊導覽"></aside>
  <main id="main" class="content">

    <nav class="breadcrumb" aria-label="麵包屑">
      <a href="../">首頁</a><span class="sep">›</span><span class="cur">部落格</span>
    </nav>

    <header class="fr-pagehead">
      <h1>部落格：把寶石知識講成日常話</h1>
      <p>這裡是 fufuloo 富富鹿的長文區。選購前該問的問題、戴在身上會遇到的麻煩、網路上流傳的錯誤說法，還有珠寶與生活的交叉點。每篇都盡量給你可以馬上照做的步驟，而不是看完更焦慮。</p>
      <div class="fr-chips" style="margin-top:16px">
        <a href="../index.html#diamond">鑽石</a>
        <a href="../index.html#jade">翡翠與和田玉</a>
        <a href="../index.html#metal">貴金屬</a>
        <a href="../index.html#tools">鑑定與防騙</a>
        <a href="../encyclopedia/tools/buying-gemstones-checklist.html">買寶十步自保</a>
      </div>
    </header>

    <section aria-labelledby="latest-h">
      <div class="fr-sec-head" style="padding:0"><h2 id="latest-h">最新文章</h2><span class="fr-en">Latest</span>
        <span class="fr-more" style="margin-left:auto;font-size:13px;color:var(--fr-text-3)">共 $(($blogs.Count)) 篇 · 每日更新</span>
      </div>
      <div class="fr-posts">
$topHtml      </div>
    </section>

    <section style="margin-top:44px" aria-labelledby="all-h">
      <div class="fr-sec-head" style="padding:0"><h2 id="all-h">全部文章</h2><span class="fr-en">Archive</span></div>
$listHtml    </section>

    <section style="margin-top:44px" aria-labelledby="news-h">
      <div class="fr-sec-head" style="padding:0"><h2 id="news-h">市場觀察</h2><span class="fr-en">Market Watch</span>
        <a class="fr-more" href="../index.html#news" style="font-size:13px;font-weight:700;color:var(--fr-accent)">看全部 →</a>
      </div>
      <div class="fr-posts">
$newsHtml      </div>
    </section>

    <section class="fr-lab" style="margin:44px 0 0;padding:0">
      <div class="fr-lab-inner">
        <span class="fr-lab-seal">鑑</span>
        <div class="fr-lab-txt"><h2>不想只讀文章？進實驗室推演一次</h2><p>18 種寶石鑑定流程、估價邏輯、產地地圖與 60 張知識圖鑑，用互動方式把觀念走一遍。</p></div>
        <a class="fr-btn fr-btn-primary" href="../lab/index.html">進入鑑定實驗室 →</a>
      </div>
    </section>

  </main>
</div>
<footer class="site-footer"></footer>
<script src="../assets/js/main.js" defer></script>
</body>
</html>
"@

Set-Content -LiteralPath (Join-Path $root 'blog\index.html') -Value $html -Encoding UTF8 -NoNewline
if (-not $Quiet) { "blog/index.html 已重建：部落格 $($blogs.Count) 篇、市場觀察 $($news.Count) 篇" }
