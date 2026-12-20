# 一鍵建置：新增文章 → 索引 → 導覽 → sitemap / rss / 搜尋 → 首頁
# 用法：
#   pwsh tools\build.ps1                     # 只重建（不新增文章）
#   pwsh tools\build.ps1 -Inbox tools\inbox\2026-12-21.json   # 先依 JSON 產出 3 篇，再重建
param([string]$Inbox)
$ErrorActionPreference = 'Stop'
$root = Split-Path -Parent $PSScriptRoot
Set-Location $root

if ($Inbox) {
  Write-Host "[1/6] 產生新文章：$Inbox" -ForegroundColor Cyan
  node tools\new-post.js $Inbox
} else {
  Write-Host "[1/6] 未指定 Inbox，跳過新增文章" -ForegroundColor DarkGray
}

Write-Host "[2/6] 掃描文章 → tools\posts.json" -ForegroundColor Cyan
pwsh -NoProfile -File tools\scan-posts.ps1

Write-Host "[3/6] 同步 NAV_DATA（導覽／側欄／megamenu）" -ForegroundColor Cyan
node tools\sync-nav.js

Write-Host "[4/6] 重建部落格索引 blog\index.html" -ForegroundColor Cyan
pwsh -NoProfile -File tools\build-blog-index.ps1

Write-Host "[5/6] sitemap / rss / search-index" -ForegroundColor Cyan
node tools\build-seo.js

Write-Host "[6/6] 重建百科總覽、市場觀察、首頁" -ForegroundColor Cyan
node tools\build-lists.js
node tools\build-home.js

Write-Host "[7/7] 回寫各資料夾 head（title / description / OG 圖 / favicon）" -ForegroundColor Cyan
node tools\patch-heads.js

Write-Host "完成。可執行 node tools\audit.js 做全站連結與圖片檢查。" -ForegroundColor Green
