/* Auto-generated single-engine calc.js by webapp-kit/tools/compile-calc.mjs (v1.2).
 * Source of truth: tools/calculator-kit/descriptor.json -> calc-descriptor.js + calc-kit.js.
 */
(function (root, factory) {
  const api = factory(root);
  if (typeof module === 'object' && module.exports) {
    module.exports = api;
  }
  root.aeEjariChillerCalc = api;
})(typeof globalThis !== 'undefined' ? globalThis : this, (root) => {
  'use strict';

  const CK = (typeof module === 'object' && module.exports)
    ? require('./calc-kit.js')
    : root.CalculatorKit;
  const DESC = (typeof module === 'object' && module.exports)
    ? require('./calc-descriptor.js')
    : root.CalculatorDescriptor;

  if (!CK || !DESC) {
    throw new Error('ae-ejari-chiller: calc-kit.js and calc-descriptor.js must be loaded before calc.js');
  }

  const engine = CK.createCalculatorEngine(DESC);

  const LAW_META = Object.freeze({
    ruleSetId: "ae-ejari-chiller-2026",
    region: "AE",
    taxYear: 2026,
    effectiveFrom: "2026-01-01",
    effectiveTo: "2026-12-31",
    reviewDue: "2027-01-15",
    authority: "Dubai Land Department (DLD / RERA) · DEWA · Federal Tax Authority (FTA)",
    officialUrl: "https://dubailand.gov.ae/en/eservices/ejari-registration/",
    currency: "AED",
    timeZone: "Asia/Dubai"
  });

  const STORAGE_KEYS = Object.freeze({
    stateV2: 'ae-ejari-chiller-state-v2',
    mirrorV2: 'ae-ejari-chiller-mirror-v2',
    optIn: 'ae-ejari-chiller-optin-v2',
    optInGen: 'ae-ejari-chiller-optingen-v2',
    lang: 'ae-ejari-chiller-lang-v1'
  });

  const DEFAULTS = Object.freeze({
  "annualRentAed": "100000.00",
  "annualChillerFeeAed": "0.00",
  "furnished": "false",
  "ejariChannel": "online_rest",
  "chequeCount": "4",
  "propertyType": "apartment",
  "brokerageMode": "standard_5pct_vat"
});

  const PRESETS = Object.freeze({
  "apt100k": {
    "annualRentAed": "100000.00",
    "annualChillerFeeAed": "0.00",
    "furnished": "false",
    "ejariChannel": "online_rest",
    "chequeCount": "4",
    "propertyType": "apartment",
    "brokerageMode": "standard_5pct_vat"
  },
  "furn120k": {
    "annualRentAed": "120000.00",
    "annualChillerFeeAed": "0.00",
    "furnished": "true",
    "ejariChannel": "online_rest",
    "chequeCount": "4",
    "propertyType": "apartment",
    "brokerageMode": "standard_5pct_vat"
  },
  "chiller90k": {
    "annualRentAed": "90000.00",
    "annualChillerFeeAed": "6000.00",
    "furnished": "false",
    "ejariChannel": "online_rest",
    "chequeCount": "4",
    "propertyType": "apartment",
    "brokerageMode": "standard_5pct_vat"
  },
  "villa240k": {
    "annualRentAed": "240000.00",
    "annualChillerFeeAed": "0.00",
    "furnished": "false",
    "ejariChannel": "trustee_center",
    "chequeCount": "2",
    "propertyType": "villa",
    "brokerageMode": "standard_5pct_vat"
  }
});

  const DEFAULT_EVAL_DATE = '2026-06-01';

  function createDefaultRuntimeState() {
    return { ...DEFAULTS };
  }

  function normalizeOutputVal(v) {
    if (typeof v === 'bigint') {
      const n = Number(v);
      return Number.isSafeInteger(n) ? n : v.toString();
    }
    return v;
  }

  function evaluate(input, options) {
    if (!input || typeof input !== 'object' || Array.isArray(input)) {
      return { ok: false, reason: 'invalid-input', errorField: null, errors: [] };
    }
    const evalDate = (options && Object.prototype.hasOwnProperty.call(options, 'evaluationDate') && options.evaluationDate !== undefined)
      ? options.evaluationDate
      : DEFAULT_EVAL_DATE;

    const res = engine.evaluate(input, { evaluationDate: evalDate });
    if (!res || !res.actionsAllowed) {
      const firstErr = Array.isArray(res?.errors) && res.errors.length ? res.errors[0] : null;
      return {
        ok: false,
        reason: res?.reason || firstErr?.code || 'validation-error',
        errorField: res?.errorField || firstErr?.field || (res?.reason === 'invalid-evaluation-date' ? 'evaluationDate' : null),
        errors: res?.errors || []
      };
    }

    const out = {
      ok: true,
      ruleSetId: res.snapshot.ruleSetId,
      evaluationDate: res.snapshot.evaluationDate
    };
    for (const [k, v] of Object.entries(res.snapshot.outputs || {})) {
      out[k] = normalizeOutputVal(v);
    }
    return out;
  }

  function evaluateRuntimeWithDrafts(state, drafts, options) {
    const merged = { ...(state || DEFAULTS), ...(drafts || {}) };
    return evaluate(merged, options);
  }

  function isValidStateV2(raw) {
    if (!raw || typeof raw !== 'object' || Array.isArray(raw)) return false;
    for (const k of Object.keys(DEFAULTS)) {
      if (!Object.prototype.hasOwnProperty.call(raw, k)) return false;
      if (typeof raw[k] !== 'string' && typeof raw[k] !== 'number') return false;
    }
    return evaluate(raw).ok === true;
  }

  return Object.freeze({
    LAW_META,
    STORAGE_KEYS,
    DEFAULTS,
    PRESETS,
    DEFAULT_EVAL_DATE,
    createDefaultRuntimeState,
    isValidStateV2,
    compute: evaluate,
    computeAeEjariChiller: evaluate,
    evaluateRuntimeWithDrafts
  });
});
