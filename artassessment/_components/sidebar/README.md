# Sidebar 共用元件模板

可重用的左側導覽＋主內容版面元件，適用於文章頁、專欄頁、條目頁等需要站內導覽與本頁目錄的場景。樣式獨立引入，命名空間 `aat-` 前綴，不與宿主站既有樣式衝突。

## 檔案清單

| 檔案 | 說明 |
| --- | --- |
| `sidebar.html` | 元件標記模板，含三個插槽與令牌註解 |
| `sidebar.css` | 元件樣式（版面、導覽、目錄、卡片、響應式、列印） |
| `README.md` | 本說明文件 |

## 標記結構

```
.aat-layout
├─ aside.aat-sidebar
│  ├─ nav.aat-side-block        分類導覽（必備）
│  │  ├─ p.aat-side-title
│  │  └─ ul.aat-side-nav > li > a
│  ├─ nav.aat-side-block        本頁目錄（選用）
│  │  └─ ul.aat-toc > li > a
│  └─ aside.aat-side-card       提示卡片（選用）
└─ main.aat-main                主內容
```

### 三個插槽

1. **分類導覽（必備）**：同分類下的兄弟頁連結；目前所在頁面的 `<a>` 加上 `is-active`。
2. **本頁目錄（選用）**：由正文標題產生的錨點連結；無段落標題時整段刪除。
3. **提示卡片（選用）**：固定說明或導讀提醒；不需要時整段刪除。

## 令牌對照

| 令牌 | 用途 | 範例 |
| --- | --- | --- |
| `{{SIDE_TITLE}}` | 分類導覽標題 | 亞洲藝術 |
| `{{NAV_HREF_n}}` | 導覽連結網址 | `chinese-ceramics-authentication.html` |
| `{{NAV_LABEL_n}}` | 導覽連結文字 | 中國瓷器及工藝精品 |
| `{{TOC_ANCHOR_n}}` | 目錄錨點 id | `frame` |
| `{{TOC_TITLE_n}}` | 目錄顯示文字 | 鑑定框架 |
| `{{CARD_TITLE}}` | 卡片標題 | 使用方式 |
| `{{CARD_BODY}}` | 卡片內文 | 先讀鑑定框架，再交叉驗證…… |

## Class Hooks

| Class | 作用 |
| --- | --- |
| `.aat-layout` | 雙欄版面容器（側邊欄＋主內容） |
| `.aat-sidebar` | 左側 sticky 側邊欄本體 |
| `.aat-side-block` | 單一導覽／目錄區塊 |
| `.aat-side-title` | 區塊標題（小寫大写字距） |
| `.aat-side-nav` | 分類導覽清單 |
| `.aat-side-nav a.is-active` | 目前頁面高亮狀態 |
| `.aat-toc` | 本頁目錄清單 |
| `.aat-side-card` | 側邊提示卡片 |
| `.aat-main` | 主內容容器 |

## 套用步驟

1. 引入樣式：`<link rel="stylesheet" href="sidebar.css">`（路徑依站點結構調整）。
2. 複製 `sidebar.html` 中的 `.aat-layout` 區塊到目標頁面。
3. 將 `{{...}}` 令牌替換為實際資料；選用的目錄／卡片區塊不需要就整段刪除。
4. 目前頁面的導覽連結加上 `is-active`。
5. 正文標題補上與目錄對應的 `id` 錨點。

## 響應式與列印

- **寬度 ≤ 900px**：版面切換單欄，側邊欄預設隱藏（與現站行為一致）。
- **列印**：側邊欄隱藏，主內容改區塊呈現。
- 若窄屏希望側邊欄改為堆疊顯示，將 `.aat-sidebar` 的 `display: none` 移除即可。

## 自訂配色

元件讀取宿主站的 CSS 變數；未宣告時使用內建 fallback。可覆蓋的變數：

`--ink`、`--ink-2`、`--ink-3`、`--line`、`--line-2`、`--accent`、`--accent-2`、`--grad-b`、`--radius`、`--sans`、`--serif`。

在 `.aat-layout` 上覆蓋即可，例如：

```css
.aat-layout{
  --aat-accent: #1e3550;
  --aat-sidebar-w: 260px; /* 側邊欄寬度 */
}
```

## 與現站對應

本模板由藝術品鑑定知識庫內頁 sidebar 抽出：分類導覽對應同群組兄弟頁，目錄對應正文標題，提示卡片對應「使用方式」區塊。DDC 分類碼徽章已於全站移除，不納入此元件。
