'use strict';

const el = id => document.getElementById(id);
const STORAGE_LANG_KEY = 'ae-ejari-chiller.language';
const STORAGE_STATE_KEY = 'ae-ejari-chiller.state';

const languageSelect = el('language');
const dialog = document.querySelector('dialog');
const toast = el('toast');
const toastText = el('toastText');
const toastUndo = el('toastUndo');

let toastTimer = 0;
let undoSnapshot = null;
let activeTab = 'setup';
let state = loadInitialState();

function loadInitialState() {
  try {
    const raw = localStorage.getItem(STORAGE_STATE_KEY);
    if (raw) {
      const parsed = JSON.parse(raw);
      if (parsed && typeof parsed === 'object') return normalizeConfig(parsed);
    }
  } catch {}
  return normalizeConfig(SAMPLE_CONFIG);
}

function saveState() {
  try {
    localStorage.setItem(STORAGE_STATE_KEY, JSON.stringify(state));
  } catch {}
}

function showToast(message, durationMs = 2200, undoCfg = null) {
  if (!toast || !toastText) return;
  clearTimeout(toastTimer);
  toastText.textContent = String(message ?? '');
  if (undoCfg && toastUndo) {
    undoSnapshot = undoCfg;
    toastUndo.hidden = false;
  } else if (toastUndo) {
    undoSnapshot = null;
    toastUndo.hidden = true;
  }
  if (typeof toast.showPopover === 'function') {
    try { if (toast.matches(':popover-open')) toast.hidePopover(); } catch {}
    try { toast.showPopover(); } catch {}
  }
  toast.classList.add('show');
  toastTimer = setTimeout(() => {
    hideToast();
  }, durationMs);
}

function hideToast() {
  if (!toast) return;
  clearTimeout(toastTimer);
  toast.classList.remove('show');
  if (typeof toast.hidePopover === 'function') {
    try { if (toast.matches(':popover-open')) toast.hidePopover(); } catch {}
  }
  undoSnapshot = null;
  if (toastUndo) toastUndo.hidden = true;
}

if (toastUndo) {
  toastUndo.onclick = () => {
    if (!undoSnapshot) return;
    const prev = undoSnapshot;
    hideToast();
    state = normalizeConfig(prev);
    saveState();
    syncInputsFromState();
    renderResults();
    const t = currentMessages();
    showToast(t.restoredToast, 1800);
  };
}

let choice = matchLanguage(new URLSearchParams(location.search).get('lang'));
try { choice ||= matchLanguage(localStorage.getItem(STORAGE_LANG_KEY)); } catch {}

function currentLangCode() {
  return choice || detectLanguage(navigator.languages, navigator.language);
}

function currentMessages() {
  return messages[currentLangCode()] || messages.en;
}

el('version').textContent = RELEASE;
languageSelect.add(new Option('', 'auto'));
for (const [code, text] of Object.entries(messages)) {
  languageSelect.add(new Option(text.name, code));
}

function translate() {
  const code = currentLangCode();
  const t = messages[code] || messages.en;
  document.documentElement.lang = code;
  document.documentElement.dir = code === 'ar' ? 'rtl' : 'ltr';
  document.title = t.appTitle;
  languageSelect.options[0].textContent = t.auto;
  languageSelect.value = choice || 'auto';
  for (const id of ['language', 'help', 'close']) {
    const node = el(id);
    if (node) node.setAttribute('aria-label', t[id]);
  }
  for (const node of document.querySelectorAll('[data-text]')) {
    const key = node.dataset.text;
    if (t[key] !== undefined) node.textContent = t[key];
  }
  const moreApps = el('moreApps');
  if (moreApps) moreApps.setAttribute('aria-label', t.moreAppsAria);
  const fb = el('feedback');
  if (fb) {
    const ver = typeof RELEASE === 'string' ? RELEASE : 'v001';
    const params = new URLSearchParams({ app: 'ae-ejari-chiller', v: ver, lang: code });
    fb.setAttribute('href', 'https://peterkuo.github.io/webApps/feedback/?' + params.toString());
  }
  renderResults();
}

languageSelect.onchange = () => {
  choice = matchLanguage(languageSelect.value);
  try {
    if (choice) localStorage.setItem(STORAGE_LANG_KEY, choice);
    else localStorage.removeItem(STORAGE_LANG_KEY);
  } catch {}
  if (location.protocol !== 'file:') {
    const url = new URL(location.href);
    url.searchParams.delete('lang');
    history.replaceState(null, '', url);
  }
  translate();
};

window.addEventListener('languagechange', () => {
  if (!choice) translate();
});

el('help').onclick = () => dialog.showModal();

const shareBtn = el('share');
if (shareBtn) {
  shareBtn.onclick = async () => {
    const t = currentMessages();
    const url = /^https?:$/.test(location.protocol) ? location.origin + location.pathname : '';
    const title = document.title;
    const summary = url ? `${title} — ${url}` : title;
    if (typeof navigator.share === 'function') {
      try {
        await navigator.share(url ? { title, text: title, url } : { title, text: title });
        return;
      } catch (err) {
        if (err && err.name === 'AbortError') return;
      }
    }
    if (await copyText(summary)) {
      showToast(t.shareCopied);
    } else {
      showToast(t.shareFailed);
    }
  };
}

async function copyText(text) {
  if (navigator.clipboard && typeof navigator.clipboard.writeText === 'function') {
    try {
      await navigator.clipboard.writeText(text);
      return true;
    } catch {}
  }
  try {
    const area = document.createElement('textarea');
    area.value = text;
    area.setAttribute('readonly', '');
    area.style.position = 'fixed';
    area.style.opacity = '0';
    document.body.append(area);
    area.select();
    const ok = document.execCommand('copy');
    area.remove();
    return ok;
  } catch {
    return false;
  }
}

function syncTabUi() {
  const setupTab = el('tabSetupBtn');
  const breakdownTab = el('tabBreakdownBtn');
  const chequesTab = el('tabChequesBtn');
  const setupPanel = el('panelSetup');
  const breakdownPanel = el('panelBreakdown');
  const chequesPanel = el('panelCheques');
  const mobileHero = el('mobileHero');
  const heroCard = el('heroCard');
  const rightCol = document.querySelector('.right-col');

  const isSetup = activeTab === 'setup';
  const isBreakdown = activeTab === 'breakdown';
  const isCheques = activeTab === 'cheques';

  setupTab.setAttribute('aria-selected', String(isSetup));
  breakdownTab.setAttribute('aria-selected', String(isBreakdown));
  chequesTab.setAttribute('aria-selected', String(isCheques));

  setupPanel.classList.toggle('is-active', isSetup);
  breakdownPanel.classList.toggle('is-active', isBreakdown);
  chequesPanel.classList.toggle('is-active', isCheques);

  if (mobileHero) mobileHero.hidden = !isSetup;
  if (heroCard) heroCard.classList.toggle('is-hidden-mobile', !isBreakdown);
  if (rightCol) rightCol.classList.toggle('is-hidden-mobile', isSetup);
}

el('tabSetupBtn').onclick = () => {
  activeTab = 'setup';
  syncTabUi();
};
el('tabBreakdownBtn').onclick = () => {
  activeTab = 'breakdown';
  syncTabUi();
};
el('tabChequesBtn').onclick = () => {
  activeTab = 'cheques';
  syncTabUi();
};

function syncInputsFromState() {
  el('rentInput').value = String(state.annualRentAed);
  el('startDateInput').value = state.startDate;
  el('agencyMin5kChk').checked = state.agencyMin5k;
  el('muniExemptChk').checked = state.municipalityExempt;

  for (const btn of document.querySelectorAll('[data-rent]')) {
    btn.classList.toggle('is-active', Number(btn.dataset.rent) === state.annualRentAed);
  }
  for (const btn of document.querySelectorAll('[data-cheques]')) {
    btn.setAttribute('aria-pressed', String(Number(btn.dataset.cheques) === state.chequeCount));
  }
  for (const btn of document.querySelectorAll('[data-furnished]')) {
    btn.setAttribute('aria-pressed', String((btn.dataset.furnished === '1') === state.furnished));
  }
  for (const btn of document.querySelectorAll('[data-agency]')) {
    btn.setAttribute('aria-pressed', String(btn.dataset.agency === state.agencyMode));
  }
  for (const btn of document.querySelectorAll('[data-ejari]')) {
    btn.setAttribute('aria-pressed', String(btn.dataset.ejari === state.ejariChannel));
  }
  for (const btn of document.querySelectorAll('[data-prop]')) {
    btn.setAttribute('aria-pressed', String(btn.dataset.prop === state.propertyType));
  }
  for (const btn of document.querySelectorAll('[data-chiller]')) {
    btn.setAttribute('aria-pressed', String(btn.dataset.chiller === state.chillerMode));
  }
}

function renderResults() {
  const res = calculateDubaiRent(state);
  const t = currentMessages();

  const dueBanner = el('lawDueBanner');
  if (dueBanner) dueBanner.hidden = !isLawReviewDue();

  el('heroOutput').textContent = formatAed(res.moveInTotalFils);
  el('mobileHeroVal').textContent = formatAed(res.moveInTotalFils);
  el('mobileFirstChqVal').textContent = formatAed(res.firstChequeFils);
  el('mobileHousingVal').textContent = formatAed(res.housingFeeMonthlyFils);

  el('kpiDepositsVal').textContent = formatAed(res.refundableTotalFils);
  el('kpiFeesVal').textContent = formatAed(res.nonRefundableFeesFils);
  el('kpiHousingMoVal').textContent = formatAed(res.housingFeeMonthlyFils);
  el('kpiEffMonthlyVal').textContent = formatAed(res.effectiveMonthlyFils);

  el('valCheque1').textContent = formatAed(res.firstChequeFils);
  el('lblDeposit').textContent = `${t.rowDeposit} (${res.depositPct}%)`;
  el('valDeposit').textContent = formatAed(res.securityDepositFils);
  el('valAgencyBase').textContent = formatAed(res.agencyFeeBaseFils);
  el('valAgencyVat').textContent = formatAed(res.agencyVatFils);
  el('valEjari').textContent = formatAed(res.ejariFils);
  el('valDewaDep').textContent = formatAed(res.dewaDepositFils);
  el('valDewaAct').textContent = formatAed(res.dewaActivationFils);

  const showChiller = res.config.chillerMode === 'district';
  el('rowChillerDepWrap').hidden = !showChiller;
  el('rowChillerSetWrap').hidden = !showChiller;
  el('valChillerDep').textContent = formatAed(res.chillerDepositFils);
  el('valChillerSet').textContent = formatAed(res.chillerSetupFils);

  el('valMoveInTotal').textContent = formatAed(res.moveInTotalFils);
  el('valHousingAnnual').textContent = formatAed(res.housingFeeAnnualFils);
  el('valHousingMonthly').textContent = formatAed(res.housingFeeMonthlyFils);
  el('valRemainingRent').textContent = formatAed(res.remainingChequesFils);
  el('valYear1Sunk').textContent = formatAed(res.year1SunkCostFils);

  el('chequeCountBadge').textContent = `${res.cheques.length} ${t.chequeUnit}`;

  const tbody = el('chequeBody');
  tbody.textContent = '';
  for (const chq of res.cheques) {
    const tr = document.createElement('tr');
    const tdNo = document.createElement('td');
    tdNo.dir = 'ltr';
    tdNo.textContent = String(chq.index);
    const tdDate = document.createElement('td');
    tdDate.dir = 'ltr';
    tdDate.textContent = chq.dueDate;
    const tdAmt = document.createElement('td');
    tdAmt.className = 'num';
    tdAmt.dir = 'ltr';
    tdAmt.textContent = formatAed(chq.amountFils);
    tr.append(tdNo, tdDate, tdAmt);
    tbody.append(tr);
  }
}

function updateState(patch, skipInputSync = false) {
  state = normalizeConfig({ ...state, ...patch });
  saveState();
  if (!skipInputSync) syncInputsFromState();
  renderResults();
}

el('rentInput').addEventListener('input', () => {
  const raw = el('rentInput').value.trim();
  const parsed = raw === '' ? 0 : Number(raw);
  if (!Number.isFinite(parsed)) return;
  updateState({ annualRentAed: parsed }, true);
  for (const btn of document.querySelectorAll('[data-rent]')) {
    btn.classList.toggle('is-active', Number(btn.dataset.rent) === state.annualRentAed);
  }
});

el('rentDownBtn').onclick = () => updateState({ annualRentAed: Math.max(0, state.annualRentAed - 5000) });
el('rentUpBtn').onclick = () => updateState({ annualRentAed: state.annualRentAed + 5000 });

for (const btn of document.querySelectorAll('[data-rent]')) {
  btn.onclick = () => updateState({ annualRentAed: Number(btn.dataset.rent) });
}
for (const btn of document.querySelectorAll('[data-cheques]')) {
  btn.onclick = () => updateState({ chequeCount: Number(btn.dataset.cheques) });
}
for (const btn of document.querySelectorAll('[data-furnished]')) {
  btn.onclick = () => updateState({ furnished: btn.dataset.furnished === '1' });
}
for (const btn of document.querySelectorAll('[data-agency]')) {
  btn.onclick = () => updateState({ agencyMode: btn.dataset.agency });
}
for (const btn of document.querySelectorAll('[data-ejari]')) {
  btn.onclick = () => updateState({ ejariChannel: btn.dataset.ejari });
}
for (const btn of document.querySelectorAll('[data-prop]')) {
  btn.onclick = () => updateState({ propertyType: btn.dataset.prop });
}
for (const btn of document.querySelectorAll('[data-chiller]')) {
  btn.onclick = () => updateState({ chillerMode: btn.dataset.chiller });
}

el('startDateInput').addEventListener('change', () => {
  updateState({ startDate: el('startDateInput').value });
});
el('agencyMin5kChk').addEventListener('change', () => {
  updateState({ agencyMin5k: el('agencyMin5kChk').checked });
});
el('muniExemptChk').addEventListener('change', () => {
  updateState({ municipalityExempt: el('muniExemptChk').checked });
});

el('advToggleBtn').onclick = () => {
  const body = el('advBody');
  const next = body.hidden;
  body.hidden = !next;
  el('advToggleBtn').setAttribute('aria-expanded', String(next));
};

el('loadSampleBtn').onclick = () => {
  const prev = { ...state };
  state = normalizeConfig(SAMPLE_CONFIG);
  saveState();
  syncInputsFromState();
  renderResults();
  showToast(currentMessages().sampleLoaded, 3200, prev);
};

el('resetBtn').onclick = () => {
  const prev = { ...state };
  state = normalizeConfig({ ...SAMPLE_CONFIG, annualRentAed: 0 });
  saveState();
  syncInputsFromState();
  renderResults();
  showToast(currentMessages().resetToast, 3500, prev);
};

el('copySummaryBtn').onclick = async () => {
  const res = calculateDubaiRent(state);
  const t = currentMessages();
  const lines = [
    `${t.appTitle} (${LAW_META.region})`,
    `${t.rentLabel}: ${formatAed(res.annualRentFils)} (${res.cheques.length} ${t.chequeUnit})`,
    `${t.heroLabel}: ${formatAed(res.moveInTotalFils)}`,
    `- ${t.rowCheque1}: ${formatAed(res.firstChequeFils)}`,
    `- ${t.rowDeposit} (${res.depositPct}%): ${formatAed(res.securityDepositFils)}`,
    `- ${t.rowAgencyBase} + VAT: ${formatAed(res.agencyTotalFils)}`,
    `- ${t.rowEjari}: ${formatAed(res.ejariFils)}`,
    `- DEWA: ${formatAed(res.dewaDepositFils + res.dewaActivationFils)}`,
    `- ${t.rowHousingMonthly}: ${formatAed(res.housingFeeMonthlyFils)}`,
    t.disclaimerShort
  ];
  const ok = await copyText(lines.join('\n'));
  showToast(ok ? t.copiedToast : t.shareFailed);
};

el('exportCsvBtn').onclick = () => {
  const res = calculateDubaiRent(state);
  const t = currentMessages();
  const csv = buildScheduleCsv(res, {
    csvItem: t.csvItem,
    csvDue: t.csvDue,
    csvType: t.csvType,
    csvAmount: t.csvAmount,
    timingUpfront: t.timingUpfront,
    timingMonthly: t.timingMonthly,
    typeRent: t.typeRent,
    typeRefundable: t.typeRefundable,
    typeFee: t.typeFee,
    typeTotal: t.typeTotal,
    cheque1: t.rowCheque1,
    secDeposit: `${t.rowDeposit} (${res.depositPct}%)`,
    agencyFee: t.rowAgencyBase,
    agencyVat: t.rowAgencyVat,
    ejariFee: t.rowEjari,
    dewaDeposit: t.rowDewaDep,
    dewaActivation: t.rowDewaAct,
    chillerDeposit: t.rowChillerDep,
    chillerSetup: t.rowChillerSet,
    moveInTotal: t.rowMoveInTotal,
    housingFeeAnnual: t.rowHousingAnnual,
    chequePrefix: t.chequeUnit
  });
  const blob = new Blob([csv], { type: 'text/csv;charset=utf-8' });
  const url = URL.createObjectURL(blob);
  const link = document.createElement('a');
  link.setAttribute('href', url);
  link.setAttribute('download', `dubai-rent-ejari-${state.startDate}.csv`);
  document.body.append(link);
  link.click();
  link.remove();
  setTimeout(() => URL.revokeObjectURL(url), 1000);
  showToast(t.csvExported);
};

el('printBtn').onclick = () => {
  window.print();
};

const fatalRecoverBtn = el('fatalRecoverBtn');
if (fatalRecoverBtn) {
  fatalRecoverBtn.onclick = () => {
    try { localStorage.removeItem(STORAGE_STATE_KEY); } catch {}
    state = normalizeConfig(SAMPLE_CONFIG);
    syncInputsFromState();
    renderResults();
    const banner = el('fatalBanner');
    if (banner) banner.hidden = true;
  };
}

syncInputsFromState();
syncTabUi();
translate();
