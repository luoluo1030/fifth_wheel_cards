# 卡牌收藏櫃

獨立版的卡牌收藏頁。2026-12-28 從 `fifth_wheel_v2` 的 `#cards` 複製出來，已拿掉「收藏者」（資料欄位、篩選、卡片資訊和卡冊標示）。
和原網站沒有連動：原網站之後新增或修改的卡片不會自動出現在這裡。

## 打開來看

網頁會讀 `data/` 裡的 JSON，直接雙擊 `index.html` 讀不到，要用本機伺服器：

```
python3 -m http.server 8000
```

然後開 http://localhost:8000 。不需要安裝或編譯，放到任何靜態網站空間都能用。

## 檔案

| 位置 | 內容 |
| --- | --- |
| `index.html` | 頁面 |
| `css/site.css` | 樣式 |
| `js/app.js` | 讀資料、圖片路徑、依台北時間換佈景 |
| `js/cards.js` | 展示櫃、篩選、檢視窗、我的展桌 |
| `js/binders.js` | 卡冊 |
| `data/cards.json` | 卡片資料，一行一張 |
| `data/binders.json` | 卡冊資料 |
| `cards/` | 卡片照片 |
| `assets/` | 佈景和展示櫃的圖 |

## 卡片欄位

- `id` 識別碼、`n` 卡名、`set` 系列、`no` 卡號、`lang` 語言、`rar` 稀有度、`info` 說明、`src` 特典來源、`qty` 張數、`got` 入手日
- `kind`：`raw` 一般、`promo` 特典、`slab` 鑑定卡、`pack` 卡包、`frame` 卡框展示組（`inc` 寫框裡的卡，一行一張）
- `holo`：`none`、`holo` 閃卡、`rev` 反閃、`full` 全圖閃
- `gco`、`gr`：鑑定機構、分數
- `land`：`1` 橫式卡、`2` 窄版卡；`clear`：`1` 透明卡
- `f` 正面、`b` 背面、`x` 實拍照

照片欄位寫 `cards/檔名.jpg`（去背的寫 `.png`），`cards/` 裡實際要放兩張圖：
`檔名_thumb_400w.webp`（寬 400，列表用）和 `檔名_full_1200w.webp`（寬 1200，大圖用）。

## 卡冊欄位

`n` 冊名、`br` 品牌型號、`c` 顏色、`cv` 封面照、`sp` 書背照、`pk` 每頁格數（4、9、12）、`pg` 頁數、`sl` 每格放的卡（`"頁-格": "卡片 id"`，頁從 1、格從 0 起算）。
