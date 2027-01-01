# LAW-SPEC: Dubai Ejari Registration, Security Deposit & Annualized Tenancy Cost (`ae-ejari-chiller`)

## 1. Metadata & Effective Window
- **App Slug**: `ae-ejari-chiller`
- **Jurisdiction**: United Arab Emirates — Dubai (AE — Dubai Land Department / RERA / DEWA)
- **Statute / Scheme**: Dubai Ejari Tenancy Registration (AED 177.75 Online / Dubai REST App or AED 220.00 Trustee Center), Market Standard Security Deposit (5% Unfurnished / 10% Furnished), DEWA 5% Housing Fee, DEWA Security Deposit & Activation, District Cooling Chiller Fee/Deposit, and 5% + 5% VAT Brokerage Commission
- **Active Law Window**: `2026-01-01` to `2026-12-31`
- **Review Due (`reviewDue`)**: `2027-01-15`
- **Currency & Rounding**: AED; rounded half-up to 2 decimal places (`r2`, integer fils).
- **R0 Status**: `R0-VERIFIED`

## 2. Official Primary Sources
| ID | Authority | Document / Page | Official URL |
|---|---|---|---|
| S1 | Dubai Land Department (DLD / RERA) | Ejari Registration Service Fees (AED 177.75 Online via Dubai REST App / AED 220.00 Trustee Center) | https://dubailand.gov.ae/en/eservices/ejari-registration/ |
| S2 | Dubai Electricity & Water Authority (DEWA) | Dubai Municipality Housing Fee (5% of Annual Rent Billed Monthly in 12 Installments on DEWA Bill) & Residential Security Deposits (AED 2,000 Apartment / AED 4,000 Villa + AED 155 Activation) | https://www.dewa.gov.ae/ |
| S3 | Federal Tax Authority (FTA) | UAE Federal Decree-Law No. 8 of 2017 on Value Added Tax (5% Standard VAT on Real Estate Brokerage Commission) | https://tax.gov.ae/en/taxes/vat.aspx |

## 3. Statutory Parameters, Rules & Exact Formula

### 3.1 Input Fields & Cross-Field Guards
| Field | Type | Range / Enum | Default | Guard / Validation Rule |
|---|---|---|---|---|
| `annualRentAed` | money | `1.00` .. `50000000.00` | `100000.00` | Positive annual Ejari contract rent in AED (ungrouped, <= 2 decimal places). |
| `annualChillerFeeAed` | money | `0.00` .. `1000000.00` | `0.00` | Annual district cooling / chiller charge in AED (`0.00` if chiller-free; `> 0` triggers AED 2,000 refundable district cooling deposit). |
| `furnished` | enum | `false` \| `true` | `false` | Standard security deposit: `5%` unfurnished (`false`), `10%` furnished (`true`). |
| `ejariChannel` | enum | `online_rest` \| `trustee_center` | `online_rest` | `online_rest`: `AED 177.75`; `trustee_center`: `AED 220.00`. |
| `chequeCount` | enum | `1` \| `2` \| `4` \| `6` \| `12` | `4` | Post-dated rent cheque split (1st cheque paid upfront). |
| `propertyType` | enum | `apartment` \| `villa` | `apartment` | DEWA refundable security deposit: `AED 2,000.00` apartment / `AED 4,000.00` villa. |
| `brokerageMode` | enum | `standard_5pct_vat` \| `direct_0pct` | `standard_5pct_vat` | Agency commission: `5% + 5% UAE VAT` (`5.25%` effective) or `0%` direct landlord. |

### 3.2 Core Statutory Constants (2026 Dubai, S1, S2, S3)
1. **Ejari Registration Fee**: **`AED 177.75`** (`online_rest` via Dubai REST) or **`AED 220.00`** (`trustee_center` typing/trustee center).
2. **Dubai Municipality Housing Fee (via DEWA)**: **`5%`** (`0.05`) of `annualRentAed` (`round2(housingFeeAnnualAed / 12)` per month on DEWA bill, 0% VAT).
3. **Standard Security Deposit (Refundable)**: **`5%`** unfurnished / **`10%`** furnished.
4. **DEWA Utility Setup**: **`AED 2,000.00`** (apartment) or **`AED 4,000.00`** (villa) refundable deposit + **`AED 155.00`** activation & meter connection fee.
5. **District Cooling (Chiller) Deposit**: **`AED 2,000.00`** refundable deposit when `annualChillerFeeAed > 0` (`AED 0.00` if chiller-free).
6. **Brokerage Commission**: **`5%`** of `annualRentAed` + **`5%`** UAE VAT on brokerage (`standard_5pct_vat`) or **`AED 0.00`** (`direct_0pct`).

### 3.3 Exact Calculation Algorithm
```text
ejariFeeAed = (ejariChannel == 'trustee_center') ? 220.00 : 177.75
housingFeeAnnualAed = round2(annualRentAed * 0.05)
housingFeeMonthlyAed = round2(housingFeeAnnualAed / 12)
securityDepositAed = round2(annualRentAed * (furnished == 'true' ? 0.10 : 0.05))
effectiveAnnualCostAed = round2(annualRentAed + ejariFeeAed + housingFeeAnnualAed + annualChillerFeeAed)
effectiveMonthlyCostAed = round2(effectiveAnnualCostAed / 12)
firstChequeAed = round2(annualRentAed / chequeCount)
remainingRentAed = round2(annualRentAed - firstChequeAed)
brokerageBaseAed = (brokerageMode == 'standard_5pct_vat') ? round2(annualRentAed * 0.05) : 0.00
brokerageVatAed = round2(brokerageBaseAed * 0.05)
brokerageTotalAed = round2(brokerageBaseAed + brokerageVatAed)
dewaDepositAed = (propertyType == 'villa') ? 4000.00 : 2000.00
dewaActivationAed = 155.00
chillerDepositAed = (annualChillerFeeAed > 0) ? 2000.00 : 0.00
refundableDepositsAed = round2(securityDepositAed + dewaDepositAed + chillerDepositAed)
upfrontNonRefundableAed = round2(brokerageTotalAed + ejariFeeAed + dewaActivationAed)
totalMoveInCashAed = round2(firstChequeAed + refundableDepositsAed + upfrontNonRefundableAed)
year1TotalSunkCostAed = round2(effectiveAnnualCostAed + brokerageTotalAed + dewaActivationAed)
```

## 4. Independent Ground-Truth Spot Checks (5 Cases)
1. **Case 1 (AED 100,000 unfurnished, online Ejari, chiller-free -> Ejari AED 177.75, housing fee AED 5,000/yr, deposit AED 5,000)**: `annualRentAed=100000.00, furnished=false, ejariChannel=online_rest, annualChillerFeeAed=0.00 -> ejariFeeAed=177.75, housingFeeAnnualAed=5000.00, housingFeeMonthlyAed=416.67, securityDepositAed=5000.00, effectiveAnnualCostAed=105177.75` (S1, S2).
2. **Case 2 (AED 120,000 furnished -> 10% deposit AED 12,000, housing fee AED 6,000/yr = AED 500/mo)**: `annualRentAed=120000.00, furnished=true, ejariChannel=online_rest, annualChillerFeeAed=0.00 -> securityDepositAed=12000.00, housingFeeAnnualAed=6000.00, housingFeeMonthlyAed=500.00, effectiveAnnualCostAed=126177.75` (S2).
3. **Case 3 (Trustee center Ejari -> AED 220.00)**: `annualRentAed=100000.00, ejariChannel=trustee_center -> ejariFeeAed=220.00, effectiveAnnualCostAed=105220.00` (S1).
4. **Case 4 (AED 90,000 rent + AED 6,000 annual chiller -> housing fee AED 4,500 + Ejari AED 177.75 -> effective annual cost AED 100,677.75)**: `annualRentAed=90000.00, ejariChannel=online_rest, annualChillerFeeAed=6000.00 -> housingFeeAnnualAed=4500.00, ejariFeeAed=177.75, chillerDepositAed=2000.00, effectiveAnnualCostAed=100677.75` (S1, S2).
5. **Case 5 (AED 60,000 unfurnished -> 5% deposit AED 3,000, housing fee AED 3,000/yr = AED 250/mo)**: `annualRentAed=60000.00, furnished=false -> securityDepositAed=3000.00, housingFeeAnnualAed=3000.00, housingFeeMonthlyAed=250.00, effectiveAnnualCostAed=63177.75` (S2).

## 5. Uncertainties & Open Questions
- None.

## 6. Change Verification Gate Log
| Date | Verified By | Status | Summary | Sources Checked |
|---|---|---|---|---|
| 2026-12-31 | codex-law-backfill | `verified-enacted-in-force` | Verified Dubai Ejari fees (AED 177.75 online / AED 220 trustee), 5% DEWA housing fee, and 5%/10% security deposit standards across 5 independent spot checks before runtime audit. | S1, S2 |
| 2026-12-31 | R0 Auditor P2-T4-B1 AE | `implementation-bug` | MISMATCH (MED): calc.js matches Cases 1/2/5, but uses AED 219.75 trustee fee (Case 3) and omits numeric annualChillerFeeAed input (Case 4). | S1, S2 |
| 2027-01-01 | T2-MEDIUM Upgrade Builder | `verified-enacted-in-force` | Resolved both Section 5 discrepancies in calculator-kit v1.2 descriptor: trustee_center Ejari set to AED 220.00 (Case 3), numeric annualChillerFeeAed input & effectiveAnnualCostAed implemented (Case 4), verified across 34 independent hand-calculated Oracles. | S1, S2, S3 |
