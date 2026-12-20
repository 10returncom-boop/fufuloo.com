# 掃描 news / blog 文章，輸出 meta JSON（供索引頁與建置腳本使用）
param([string]$Out = 'D:\_____325WWW______21站\fufuloo.com\tools\posts.json')

$root = 'D:\_____325WWW______21站\fufuloo.com'
$rows = @()
foreach ($dir in @('blog','news')) {
  $files = Get-ChildItem -LiteralPath (Join-Path $root $dir) -Filter *.html |
    Where-Object { $_.Name -ne 'index.html' }
  foreach ($f in $files) {
    $c = Get-Content -LiteralPath $f.FullName -Raw -Encoding UTF8
    $title = ''
    if ($c -match '<h1[^>]*class="article-title"[^>]*>([\s\S]*?)</h1>') { $title = $Matches[1].Trim() }
    if (-not $title -and $c -match '<title>([\s\S]*?)</title>') { $title = ($Matches[1] -split '｜')[0].Trim() }
    $title = $title -replace '<[^>]+>','' -replace '\s+',' '

    $desc = ''
    if ($c -match '<meta name="description" content="([^"]*)"') { $desc = $Matches[1] }

    $date = ''
    if ($c -match '更新：(\d{4}-\d{2}-\d{2})') { $date = $Matches[1] }
    elseif ($c -match '"datePublished"\s*:\s*"(\d{4}-\d{2}-\d{2})"') { $date = $Matches[1] }

    $img = ''; $alt = ''
    if ($c -match '<img src="([^"]+)" alt="([^"]*)"') { $img = $Matches[1]; $alt = $Matches[2] }

    $tag = ''
    if ($c -match '<span class="tag">([^<]+)</span>') { $tag = $Matches[1] }

    $read = ''
    if ($c -match '閱讀約\s*(\d+)\s*分鐘') { $read = $Matches[1] }

    $rows += [pscustomobject]@{
      dir   = $dir
      url   = "$dir/$($f.Name)"
      slug  = $f.BaseName
      title = $title
      desc  = $desc
      date  = $date
      img   = $img
      alt   = $alt
      tag   = $tag
      read  = $read
      bytes = $f.Length
    }
  }
}
$rows = $rows | Sort-Object date, url -Descending
$rows | ConvertTo-Json -Depth 4 | Set-Content -LiteralPath $Out -Encoding UTF8
"posts: $($rows.Count) → $Out"
$rows | Group-Object dir | ForEach-Object { "$($_.Name): $($_.Count)" }
$rows | Select-Object -First 6 date,dir,title | Format-Table -AutoSize
