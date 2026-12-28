# ae-ejari-chiller 專案知識庫

> 最後壓縮日期：2026-12-28
> 本檔為 `ae-ejari-chiller` 專案專屬知識（純標準 Markdown、隨專案 Git 保存；壓縮後 ≤ 150 行）。完整規則見 `../webapp-kit/docs/KNOWLEDGE.md`。

## ⚠️ 待裁決衝突／待確認是否過時

（目前無）

## 🎯 第一層：願景、憲法與真人原話（神聖不可動區）

### 專案願景與「為什麼要做」
- 協助杜拜租屋族在簽約前 1 秒算清「真正要準備多少現金」與整年支票排程，避免只看年租卻被 5%/10% 押金、5%+5% VAT 仲介費、Ejari、DEWA 押金、Chiller 押金與每月帳單內的 5% 市政府房屋費突襲。

### 🏛️ 不可動憲法原則
- **(A) 類硬法規地區限定（`data-region="AE"`）**：`calc.js` 必須導出 `LAW_META` 並在過 `reviewDue` 後顯示低調黃條警示但維持開放試算；結果區與「？」內皆備齊免責三要素。
- **零尾差整數運算與 `Date.UTC`**：金額全數以整數 `fils`（`1 AED = 100 fils`）計算並將支票餘數前攤，日期全採 `Date.UTC()` 月底夾緊。
- **極簡雙導流與 Beta 雙語**：`v001 · Beta` 採 `[ar, en]`（支援阿拉伯文 `dir="rtl"`），`#language` 與 `#share` 收折「？」頂端，`#moreApps` 只放「？」底部。

### 🗣️ 真人關鍵原話摘錄
- `2026-12-27`：「真人比評審團更貴。減少真人的介入」——出廠前於 AI 內部完成硬防線全綠與獨立唯讀評審團 2.1 ≥ 90 分實機截圖閉環。

## 💡 第二層：給人看的技術真相與決策依據（消滅 AI 黑盒）

- `2026-12-28`｜**Ejari 雙通道差異**｜Dubai REST 線上自辦總計 AED 177.75（100 登記＋10 知識＋10 創新＋55 服務＋2.75 VAT），實體 Trustee Center 含代辦約 AED 219.75（95＋4.75 VAT）；預設採 REST 並保留一鍵切換。｜未來可視 DLD 調價直接更新 `calc.js` 常數。
- `2026-12-28`｜**DEWA 與 Chiller 押金結構**｜DEWA 公寓押金 AED 2,000、別墅 AED 4,000（皆可退），另加 AED 155 啟用註冊費（不可退）；區域供冷（District Cooling）常見另收 AED 2,000 可退押金與 AED 100 接管費，採獨立切換避免預設灌水。｜目前以常見公版預設計價。
- `2026-12-28`｜**Beta 雙語豁免**｜依 `R127`/`languages.md`，`v001 · Beta` 僅實作 `[ar, en]`（`tools/directory-names.json` 已填齊 18 語）；摘除 `Beta` 轉正式版時須補齊全 18 語介面文案。｜已於 `docs/HANDOFF.md` 預附 18 語簡介。

## ⭐ 第三層：核心決策與踩坑解法（按重要度排序）

### 關鍵決策（為何這樣做）
- `2026-12-28`｜**手機 3 語意分頁＋桌機雙欄一屏**｜手機於 `Setup` 頁頂顯示精簡即時戰報 `#mobileHero` 並在 `Costs`/`Cheques` 隱藏，將各分頁 `shRatio` 壓至 `1.00–1.27`；桌機 `1280×800` `shRatio=1.01` 一屏收盡。｜捨棄手機全頁長捲與雙重 hero 堆疊。

### 踩坑與解法（防重踩）
- `2026-12-28`｜**R161 `@media print` 意外印出隱藏 `#fatalBanner` 與丟失 `#heroCard`**｜當 `[hidden]` 限縮為 `@media screen` 時，`.fatal-banner { display: flex }` 在列印會蓋過原生 `[hidden]`；且未寫 `screen` 的 `@media (max-width: 959px)` 會被 A4 寬度觸發隱藏 `.hero-card.is-hidden-mobile`，另 `.panel { display: block !important }` 會蓋過 `.left-col` 隱藏。解法：列印顯式隱藏 `.fatal-banner, #panelSetup`，只顯示 `#panelBreakdown, #panelCheques, .hero-card`，並將行動端隱藏媒體查詢寫為 `@media screen and (max-width: 959px)`。｜`[promote:family]`
- `2026-12-28`｜**`verify.mjs` 檢查 `offline.html` 禁含 `location.reload`**｜錯誤復原鈕改為清除 `localStorage` 後重置記憶體預設態並重繪 UI，完全不呼叫 `location.reload()`。｜`[promote:global]`

### 🚫 故意不做／已否決方案
- `2026-12-28`｜不做跨年度自動爬網抓費率或帳號登入同步｜守住零依賴、零外部 CDN 與零上傳隱私底線。

## 📥 第四層：近期討論收件區（待壓縮）

（已於 2026-12-28 首發收尾完成壓縮）
