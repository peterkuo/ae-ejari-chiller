'use strict';

const messages = {
  en: {
    name: 'English',
    title: 'Dubai Rent & Ejari Costs (2026)',
    appName: 'Dubai Rent & Ejari 2026',
    appSub: 'Ejari 177.75/220 · 5% Housing · Deposit 5%/10% · Chiller · 5%+VAT Brokerage',
    skipToMain: 'Skip to calculator',
    langLabel: 'Language',
    offlineSave: 'Offline version',
    offlineTitle: 'Download standalone offline HTML',
    about: 'About',
    close: 'Close',
    lawBadge: 'Dubai DLD / DEWA 2026 (Ejari AED 177.75 REST / AED 220 Trustee · 5% Housing Fee · 5%/10% Deposit)',
    msEffAnnual: 'Eff./yr (AED)',
    msMoveIn: 'Move-In (AED)',
    msHousingMo: 'Housing/mo',
    perMonthUnit: '/mo',
    inputsHeading: 'Lease, Ejari & Chiller Parameters (2026)',
    resetBtn: 'Reset',
    presetApt100k: '1BR 100k',
    presetFurn120k: 'Furnished 120k',
    presetChiller90k: '90k + Chiller',
    presetVilla240k: 'Villa 240k',
    lblRent: 'Annual Rent (AED)',
    hintRent: 'Annual Ejari contract rent (1.00–50,000,000.00 AED, ungrouped). Drives 5% housing fee & deposit.',
    lblChiller: 'Annual Chiller Fee (AED)',
    hintChiller: 'Annual district cooling charge (0.00 if chiller-free; >0 adds AED 2,000 refundable deposit).',
    lblFurnished: 'Furnishing & Deposit',
    optUnfurnished: 'Unfurnished (5%)',
    optFurnished: 'Furnished (10%)',
    hintFurnished: 'Standard Dubai refundable security deposit: 5% unfurnished or 10% furnished.',
    lblEjari: 'Ejari Channel',
    optEjariOnline: 'Dubai REST (AED 177.75)',
    optEjariTrustee: 'Trustee (AED 220.00)',
    hintEjari: 'DLD Ejari registration: AED 177.75 via Dubai REST App or AED 220.00 at Trustee Center.',
    lblCheques: 'Rent Cheque Split',
    optChq1: '1 Cheque',
    optChq2: '2 Cheques',
    optChq4: '4 Cheques',
    optChq6: '6 Cheques',
    optChq12: '12 Cheques',
    hintCheques: 'Number of annual post-dated cheques; 1st cheque is paid upfront at move-in.',
    lblProperty: 'Property Type (DEWA)',
    optApt: 'Apartment (AED 2,000)',
    optVilla: 'Villa (AED 4,000)',
    hintProperty: 'DEWA refundable deposit: AED 2,000 apartment or AED 4,000 villa (+ AED 155 activation).',
    lblBrokerage: 'Brokerage Commission',
    optBrokStd: '5% + 5% VAT (5.25%)',
    optBrokDirect: 'Direct Landlord (0%)',
    hintBrokerage: 'Standard agency fee is 5% of annual rent plus 5% UAE VAT; direct landlord lease is 0%.',
    saveToggle: 'Save in this browser',
    clearSaved: 'Clear saved data',
    confirmClear: 'Confirm clear?',
    cancelBtn: 'Cancel',
    resultsHeading: 'Dubai Tenancy & Move-In Estimate',
    copyBtn: 'Copy',
    csvBtn: 'Export CSV',
    shareBtn: 'Share',
    printBtn: 'Print A4',
    kpiEffAnnual: 'Effective Annual Cost',
    kpiMoveIn: 'Total Move-In Cash',
    kpiHousingMo: 'Housing Fee / mo',
    kpiEffMonthly: 'Effective Monthly',
    breakdownHeading: 'Itemized 2026 Ejari, Deposits & Annual Costs',
    rowFirstCheque: '1st Rent Cheque (Upfront)',
    rowSecurityDep: 'Security Deposit (Refundable)',
    rowDewaDep: 'DEWA Deposit (Refundable)',
    rowChillerDep: 'Chiller Deposit (Refundable)',
    rowRefTotal: 'Subtotal: Refundable Deposits',
    rowEjari: 'Ejari Registration Fee',
    rowDewaAct: 'DEWA Activation Fee',
    rowBrokerage: 'Brokerage (5% + 5% VAT)',
    rowMoveInTotal: 'Total Move-In Cash Needed',
    rowHousingAnnual: 'DEWA 5% Housing Fee (Annual / Monthly)',
    rowChillerAnnual: 'Annual Chiller / District Cooling',
    rowEffAnnual: 'Effective Annual Cost (Rent+Ejari+Housing+Chiller)',
    rowYear1Sunk: 'Year-1 Total Sunk Cost (incl. Brokerage & DEWA Act.)',
    sourcesHeading: 'Legal Basis (2026) & Scope Limits',
    caveatText: 'Estimates Dubai 2026 residential tenancy costs under DLD/RERA Ejari, DEWA 5% Municipality Housing Fee, and FTA 5% VAT on brokerage. Excludes metered monthly DEWA consumption slabs and landlord-specific agency minimum floors. Runs 100% offline in your browser.',
    aboutBody: 'Offline Dubai tenancy & Ejari cost calculator calibrated to 2026 DLD/DEWA/FTA rules. All calculations execute locally in integer fils with zero network calls.',
    browserUpdates: 'Automatic online updates',
    checkUpdate: 'Check for updates',
    checking: 'Checking…',
    latest: 'Up to date.',
    updated: 'Update ready — reload to apply.',
    updateFailed: 'Update check failed.',
    stChillerFree: 'Chiller-Free lease · Ejari + 5% DEWA housing fee calculated in exact integer fils.',
    stChillerPaid: 'District Cooling lease · Includes annual chiller charge + AED 2,000 refundable chiller deposit.',
    stTrusteeSuffix: ' · Trustee Center Ejari (AED 220.00).',
    errInvalidInput: 'Invalid input — enter ungrouped positive AED amounts (≤ 2 decimal places).',
    copied: 'Summary copied to clipboard.',
    shared: 'Clean app URL copied.',
    copyFailed: 'Clipboard blocked — use manual copy box below.',
    csvDone: 'CSV exported.',
    manualCopyLabel: 'Clipboard blocked — select and copy the text below:',
    undoNotice: 'Inputs changed.',
    undoBtn: 'Undo',
    conflictNotice: 'Saved data was updated in another tab.',
    reloadLatest: 'Reload saved',
    overwriteSaved: 'Keep current',
    corruptNotice: 'Saved browser data could not be read.',
    recoverDefaults: 'Recover',
    clearCorruptOnly: 'Clear corrupt data',
    resetInputsToo: 'Clear & reset inputs',
    clearFailedNotice: 'Could not clear browser storage.',
    retryClear: 'Retry clear'
  },
  ar: {
    name: 'العربية',
    title: 'تكاليف الإيجار وإيجاري في دبي (2026)',
    appName: 'إيجار وإيجاري دبي 2026',
    appSub: 'إيجاري 177.75/220 · رسوم السكن 5% · تأمين 5%/10% · التبريد · عمولة 5%+ضريبة',
    skipToMain: 'انتقل إلى الحاسبة',
    langLabel: 'اللغة',
    offlineSave: 'نسخة دون اتصال',
    offlineTitle: 'تنزيل ملف HTML مستقل دون اتصال',
    about: 'حول',
    close: 'إغلاق',
    lawBadge: 'أراضي دبي / ديوا 2026 (إيجاري 177.75 تطبيق REST / 220 مركز أمين · رسوم السكن 5% · تأمين 5%/10%)',
    msEffAnnual: 'سنوي (درهم)',
    msMoveIn: 'انتقال (درهم)',
    msHousingMo: 'سكن/شهر',
    perMonthUnit: '/شهر',
    inputsHeading: 'بيانات العقد وإيجاري والتبريد (2026)',
    resetBtn: 'إعادة ضبط',
    presetApt100k: 'شقة 100 ألف',
    presetFurn120k: 'مفروش 120 ألف',
    presetChiller90k: '90 ألف + تبريد',
    presetVilla240k: 'فيلا 240 ألف',
    lblRent: 'الإيجار السنوي (درهم)',
    hintRent: 'قيمة عقد إيجاري السنوي (1.00 إلى 50,000,000.00 درهم بدون فواصل). يحدد رسوم السكن 5% والتأمين.',
    lblChiller: 'رسوم التبريد السنوية (درهم)',
    hintChiller: 'تكلفة التبريد المركزي السنوية (0.00 إذا كان مجانياً؛ >0 يضيف تأمين تبريد مسترد 2,000 درهم).',
    lblFurnished: 'الأثاث ومبلغ التأمين',
    optUnfurnished: 'غير مفروش (5%)',
    optFurnished: 'مفروش (10%)',
    hintFurnished: 'مبلغ التأمين المسترد القياسي في دبي: 5% لغير المفروش أو 10% للمفروش.',
    lblEjari: 'قناة تسجيل إيجاري',
    optEjariOnline: 'تطبيق REST (177.75 درهم)',
    optEjariTrustee: 'مركز أمين (220.00 درهم)',
    hintEjari: 'تسجيل إيجاري بدائرة الأراضي: 177.75 درهم عبر تطبيق Dubai REST أو 220.00 درهم في مركز أمين.',
    lblCheques: 'عدد شيكات الإيجار',
    optChq1: 'شيك واحد',
    optChq2: 'شيكان',
    optChq4: '4 شيكات',
    optChq6: '6 شيكات',
    optChq12: '12 شيكاً',
    hintCheques: 'عدد الشيكات السنوية المؤجلة؛ يُدفع الشيك الأول عند الانتقال.',
    lblProperty: 'نوع العقار (ديوا)',
    optApt: 'شقة (2,000 درهم)',
    optVilla: 'فيلا (4,000 درهم)',
    hintProperty: 'تأمين ديوا المسترد: 2,000 درهم للشقة أو 4,000 درهم للفيلا (+ 155 درهم تفعيل).',
    lblBrokerage: 'عمولة الوساطة العقارية',
    optBrokStd: '5% + 5% ضريبة (5.25%)',
    optBrokDirect: 'مباشر من المالك (0%)',
    hintBrokerage: 'العمولة القياسية 5% من الإيجار السنوي + 5% ضريبة قيمة مضافة؛ الإيجار المباشر 0%.',
    saveToggle: 'حفظ في هذا المتصفح',
    clearSaved: 'مسح البيانات المحفوظة',
    confirmClear: 'تأكيد المسح؟',
    cancelBtn: 'إلغاء',
    resultsHeading: 'تقدير تكاليف الإيجار والانتقال في دبي',
    copyBtn: 'نسخ',
    csvBtn: 'تصدير CSV',
    shareBtn: 'مشاركة',
    printBtn: 'طباعة A4',
    kpiEffAnnual: 'التكلفة السنوية الفعلية',
    kpiMoveIn: 'إجمالي دفعة الانتقال',
    kpiHousingMo: 'رسوم السكن / شهر',
    kpiEffMonthly: 'المتوسط الشهري الفعلي',
    breakdownHeading: 'تفاصيل إيجاري والتأمينات والتكاليف السنوية 2026',
    rowFirstCheque: 'شيك الإيجار الأول (مقدماً)',
    rowSecurityDep: 'تأمين العقار (مسترد)',
    rowDewaDep: 'تأمين ديوا (مسترد)',
    rowChillerDep: 'تأمين التبريد المركزي (مسترد)',
    rowRefTotal: 'المجموع الفرعي: التأمينات المستردة',
    rowEjari: 'رسوم تسجيل إيجاري',
    rowDewaAct: 'رسوم تفعيل ديوا',
    rowBrokerage: 'عمولة الوسيط (5% + 5% ضريبة)',
    rowMoveInTotal: 'إجمالي السيولة المطلوبة عند الانتقال',
    rowHousingAnnual: 'رسوم السكن 5% عبر ديوا (سنوي / شهري)',
    rowChillerAnnual: 'رسوم التبريد المركزي السنوية',
    rowEffAnnual: 'التكلفة السنوية الفعلية (الإيجار+إيجاري+السكن+التبريد)',
    rowYear1Sunk: 'إجمالي التكلفة غير المستردة للسنة الأولى (شامل الوساطة)',
    sourcesHeading: 'الأساس القانوني (2026) وحدود النطاق',
    caveatText: 'تقدير استرشادي لتكاليف الإيجار السكني في دبي لعام 2026 وفق رسوم إيجاري (دائرة الأراضي)، ورسوم السكن 5% (ديوا)، وضريبة القيمة المضافة 5% على الوساطة. لا يشمل شرائح استهلاك الكهرباء والمياه الشهرية. يعمل محلياً بالكامل دون اتصال.',
    aboutBody: 'حاسبة تكاليف الإيجار وإيجاري في دبي دون اتصال وفق قواعد 2026. تتم جميع الحسابات محلياً بوحدة الفلس الصحيحة دون أي اتصال بالشبكة.',
    browserUpdates: 'تحديثات تلقائية عبر الإنترنت',
    checkUpdate: 'التحقق من التحديثات',
    checking: 'جارٍ التحقق…',
    latest: 'محدّث بالفعل.',
    updated: 'التحديث جاهز — أعد التحميل للتطبيق.',
    updateFailed: 'فشل التحقق من التحديث.',
    stChillerFree: 'عقد تبريد مجاني · تم احتساب إيجاري ورسوم السكن 5% بدقة الفلس.',
    stChillerPaid: 'عقد تبريد مستقل · يشمل رسوم التبريد السنوية + تأمين تبريد مسترد 2,000 درهم.',
    stTrusteeSuffix: ' · إيجاري عبر مركز أمين (220.00 درهم).',
    errInvalidInput: 'إدخال غير صالح — أدخل مبالغ موجبة بالدرهم بدون فواصل (بحد أقصى منزلتين عشريتين).',
    copied: 'تم نسخ الملخص.',
    shared: 'تم نسخ رابط التطبيق.',
    copyFailed: 'الحافظة محظورة — استخدم مربع النسخ اليدوي أدناه.',
    csvDone: 'تم تصدير ملف CSV.',
    manualCopyLabel: 'الحافظة محظورة — حدد النص أدناه وانسخه:',
    undoNotice: 'تم تغيير المدخلات.',
    undoBtn: 'تراجع',
    conflictNotice: 'تم تحديث البيانات المحفوظة في علامة تبويب أخرى.',
    reloadLatest: 'إعادة تحميل المحفوظ',
    overwriteSaved: 'الاحتفاظ بالحالي',
    corruptNotice: 'تعذر قراءة البيانات المحفوظة في المتصفح.',
    recoverDefaults: 'استعادة',
    clearCorruptOnly: 'مسح البيانات التالفة',
    resetInputsToo: 'مسح وإعادة ضبط الحقول',
    clearFailedNotice: 'تعذر مسح تخزين المتصفح.',
    retryClear: 'إعادة المحاولة'
  },
  'zh-TW': {
    name: '繁體中文',
    title: '杜拜租屋總成本與 Ejari 試算（2026）',
    appName: '杜拜租屋與 Ejari 2026',
    appSub: 'Ejari 177.75/220 · 5% 房屋費 · 押金 5%/10% · 冷氣 Chiller · 5%+VAT 仲介費',
    skipToMain: '跳至試算表',
    langLabel: '語言',
    offlineSave: '離線單檔版',
    offlineTitle: '下載獨立離線 HTML 檔案',
    about: '關於',
    close: '關閉',
    lawBadge: '杜拜 DLD / DEWA 2026（Ejari 線上 AED 177.75 / 託管中心 AED 220 · 5% 房屋費 · 5%/10% 押金）',
    msEffAnnual: '年成本(AED)',
    msMoveIn: '頭期(AED)',
    msHousingMo: '月房屋(AED)',
    perMonthUnit: '/月',
    inputsHeading: '租約、Ejari 與冷氣參數（2026）',
    resetBtn: '重設',
    presetApt100k: '1房 10萬',
    presetFurn120k: '附家具 12萬',
    presetChiller90k: '9萬+冷氣',
    presetVilla240k: '別墅 24萬',
    lblRent: '年租金（AED）',
    hintRent: 'Ejari 合約年租金（1.00–50,000,000.00 AED，勿加千分位）。決定 5% 房屋費與押金。',
    lblChiller: '年度冷氣費 Chiller（AED）',
    hintChiller: '區域空調年費（免冷氣費填 0.00；大於 0 自動加計 AED 2,000 可退冷氣押金）。',
    lblFurnished: '家具狀態與押金',
    optUnfurnished: '空屋（5% 押金）',
    optFurnished: '附家具（10% 押金）',
    hintFurnished: '杜拜租屋標準可退押金：空屋 5%、附家具 10%。',
    lblEjari: 'Ejari 登記管道',
    optEjariOnline: 'Dubai REST（177.75）',
    optEjariTrustee: '託管中心（220.00）',
    hintEjari: 'DLD Ejari 登記費：Dubai REST App 線上 AED 177.75；託管中心 AED 220.00。',
    lblCheques: '年租支票張數',
    optChq1: '1 張支票',
    optChq2: '2 張支票',
    optChq4: '4 張支票',
    optChq6: '6 張支票',
    optChq12: '12 張支票',
    hintCheques: '每年期票拆分張數；第 1 張支票於入住時支付。',
    lblProperty: '物件類型（DEWA 押金）',
    optApt: '公寓（AED 2,000）',
    optVilla: '別墅（AED 4,000）',
    hintProperty: 'DEWA 可退水電押金：公寓 AED 2,000、別墅 AED 4,000（另加開通費 AED 155）。',
    lblBrokerage: '仲介佣金',
    optBrokStd: '5% + 5% VAT（5.25%）',
    optBrokDirect: '屋主直租（0%）',
    hintBrokerage: '標準房仲費為年租 5% 加 5% 阿聯酋 VAT；屋主直租免仲介費。',
    saveToggle: '在此瀏覽器儲存設定',
    clearSaved: '清除已存資料',
    confirmClear: '確定清除？',
    cancelBtn: '取消',
    resultsHeading: '杜拜租屋與入住現金估算',
    copyBtn: '複製',
    csvBtn: '匯出 CSV',
    shareBtn: '分享',
    printBtn: '列印 A4',
    kpiEffAnnual: '實質年總成本',
    kpiMoveIn: '入住頭期現金',
    kpiHousingMo: '月繳房屋費',
    kpiEffMonthly: '實質月均成本',
    breakdownHeading: '2026 Ejari、押金與年度費用明細',
    rowFirstCheque: '第 1 張租金支票（入住支付）',
    rowSecurityDep: '房屋押金（可退）',
    rowDewaDep: 'DEWA 水電押金（可退）',
    rowChillerDep: '冷氣 Chiller 押金（可退）',
    rowRefTotal: '小計：可退還押金合計',
    rowEjari: 'Ejari 登記規費',
    rowDewaAct: 'DEWA 開通與電錶費',
    rowBrokerage: '仲介費（5% + 5% VAT）',
    rowMoveInTotal: '入住頭期所需現金總計',
    rowHousingAnnual: 'DEWA 5% 市政房屋費（年繳 / 月繳）',
    rowChillerAnnual: '年度冷氣 / 區域空調費',
    rowEffAnnual: '實質年總成本（租金+Ejari+房屋費+冷氣）',
    rowYear1Sunk: '首年不可退總沉沒成本（含仲介費與開通費）',
    sourcesHeading: '2026 法規依據與適用範圍',
    caveatText: '依 2026 年杜拜土地局（DLD/RERA）Ejari 規費、DEWA 5% 市政房屋費與 FTA 5% 仲介 VAT 估算，不含每月 DEWA 電水度數階梯帳單與特定房仲最低收費門檻。全程於瀏覽器離線計算。',
    aboutBody: '離線杜拜租屋與 Ejari 成本試算工具，對齊 2026 年 DLD／DEWA／FTA 費率。全程於本機以整數 fils 精確運算，不傳送任何網路資料。',
    browserUpdates: '線上自動檢查更新',
    checkUpdate: '檢查更新',
    checking: '檢查中…',
    latest: '已是最新版本。',
    updated: '更新已備妥，重新整理後生效。',
    updateFailed: '更新檢查失敗。',
    stChillerFree: '免冷氣費租約 · 已以整數 fils 精算 Ejari 與 5% DEWA 房屋費。',
    stChillerPaid: '自付冷氣租約 · 已計入年度冷氣費與 AED 2,000 可退冷氣押金。',
    stTrusteeSuffix: ' · 託管中心 Ejari（AED 220.00）。',
    errInvalidInput: '輸入無效 — 請輸入不含千分位之正數 AED 金額（最多 2 位小數）。',
    copied: '已複製試算摘要。',
    shared: '已複製潔淨網址。',
    copyFailed: '剪貼簿遭阻擋 — 請使用下方手動複製區。',
    csvDone: '已匯出 CSV。',
    manualCopyLabel: '剪貼簿遭阻擋 — 請選取並複製下方文字：',
    undoNotice: '已變更輸入值。',
    undoBtn: '復原',
    conflictNotice: '其他分頁已更新已儲存資料。',
    reloadLatest: '載入最新儲存',
    overwriteSaved: '保留目前畫面',
    corruptNotice: '無法讀取瀏覽器中的已存資料。',
    recoverDefaults: '復原',
    clearCorruptOnly: '僅清除損毀資料',
    resetInputsToo: '清除並重設欄位',
    clearFailedNotice: '無法清除瀏覽器儲存空間。',
    retryClear: '重試清除'
  }
};

function matchLanguage(tag) {
  if (!tag) return null;
  const norm = String(tag).toLowerCase().replaceAll('_', '-');
  if (norm === 'zh-tw' || norm === 'zh-hk' || norm === 'zh-hant') return 'zh-TW';
  const [base] = norm.split('-');
  if (base === 'ar') return 'ar';
  if (base === 'en') return 'en';
  if (base === 'zh') return 'zh-TW';
  return null;
}

function detectLanguage(preferences, language) {
  const list = Array.isArray(preferences) && preferences.length ? preferences : [language];
  for (const tag of list) {
    const matched = matchLanguage(tag);
    if (matched) return matched;
  }
  return 'en';
}


/* taione-brand-footer */
;(function(){
  var _b = {"en":{"author":"TaiOne sounds like Taiwan. If these little tools make your day a bit easier, I hope they’ll bring Taiwan a little closer to your heart.","moreApps":"More apps by TaiOne ↗","feedback":"Report issue / suggestion / wish"},"zh-TW":{"author":"TaiOne，諧音「臺灣」。希望你喜歡這些小工具，也因此多喜歡臺灣一點。","moreApps":"查看 TaiOne 的其他應用程式 ↗","feedback":"回報問題／建議／敲碗"},"zh-CN":{"author":"TaiOne，谐音“台湾”。希望你喜欢这些小工具，也因此多喜欢台湾一点。","moreApps":"查看 TaiOne 的其他应用 ↗","feedback":"反馈问题／建议／许愿"},"ja":{"author":"TaiOne は「台湾」と響きが似ています。この小さなツールを気に入って、台湾のことも少し好きになってくれたらうれしいです。","moreApps":"TaiOne の他のアプリを見る ↗","feedback":"不具合報告・ご提案・リクエスト"},"ko":{"author":"TaiOne은 대만의 영어 이름인 Taiwan과 발음이 비슷해요. 이 작은 도구들이 마음에 드셨다면 대만도 조금 더 좋아해 주시면 좋겠어요.","moreApps":"TaiOne의 다른 앱 보기 ↗","feedback":"문제 신고 / 제안 / 새 앱 요청"},"es":{"author":"TaiOne suena a Taiwán. Si te gustan estas pequeñas herramientas, espero que también le tomes un poco más de cariño a Taiwán.","moreApps":"Más apps de TaiOne ↗","feedback":"Reportar problema / sugerencia / idea"},"pt":{"author":"TaiOne soa como Taiwan. Se você gostar destas pequenas ferramentas, espero que goste um pouquinho mais de Taiwan também.","moreApps":"Mais apps de TaiOne ↗","feedback":"Relatar problema / sugestão / ideia"},"fr":{"author":"TaiOne se prononce presque comme Taïwan. Si ces petits outils vous plaisent, j’espère qu’ils vous feront aimer Taïwan un peu plus.","moreApps":"Plus d’apps de TaiOne ↗","feedback":"Signaler un bug / suggestion / idée"},"de":{"author":"TaiOne klingt wie Taiwan. Wenn dir diese kleinen Helfer gefallen, hoffe ich, dass dir auch Taiwan ein wenig mehr ans Herz wächst.","moreApps":"Weitere Apps von TaiOne ↗","feedback":"Problem melden / Vorschlag / Wunsch"},"it":{"author":"TaiOne suona come Taiwan. Se questi piccoli strumenti ti piacciono, spero che ti facciano amare un po’ di più anche Taiwan.","moreApps":"Altre app di TaiOne ↗","feedback":"Segnala problema / suggerimento / idea"},"ru":{"author":"TaiOne созвучно слову «Тайвань». Надеюсь, если вам понравятся эти маленькие инструменты, Тайвань тоже станет вам чуточку ближе.","moreApps":"Другие приложения TaiOne ↗","feedback":"Сообщить о проблеме / идея / пожелание"},"tr":{"author":"TaiOne, Tayvan gibi okunuyor. Umarım bu küçük araçları beğenir ve Tayvan’ı da biraz daha seversiniz.","moreApps":"TaiOne’un diğer uygulamaları ↗","feedback":"Sorun bildir / öneri / yeni uygulama isteği"},"ar":{"author":"يُشبه نطق TaiOne اسم تايوان. إذا أعجبتك هذه الأدوات الصغيرة، فأتمنى أن تحبّ تايوان أكثر قليلًا أيضًا.","moreApps":"المزيد من تطبيقات TaiOne ↗","feedback":"الإبلاغ عن مشكلة / اقتراح / أمنية"},"hi":{"author":"TaiOne सुनने में ताइवान जैसा लगता है। उम्मीद है कि अगर आपको ये छोटे-छोटे टूल पसंद आएँ, तो ताइवान भी थोड़ा और प्यारा लगेगा।","moreApps":"TaiOne के अन्य ऐप ↗","feedback":"समस्या रिपोर्ट / सुझाव / नए ऐप का अनुरोध"},"bn":{"author":"TaiOne নামটি শুনতে তাইওয়ানের মতো। আশা করি এই ছোট ছোট টুলগুলো আপনার ভালো লাগলে তাইওয়ানকেও আরেকটু বেশি ভালো লাগবে।","moreApps":"TaiOne-এর অন্যান্য অ্যাপ ↗","feedback":"সমস্যা জানান / পরামর্শ / নতুন অ্যাপের অনুরোধ"},"id":{"author":"TaiOne terdengar seperti Taiwan. Jika Anda menyukai alat-alat kecil ini, semoga Anda juga makin menyukai Taiwan.","moreApps":"Aplikasi TaiOne lainnya ↗","feedback":"Laporkan masalah / saran / ide aplikasi"},"vi":{"author":"TaiOne nghe gần giống Taiwan, tên tiếng Anh của Đài Loan. Nếu bạn thích những công cụ nhỏ này, hy vọng bạn cũng sẽ yêu Đài Loan thêm một chút.","moreApps":"Ứng dụng khác của TaiOne ↗","feedback":"Báo lỗi / góp ý / đề xuất ứng dụng"},"th":{"author":"TaiOne ออกเสียงคล้ายกับคำว่าไต้หวัน ถ้าคุณชอบเครื่องมือเล็ก ๆ เหล่านี้ ก็หวังว่าคุณจะชอบไต้หวันมากขึ้นอีกนิดด้วย","moreApps":"แอปอื่น ๆ ของ TaiOne ↗","feedback":"แจ้งปัญหา / ข้อเสนอแนะ / ขอแอปใหม่"}};
  if (typeof messages === 'object' && messages) {
    for (var _k in messages) {
      if (!Object.prototype.hasOwnProperty.call(messages, _k)) continue;
      var _src = _b[_k] || _b[_k.split('-')[0]] || _b.en;
      var _o = messages[_k];
      if (!_o || typeof _o !== 'object') continue;
      var _add = {};
      if (!_o.author) _add.author = _src.author;
      if (!_o.moreApps) _add.moreApps = _src.moreApps;
      if (!_o.feedback) _add.feedback = _src.feedback;
      if (Object.keys(_add).length) {
        if (Object.isExtensible(_o)) Object.assign(_o, _add);
        else if (Object.isExtensible(messages)) messages[_k] = Object.freeze(Object.assign({}, _o, _add));
      }
    }
  }
})();


/* taione-share-result-i18n */
;(function(){
  var _sr = {"en":{"shareResult":"Share Result","shareCopied":"Result & link copied"},"en-AU":{"shareResult":"Share Result","shareCopied":"Result & link copied"},"en-CA":{"shareResult":"Share Result","shareCopied":"Result & link copied"},"en-GB":{"shareResult":"Share Result","shareCopied":"Result & link copied"},"en-NZ":{"shareResult":"Share Result","shareCopied":"Result & link copied"},"en-SG":{"shareResult":"Share Result","shareCopied":"Result & link copied"},"en-US":{"shareResult":"Share Result","shareCopied":"Result & link copied"},"zh-TW":{"shareResult":"分享結果","shareCopied":"已複製試算結果與連結"},"zh-HK":{"shareResult":"分享結果","shareCopied":"已複製試算結果與連結"},"zh-CN":{"shareResult":"分享结果","shareCopied":"已复制试算结果与链接"},"ja":{"shareResult":"結果を共有","shareCopied":"試算結果とリンクをコピーしました"},"ko":{"shareResult":"결과 공유","shareCopied":"계산 결과와 링크를 복사했습니다"},"de":{"shareResult":"Ergebnis teilen","shareCopied":"Ergebnis & Link kopiert"},"de-AT":{"shareResult":"Ergebnis teilen","shareCopied":"Ergebnis & Link kopiert"},"de-CH":{"shareResult":"Ergebnis teilen","shareCopied":"Ergebnis & Link kopiert"},"fr":{"shareResult":"Partager le résultat","shareCopied":"Résultat et lien copiés"},"fr-BE":{"shareResult":"Partager le résultat","shareCopied":"Résultat et lien copiés"},"fr-CA":{"shareResult":"Partager le résultat","shareCopied":"Résultat et lien copiés"},"fr-CH":{"shareResult":"Partager le résultat","shareCopied":"Résultat et lien copiés"},"es":{"shareResult":"Compartir resultado","shareCopied":"Resultado y enlace copiados"},"es-MX":{"shareResult":"Compartir resultado","shareCopied":"Resultado y enlace copiados"},"pt":{"shareResult":"Partilhar resultado","shareCopied":"Resultado e link copiados"},"pt-BR":{"shareResult":"Compartilhar resultado","shareCopied":"Resultado e link copiados"},"it":{"shareResult":"Condividi risultato","shareCopied":"Risultato e link copiati"},"nl":{"shareResult":"Resultaat delen","shareCopied":"Resultaat en link gekopieerd"},"nl-BE":{"shareResult":"Resultaat delen","shareCopied":"Resultaat en link gekopieerd"},"sv":{"shareResult":"Dela resultat","shareCopied":"Resultat och länk kopierade"},"da":{"shareResult":"Del resultat","shareCopied":"Resultat og link kopieret"},"nb":{"shareResult":"Del resultat","shareCopied":"Resultat og lenke kopiert"},"no":{"shareResult":"Del resultat","shareCopied":"Resultat og lenke kopiert"},"pl":{"shareResult":"Udostępnij wynik","shareCopied":"Skopiowano wynik i link"},"ar":{"shareResult":"مشاركة النتيجة","shareCopied":"تم نسخ النتيجة والرابط"},"hi":{"shareResult":"परिणाम साझा करें","shareCopied":"परिणाम और लिंक कॉपी किए गए"},"id":{"shareResult":"Bagikan Hasil","shareCopied":"Hasil & tautan disalin"},"ms":{"shareResult":"Kongsi Hasil","shareCopied":"Hasil & pautan disalin"},"th":{"shareResult":"แชร์ผลลัพธ์","shareCopied":"คัดลอกผลลัพธ์และลิงก์แล้ว"},"vi":{"shareResult":"Chia sẻ kết quả","shareCopied":"Đã sao chép kết quả và liên kết"},"fil":{"shareResult":"Ibahagi ang Resulta","shareCopied":"Nakopya ang resulta at link"},"tl":{"shareResult":"Ibahagi ang Resulta","shareCopied":"Nakopya ang resulta at link"},"ru":{"shareResult":"Поделиться","shareCopied":"Результат и ссылка скопированы"},"tr":{"shareResult":"Sonucu Paylaş","shareCopied":"Sonuç ve bağlantı kopyalandı"},"bn":{"shareResult":"ফলাফল শেয়ার করুন","shareCopied":"ফলাফল ও লিঙ্ক কপি হয়েছে"}};
  if (typeof messages === 'object' && messages) {
    for (var _k in messages) {
      if (!Object.prototype.hasOwnProperty.call(messages, _k)) continue;
      var _src = _sr[_k] || _sr[_k.split('-')[0]] || _sr.en;
      var _o = messages[_k];
      if (!_o || typeof _o !== 'object') continue;
      var _add = {};
      if (!_o.shareResult) _add.shareResult = _src.shareResult;
      if (!_o.shareCopied) _add.shareCopied = _src.shareCopied;
      if (Object.keys(_add).length) {
        if (Object.isExtensible(_o)) Object.assign(_o, _add);
        else if (Object.isExtensible(messages)) messages[_k] = Object.freeze(Object.assign({}, _o, _add));
      }
    }
  }
})();

if (typeof module !== 'undefined') {
  module.exports = { messages, matchLanguage, detectLanguage };
}
