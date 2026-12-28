# ae-ejari-chiller 接手紀錄

## 專案定位與發布狀態

- **Slug / 資料夾**：`ae-ejari-chiller`（`C:\projects\webApp\ae-ejari-chiller`）
- **顯示名稱**：Dubai Rent & Ejari Costs（杜拜租屋總成本與支票拆算）
- **地區分類**：**(A) 類硬法規／硬格式地區限定 App**，`data-region="AE"`（United Arab Emirates）
- **版本標記**：`v001 · Beta`（`version.js` 為 `v001`，頁首純文字 `v001 · Beta by TaiOne`）
- **GitHub 狀態**：已完成乾淨本機提交（`main` 分支，無遠端倉）。**待 GH 發布員統一建倉、推送、啟用 Pages 與投遞 directory-queue**。

## 驗收與評審團 2.1 紀錄（2026-12-28）

- **硬防線全綠**：
  - `node tools/prepare-preview.mjs`：`Preview v001`（`offline.html` 與來源一致）
  - `node --test tools/verify.mjs`：**20 / 20 PASS**（含 `LAW_META`、`isLawReviewDue()` 2026-12-28 vs 2027-01-02、1/2/4/6/12 支票整數 `fils` 零尾差守恆、`Date.UTC()` 閏年/平年月底夾緊、CSV BOM 與公式跳脫、`[ar, en]` 回退、18 語 `directory-names.json`、離線白名單、SW 快取隔離）
  - `node ../webapp-kit/tools/stability-lint.mjs . --strict`：**0 error(s), 0 warn(s)**
  - `node ../webapp-kit/tools/stability-smoke.mjs ae-ejari-chiller`：**8 / 8 gates PASS**
- **實機視窗與多語實測（無頭 Edge CDP，`Browser.setDownloadBehavior: 'deny'`）**：
  - 桌機 `1280×800`：`shRatio = 1.01`，`<header>` `44px`，無水平溢位，左輸入右結果一屏收盡
  - 手機 `390×844`：`Setup` 分頁 `shRatio = 1.27`、`Costs` 分頁 `shRatio = 1.25`、`Cheques` 分頁 `shRatio = 1.00`，`<header>` `50px`（`≤ 56px`），無水平溢位（`sw = 390`）
  - 阿拉伯文 RTL（`?lang=ar`, `390×844`）：`dir="rtl"`、`shRatio = 1.24`、數字與日期採 `dir="ltr"`＋`tabular-nums` 不誤翻
  - A4 列印（`@media print` 模擬 `794×1123`）：乾淨輸出單頁 A4 報表（含 `#heroCard` 4 欄 KPI、費用明細、支票表與免責聲明），`#fatalBanner` 與設定區完整隱藏
- **獨立唯讀「評審團 2.1」最終評分**：
  - 第 1 輪：88 / 100（發現 R161 `@media print` 下 `#fatalBanner` 未藏及 `@media (max-width: 959px)` 誤藏 `#heroCard` 2 項 P1，與 `.right-col` `max-height` 等 P2）
  - 第 2 輪複驗：**94 / 100 · PASS（零 P0 / 零 P1 / 零 P2）**

## 公開清單 18 語系名稱與一句話自然簡介草稿（R040）

- `en`: **Dubai Rent & Ejari Costs (UAE)** — Estimate Dubai upfront move-in cash, 1–12 rent cheques, 5%/10% deposit, 5%+VAT agency fee, Ejari, DEWA, chiller, and 5% municipality housing fee offline.
- `zh-TW`: **杜拜租屋總成本與支票拆算（阿聯酋）** — 試算杜拜租屋入住頭期現金、1–12 張支票拆分、5%/10% 押金、5%+VAT 仲介費、Ejari、DEWA、冷氣押金與 5% 市政房屋費。
- `zh-CN`: **迪拜租房总成本与支票拆分（阿联酋）** — 估算迪拜租房入住首付现金、1–12 张支票拆分、5%/10% 押金、5%+VAT 中介费、Ejari、DEWA、冷气押金与 5% 市政住房费。
- `ja`: **ドバイ賃貸・Ejari費用計算（UAE）** — ドバイの賃貸入居時初期費用、1〜12枚の小切手分割、保証金、仲介手数料+VAT、Ejari、DEWA、5%自治体住宅税をオフライン試算。
- `ko`: **두바이 임대·Ejari 비용 계산기 (UAE)** — 두바이 임대 입주 초기 현금, 1~12장 수표 분할, 보증금, 중개수수료+VAT, Ejari, DEWA 및 5% 시 주택세를 오프라인으로 계산합니다.
- `es`: **Alquiler y Ejari en Dubái (EAU)** — Calcula en local el efectivo inicial de mudanza en Dubái, cheques (1–12), fianza, comisión+IVA, Ejari, DEWA, refrigeración y tasa municipal del 5%.
- `pt`: **Aluguel e Ejari em Dubai (EAU)** — Calcule offline os custos iniciais de mudança em Dubai, cheques (1–12), caução, comissão+IVA, Ejari, DEWA, chiller e taxa municipal de 5%.
- `fr`: **Loyer et Ejari à Dubaï (EAU)** — Estimez hors ligne le budget d'emménagement à Dubaï : chèques (1–12), dépôt, frais d'agence+TVA, Ejari, DEWA, climatisation et taxe municipale de 5 %.
- `de`: **Miete & Ejari Dubai (VAE)** — Berechnen Sie offline Dubais Einzugskosten, 1–12 Mietschecks, Kaution, Maklergebühr+MwSt., Ejari, DEWA, Chiller und 5 % Gemeindeabgabe.
- `it`: **Affitto ed Ejari a Dubai (EAU)** — Calcola offline i costi iniziali d'ingresso a Dubai, assegni (1–12), deposito, agenzia+IVA, Ejari, DEWA, chiller e tassa comunale del 5%.
- `ru`: **Аренда и Ejari в Дубае (ОАЭ)** — Офлайн-расчёт переезда в Дубай: чеки (1–12), депозит, комиссия агентства с НДС, Ejari, DEWA, чиллер и 5% муниципальный сбор.
- `tr`: **Dubai Kira ve Ejari Hesaplayıcı (BAE)** — Dubai'de taşınma nakit ihtiyacını, 1–12 çek bölünmesini, depozito, emlakçı+KDV, Ejari, DEWA ve %5 belediye konut ücretini çevrimdışı hesaplayın.
- `ar`: **تكاليف الإيجار وإيجاري في دبي (الإمارات)** — احسب تكلفة الانتقال في دبي وتقسيم الشيكات (1–12) والتأمين وعمولة الوسيط والضريبة وإيجاري وديوا والتبريد ورسوم السكن 5% دون اتصال.
- `hi`: **दुबई किराया और इज़ारी लागत (UAE)** — दुबई में मूव-इन नकद खर्च, 1–12 किराया चेक, सिक्योरिटी डिपॉज़िट, ब्रोकरेज+VAT, इज़ारी, DEWA, चिलर और 5% नगर पालिका शुल्क ऑफ़लाइन गणना करें।
- `bn`: **দুবাই ভাড়া ও ইজারি খরচ (UAE)** — দুবাইয়ে বাসা ভাড়ার প্রাথমিক নগদ খরচ, ১–১২ চেক বিভাজন, জামানত, এজেন্সি ফি+VAT, ইজারি, DEWA, চিলার ও ৫% পৌর ফি অফলাইনে হিসাব করুন।
- `id`: **Biaya Sewa & Ejari Dubai (UEA)** — Hitung offline biaya masuk sewa Dubai, cicilan cek 1–12, deposit, komisi agen+PPN, Ejari, DEWA, chiller, dan biaya perumahan kota 5%.
- `vi`: **Chi phí thuê nhà & Ejari Dubai (UAE)** — Tính ngoại tuyến tiền mặt dọn vào ở tại Dubai, chia 1–12 séc, tiền cọc, phí môi giới+VAT, Ejari, DEWA, chiller và phí nhà ở 5%.
- `th`: **ค่าเช่าบ้านและ Ejari ดูไบ (UAE)** — คำนวณค่าใช้จ่ายแรกเข้าดูไบแบบออฟไลน์ แบ่งเช็ค 1–12 ใบ เงินประกัน ค่านายหน้า+VAT, Ejari, DEWA, ระบบทำความเย็น และค่าธรรมเนียมเทศบาล 5%

## 歷史版本與瀏覽統計規則

- 首版 `v001` 維持 `history/index.json` 為 `[]`，`tools/blocked-versions.json` 為 `[]`。
- GoatCounter 僅統計 `https://peterkuo.github.io/ae-ejari-chiller/` 線上頂層頁面，離線、預覽與查詢參數皆隔離不計。
- 轉正摘除 `Beta` 前須補全 `locales.js` 18 語 UI 並通過 `PERSONA-QA.md` 黑盒假人驗貨。

## GitHub 發布紀錄（GH 發布員）
- **發布時間**：2026-12-28T02:11:19.562Z
- **GitHub 儲存庫**：https://github.com/peterkuo/ae-ejari-chiller（Public，分支 `main`）
- **Pages 來源**：`main` 根目錄（`/`）
- **正式網址**：https://peterkuo.github.io/ae-ejari-chiller/
- **發布版號**：v001
- **公關佇列**：已透過 `publish-app.mjs ae-ejari-chiller --sync --queue` 投遞至 `webApps` 待合批收錄。
