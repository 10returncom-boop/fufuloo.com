# 上線前一鍵檢查（靜態 + HTTP + 部署）
# 用法：pwsh tools\prelaunch.ps1
$root = Split-Path -Parent $PSScriptRoot
Set-Location $root

Write-Host "[1/4] 靜態全面檢查（死鏈／meta／JSON-LD／圖片／字眼／簡繁）" -ForegroundColor Cyan
node tools\prelaunch-check.js
Write-Host "  → 報告：tools\prelaunch-report.txt" -ForegroundColor DarkGray

Write-Host "[2/4] 啟動本機伺服器並做 HTTP 冒煙測試" -ForegroundColor Cyan
$up = $false
try { $r = Invoke-WebRequest -Uri 'http://localhost:8899/' -UseBasicParsing -TimeoutSec 3; $up = ($r.StatusCode -eq 200) } catch { $up = $false }
if (-not $up) {
  Start-Process node -ArgumentList 'tools\serve.js','8899' -WindowStyle Hidden -WorkingDirectory $root
  Start-Sleep -Seconds 3
}
node tools\http-smoke.js

Write-Host "[3/4] 部署清單稽核（依 .cfignore 計算上傳量）" -ForegroundColor Cyan
node tools\deploy-audit.js

Write-Host "[4/4] 完成。逐項確認 tools\prelaunch-report.txt 的計數是否為 0。" -ForegroundColor Green
