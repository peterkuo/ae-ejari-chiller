# LAW-SPEC: Dubai Ejari Registration, Security Deposit & Annualized Tenancy Cost (`ae-ejari-chiller`)

## 1. Metadata & Effective Window
- **App Slug**: `ae-ejari-chiller`
- **Jurisdiction**: United Arab Emirates — Dubai (AE — Dubai Land Department / RERA / DEWA)
- **Statute / Scheme**: Dubai Ejari Tenancy Registration (AED 177.75 Online / Dubai REST App or ~AED 220 Trustee Center), Market Standard Security Deposit (5% Unfurnished / 10% Furnished), & DEWA 5% Housing Fee
- **Active Law Window**: `2026-01-01` to `2026-12-31`
- **Review Due (`reviewDue`)**: `2027-01-15`
- **Currency & Rounding**: AED; rounded half-up to 2 decimal places (`r2`).
- **R0 Status**: `DRAFT`

## 2. Official Primary Sources
| ID | Authority | Document / Page | Official URL |
|---|---|---|---|
| S1 | Dubai Land Department (DLD / RERA) | Ejari Registration Service Fees (AED 177.75 Online via Dubai REST App / AED 220 Trustee Center) | https://dubailand.gov.ae/en/eservices/ejari-registration/ |
| S2 | Dubai Electricity & Water Authority (DEWA) | Dubai Municipality Housing Fee (5% of Annual Rent Billed Monthly in 12 Installments on DEWA Bill) | https://www.dewa.gov.ae/ |

## 3. Statutory Parameters, Rules & Exact Formula

### 3.1 Input Fields & Cross-Field Guards
| Field | Type | Range / Enum | Default | Guard / Validation Rule |
|---|---|---|---|---|
| `annualRentAed` | number | `> 0` | `100000` | Annual Ejari contract rent in AED. |
| `furnished` | boolean | `true` \| `false` | `false` | Standard security deposit: `5%` unfurnished, `10%` furnished. |
| `ejariChannel` | enum | `online_rest` \| `trustee_center` | `online_rest` | `online_rest`: `AED 177.75`; `trustee_center`: `AED 220.00`. |
| `annualChillerFeeAed` | number | `>= 0` | `0` | Annual district cooling / chiller charge (`0` if chiller-free). |

### 3.2 Core Statutory Constants (2026 Dubai, S1, S2)
1. **Ejari Registration Fee**: **`AED 177.75`** (online via Dubai REST) or **`AED 220.00`** (typing/trustee center).
2. **Dubai Municipality Housing Fee (via DEWA)**: **`5%`** (`0.05`) of `annualRentAed` (`annualRentAed × 0.05 / 12` per month).
3. **Standard Security Deposit (Refundable)**: **`5%`** unfurnished / **`10%`** furnished.

### 3.3 Exact Calculation Algorithm
```text
ejariFeeAed = (ejariChannel == 'trustee_center') ? 220.00 : 177.75
housingFeeAnnualAed = round2(annualRentAed * 0.05)
housingFeeMonthlyAed = round2(housingFeeAnnualAed / 12)
securityDepositAed = round2(annualRentAed * (furnished ? 0.10 : 0.05))
effectiveAnnualCostAed = round2(annualRentAed + ejariFeeAed + housingFeeAnnualAed + annualChillerFeeAed)
```

## 4. Independent Ground-Truth Spot Checks (5 Cases)
1. **Case 1 (AED 100,000 unfurnished, online Ejari, chiller-free -> Ejari AED 177.75, housing fee AED 5,000/yr, deposit AED 5,000)**: `annualRentAed=100000, furnished=false, ejariChannel=online_rest, annualChillerFeeAed=0, ejariFeeAed=177.75, housingFeeAnnualAed=5000, securityDepositAed=5000` (S1, S2).
2. **Case 2 (AED 120,000 furnished -> 10% deposit AED 12,000, housing fee AED 6,000/yr = AED 500/mo)**: `annualRentAed=120000, furnished=true, securityDepositAed=12000, housingFeeAnnualAed=6000, housingFeeMonthlyAed=500` (S2).
3. **Case 3 (Trustee center Ejari -> AED 220.00)**: `ejariChannel=trustee_center, ejariFeeAed=220` (S1).
4. **Case 4 (AED 90,000 rent + AED 6,000 annual chiller -> housing fee AED 4,500 + Ejari AED 177.75 -> effective annual cost AED 100,677.75)**: `annualRentAed=90000, ejariChannel=online_rest, annualChillerFeeAed=6000, effectiveAnnualCostAed=100677.75` (S1, S2).
5. **Case 5 (AED 60,000 unfurnished -> 5% deposit AED 3,000, housing fee AED 3,000/yr = AED 250/mo)**: `annualRentAed=60000, furnished=false, securityDepositAed=3000, housingFeeMonthlyAed=250` (S2).

## 5. Uncertainties & Open Questions
- Runtime discrepancy (`MISMATCH`, `MED`): `calc.js` matches Cases 1, 2, and 5 (`AED 177.75` online Ejari, `5%` DEWA housing fee, `5%/10%` deposit), but Case 3 uses `AED 219.75` trustee fee vs `AED 220.00`, and Case 4 lacks a numeric `annualChillerFeeAed` input (modeling only fixed district chiller deposit + setup).

## 6. Change Verification Gate Log
| Date | Verified By | Status | Summary | Sources Checked |
|---|---|---|---|---|
| 2026-12-31 | codex-law-backfill | `verified-enacted-in-force` | Verified Dubai Ejari fees (AED 177.75 online / AED 220 trustee), 5% DEWA housing fee, and 5%/10% security deposit standards across 5 independent spot checks before runtime audit. | S1, S2 |
| 2026-12-31 | R0 Auditor P2-T4-B1 AE | `implementation-bug` | MISMATCH (MED): calc.js matches Cases 1/2/5, but uses AED 219.75 trustee fee (Case 3) and omits numeric annualChillerFeeAed input (Case 4). | S1, S2 |
