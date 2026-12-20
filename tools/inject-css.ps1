# 全站注入 site-2026.css + Noto 字型（可重複執行，已注入會跳過）
param([switch]$Apply)

$root = 'D:\_____325WWW______21站\fufuloo.com'
$files = Get-ChildItem -LiteralPath $root -Recurse -Filter *.html |
  Where-Object { $_.FullName -notmatch '\\_存檔\\' -and $_.FullName -notmatch '\\_backup\\' }

$fontBlock = @'
<link rel="preconnect" href="https://fonts.googleapis.com">
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Noto+Sans+TC:wght@400;500;700;900&family=Noto+Serif+TC:wght@600;700;900&display=swap" media="print" onload="this.media='all'">
'@

$done = 0; $skip = 0; $noCss = 0
foreach ($f in $files) {
  $c = Get-Content -LiteralPath $f.FullName -Raw -Encoding UTF8
  if ($c -match 'assets/css/site-2026\.css') { $skip++; continue }
  if ($c -notmatch '<link[^>]+href="([^"]*)assets/css/style\.css"') { $noCss++; continue }

  # 1) 在 style.css 後插入新樣式表
  $c = [regex]::Replace($c, '(<link[^>]+href="([^"]*)assets/css/style\.css"[^>]*>)', {
    param($m)
    $tag = $m.Groups[1].Value
    $prefix = $m.Groups[2].Value
    $tag + "`n<link rel=`"stylesheet`" href=`"${prefix}assets/css/site-2026.css`">"
  }, 1)

  # 2) 在 </head> 前插入字型（僅一次）
  if ($c -notmatch 'fonts\.googleapis\.com') {
    $c = $c -replace '</head>', ($fontBlock + "`n</head>")
  }

  if ($Apply) {
    Set-Content -LiteralPath $f.FullName -Value $c -Encoding UTF8 -NoNewline
  }
  $done++
}
"處理: $done　已存在跳過: $skip　無 style.css(未動): $noCss　模式: $(if($Apply){'APPLY'}else{'DRY-RUN'})"
