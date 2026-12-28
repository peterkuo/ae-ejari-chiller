'use strict';

// Dubai Rent, Ejari, Agency VAT, DEWA & Municipality Housing Fee Engine
// All monetary values are computed in integer fils (1 AED = 100 fils) for zero rounding drift.

const LAW_META = Object.freeze({
  region: 'AE',
  taxYear: '2025-2026',
  effectiveFrom: '2025-01-01',
  reviewDue: '2026-12-31',
  authority: 'Dubai Land Department (RERA) · DEWA · Dubai Municipality',
  officialUrl: 'https://dubailand.gov.ae/'
});

const CHEQUE_OPTIONS = Object.freeze([1, 2, 4, 6, 12]);
const MAX_RENT_AED = 50_000_000;
const DEWA_APT_DEPOSIT_FILS = 200_000;     // AED 2,000 refundable
const DEWA_VILLA_DEPOSIT_FILS = 400_000;   // AED 4,000 refundable
const DEWA_ACTIVATION_FILS = 15_500;       // AED 155 (125 activation + 10 reg + 10 knowledge + 10 innovation)
const EJARI_REST_FILS = 17_775;            // AED 177.75 (100 reg + 10 knowledge + 10 innovation + 55 service + 2.75 VAT)
const EJARI_TRUSTEE_FILS = 21_975;         // AED 219.75 (100 reg + 10 knowledge + 10 innovation + 95 partner + 4.75 VAT)
const CHILLER_DEPOSIT_DEFAULT_FILS = 200_000; // AED 2,000 refundable district cooling deposit
const CHILLER_SETUP_DEFAULT_FILS = 10_000;    // AED 100 district cooling connection/admin
const AGENCY_MIN_FILS = 500_000;           // AED 5,000 optional market minimum floor

const SAMPLE_CONFIG = Object.freeze({
  annualRentAed: 85000,
  chequeCount: 4,
  startDate: '2026-01-01',
  furnished: false,
  agencyMode: 'standard',
  agencyMin5k: false,
  ejariChannel: 'rest',
  propertyType: 'apartment',
  chillerMode: 'free',
  municipalityExempt: false
});

function isLawReviewDue(nowMs = Date.now()) {
  const dueMs = Date.parse(LAW_META.reviewDue + 'T23:59:59Z');
  return Number.isFinite(dueMs) && nowMs > dueMs;
}

function clampRentAed(value, fallback = SAMPLE_CONFIG.annualRentAed) {
  const n = Number(value);
  if (!Number.isFinite(n)) return fallback;
  return Math.min(MAX_RENT_AED, Math.max(0, Math.round(n * 100) / 100));
}

function parseIsoDateUtc(str) {
  if (typeof str !== 'string') return { year: 2026, month: 0, day: 1 };
  const m = /^(\d{4})-(\d{2})-(\d{2})$/.exec(str.trim());
  if (!m) return { year: 2026, month: 0, day: 1 };
  const year = Math.min(2099, Math.max(2000, Number(m[1])));
  const month = Math.min(11, Math.max(0, Number(m[2]) - 1));
  const maxDay = daysInMonthUtc(year, month);
  const day = Math.min(maxDay, Math.max(1, Number(m[3])));
  return { year, month, day };
}

function daysInMonthUtc(year, monthZeroIndexed) {
  return new Date(Date.UTC(year, monthZeroIndexed + 1, 0)).getUTCDate();
}

function addMonthsUtc(base, monthsToAdd) {
  const totalMonths = base.year * 12 + base.month + monthsToAdd;
  const targetYear = Math.floor(totalMonths / 12);
  const targetMonth = ((totalMonths % 12) + 12) % 12;
  const maxDay = daysInMonthUtc(targetYear, targetMonth);
  const targetDay = Math.min(base.day, maxDay);
  const utcMs = Date.UTC(targetYear, targetMonth, targetDay);
  const dt = new Date(utcMs);
  const yyyy = dt.getUTCFullYear();
  const mm = String(dt.getUTCMonth() + 1).padStart(2, '0');
  const dd = String(dt.getUTCDate()).padStart(2, '0');
  return `${yyyy}-${mm}-${dd}`;
}

function normalizeStartDate(str) {
  const p = parseIsoDateUtc(str);
  return `${p.year}-${String(p.month + 1).padStart(2, '0')}-${String(p.day).padStart(2, '0')}`;
}

function normalizeConfig(input = {}) {
  const src = input && typeof input === 'object' ? input : {};
  const annualRentAed = clampRentAed(src.annualRentAed, SAMPLE_CONFIG.annualRentAed);
  const chequeCount = CHEQUE_OPTIONS.includes(Number(src.chequeCount)) ? Number(src.chequeCount) : 4;
  const startDate = normalizeStartDate(src.startDate || SAMPLE_CONFIG.startDate);
  const furnished = Boolean(src.furnished);
  const agencyMode = src.agencyMode === 'direct' ? 'direct' : 'standard';
  const agencyMin5k = Boolean(src.agencyMin5k);
  const ejariChannel = ['rest', 'trustee', 'none'].includes(src.ejariChannel) ? src.ejariChannel : 'rest';
  const propertyType = src.propertyType === 'villa' ? 'villa' : 'apartment';
  const chillerMode = src.chillerMode === 'district' ? 'district' : 'free';
  const municipalityExempt = Boolean(src.municipalityExempt);

  return {
    annualRentAed,
    chequeCount,
    startDate,
    furnished,
    agencyMode,
    agencyMin5k,
    ejariChannel,
    propertyType,
    chillerMode,
    municipalityExempt
  };
}

function buildChequeSchedule(annualRentFils, chequeCount, startDateStr) {
  const baseDate = parseIsoDateUtc(startDateStr);
  const stepMonths = 12 / chequeCount;
  const baseFils = Math.floor(annualRentFils / chequeCount);
  const remFils = annualRentFils % chequeCount;
  const cheques = [];

  for (let i = 0; i < chequeCount; i++) {
    const amountFils = baseFils + (i < remFils ? 1 : 0);
    cheques.push({
      index: i + 1,
      dueDate: addMonthsUtc(baseDate, i * stepMonths),
      amountFils
    });
  }
  return cheques;
}

function calculateDubaiRent(input) {
  const cfg = normalizeConfig(input);
  const annualRentFils = Math.round(cfg.annualRentAed * 100);
  const cheques = buildChequeSchedule(annualRentFils, cfg.chequeCount, cfg.startDate);

  const firstChequeFils = cheques[0].amountFils;
  const remainingChequesFils = annualRentFils - firstChequeFils;

  // 5% unfurnished or 10% furnished refundable security deposit
  const depositPct = cfg.furnished ? 10 : 5;
  const securityDepositFils = Math.round((annualRentFils * depositPct) / 100);

  // Agency fee: 5% (with optional AED 5,000 minimum floor) + 5% UAE VAT
  let agencyFeeBaseFils = 0;
  if (cfg.agencyMode === 'standard' && annualRentFils > 0) {
    agencyFeeBaseFils = Math.round((annualRentFils * 5) / 100);
    if (cfg.agencyMin5k && agencyFeeBaseFils < AGENCY_MIN_FILS) {
      agencyFeeBaseFils = AGENCY_MIN_FILS;
    }
  }
  const agencyVatFils = Math.round((agencyFeeBaseFils * 5) / 100);
  const agencyTotalFils = agencyFeeBaseFils + agencyVatFils;

  // Ejari registration fee
  const ejariFils = cfg.ejariChannel === 'rest'
    ? EJARI_REST_FILS
    : cfg.ejariChannel === 'trustee'
      ? EJARI_TRUSTEE_FILS
      : 0;

  // DEWA deposit (2,000 apartment / 4,000 villa) + activation (155)
  const dewaDepositFils = cfg.propertyType === 'villa' ? DEWA_VILLA_DEPOSIT_FILS : DEWA_APT_DEPOSIT_FILS;
  const dewaActivationFils = DEWA_ACTIVATION_FILS;

  // Chiller / District cooling
  const chillerDepositFils = cfg.chillerMode === 'district' ? CHILLER_DEPOSIT_DEFAULT_FILS : 0;
  const chillerSetupFils = cfg.chillerMode === 'district' ? CHILLER_SETUP_DEFAULT_FILS : 0;

  // Totals
  const refundableTotalFils = securityDepositFils + dewaDepositFils + chillerDepositFils;
  const nonRefundableFeesFils = agencyTotalFils + ejariFils + dewaActivationFils + chillerSetupFils;
  const moveInExclFirstChequeFils = refundableTotalFils + nonRefundableFeesFils;
  const moveInTotalFils = firstChequeFils + moveInExclFirstChequeFils;

  // Dubai Municipality Housing Fee: 5% of annual rent billed over 12 DEWA bills
  const housingFeeAnnualFils = cfg.municipalityExempt ? 0 : Math.round((annualRentFils * 5) / 100);
  const housingFeeMonthlyFils = Math.round(housingFeeAnnualFils / 12);

  // Year-1 true sunk cost & total cash outlay
  const year1SunkCostFils = annualRentFils + nonRefundableFeesFils + housingFeeAnnualFils;
  const year1TotalCashFils = year1SunkCostFils + refundableTotalFils;
  const effectiveMonthlyFils = Math.round(year1SunkCostFils / 12);

  return {
    config: cfg,
    annualRentFils,
    cheques,
    firstChequeFils,
    remainingChequesFils,
    depositPct,
    securityDepositFils,
    agencyFeeBaseFils,
    agencyVatFils,
    agencyTotalFils,
    ejariFils,
    dewaDepositFils,
    dewaActivationFils,
    chillerDepositFils,
    chillerSetupFils,
    refundableTotalFils,
    nonRefundableFeesFils,
    moveInExclFirstChequeFils,
    moveInTotalFils,
    housingFeeAnnualFils,
    housingFeeMonthlyFils,
    year1SunkCostFils,
    year1TotalCashFils,
    effectiveMonthlyFils
  };
}

function formatAed(fils, showDecimals = 'auto') {
  const n = Math.round(Number(fils) || 0);
  const sign = n < 0 ? '-' : '';
  const abs = Math.abs(n);
  const whole = Math.floor(abs / 100);
  const cents = abs % 100;
  const wholeStr = whole.toLocaleString('en-US');
  const includeDecimals = showDecimals === true || (showDecimals === 'auto' && cents !== 0);
  return includeDecimals
    ? `${sign}AED ${wholeStr}.${String(cents).padStart(2, '0')}`
    : `${sign}AED ${wholeStr}`;
}

function escapeCsvCell(value) {
  const str = String(value ?? '');
  const safe = /^[=+\-@\t\r]/.test(str) ? `'${str}` : str;
  return `"${safe.replace(/"/g, '""')}"`;
}

function buildScheduleCsv(res, labels) {
  const L = labels || {};
  const rows = [
    [L.csvItem || 'Item', L.csvDue || 'Timing / Date', L.csvType || 'Category', L.csvAmount || 'Amount (AED)'],
    [L.cheque1 || 'Rent Cheque #1', res.cheques[0].dueDate, L.typeRent || 'Rent', (res.firstChequeFils / 100).toFixed(2)],
    [L.secDeposit || 'Security Deposit', L.timingUpfront || 'Move-in', L.typeRefundable || 'Refundable', (res.securityDepositFils / 100).toFixed(2)],
    [L.agencyFee || 'Agency Fee (5%)', L.timingUpfront || 'Move-in', L.typeFee || 'Non-refundable', (res.agencyFeeBaseFils / 100).toFixed(2)],
    [L.agencyVat || 'UAE VAT on Agency (5%)', L.timingUpfront || 'Move-in', L.typeFee || 'Non-refundable', (res.agencyVatFils / 100).toFixed(2)],
    [L.ejariFee || 'Ejari Registration', L.timingUpfront || 'Move-in', L.typeFee || 'Non-refundable', (res.ejariFils / 100).toFixed(2)],
    [L.dewaDeposit || 'DEWA Security Deposit', L.timingUpfront || 'Move-in', L.typeRefundable || 'Refundable', (res.dewaDepositFils / 100).toFixed(2)],
    [L.dewaActivation || 'DEWA Activation', L.timingUpfront || 'Move-in', L.typeFee || 'Non-refundable', (res.dewaActivationFils / 100).toFixed(2)],
    [L.chillerDeposit || 'Chiller Deposit', L.timingUpfront || 'Move-in', L.typeRefundable || 'Refundable', (res.chillerDepositFils / 100).toFixed(2)],
    [L.chillerSetup || 'Chiller Setup', L.timingUpfront || 'Move-in', L.typeFee || 'Non-refundable', (res.chillerSetupFils / 100).toFixed(2)],
    [L.moveInTotal || 'Total Upfront Move-In', L.timingUpfront || 'Move-in', L.typeTotal || 'Total', (res.moveInTotalFils / 100).toFixed(2)],
    [L.housingFeeAnnual || 'Dubai Municipality Housing Fee (5%/yr)', L.timingMonthly || '12 DEWA bills', L.typeFee || 'Non-refundable', (res.housingFeeAnnualFils / 100).toFixed(2)]
  ];
  for (const chq of res.cheques) {
    rows.push([
      `${L.chequePrefix || 'Rent Cheque'} #${chq.index}`,
      chq.dueDate,
      L.typeRent || 'Rent',
      (chq.amountFils / 100).toFixed(2)
    ]);
  }
  return '\uFEFF' + rows.map(r => r.map(escapeCsvCell).join(',')).join('\r\n');
}

if (typeof module !== 'undefined') {
  module.exports = {
    LAW_META,
    CHEQUE_OPTIONS,
    SAMPLE_CONFIG,
    DEWA_APT_DEPOSIT_FILS,
    DEWA_VILLA_DEPOSIT_FILS,
    DEWA_ACTIVATION_FILS,
    EJARI_REST_FILS,
    EJARI_TRUSTEE_FILS,
    CHILLER_DEPOSIT_DEFAULT_FILS,
    CHILLER_SETUP_DEFAULT_FILS,
    AGENCY_MIN_FILS,
    isLawReviewDue,
    clampRentAed,
    daysInMonthUtc,
    addMonthsUtc,
    normalizeStartDate,
    normalizeConfig,
    buildChequeSchedule,
    calculateDubaiRent,
    formatAed,
    escapeCsvCell,
    buildScheduleCsv
  };
}
