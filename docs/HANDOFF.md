# HANDOFF — ae-ejari-chiller

- **Status**: `PUBLISHED_UPGRADED` (published legacy repo upgraded to `calculator-kit v1.2` / locked `v1.1.0-shell`, release `v002`)
- **Updated**: `2027-01-01`
- **Shell**: `calculator-kit v1.1.0` / locked `v1.1.0-shell` (`SHELL_VERIFIED: true`)
- **Law Spec**: `docs/LAW-SPEC.md` — `R0-VERIFIED` (`check-law-spec.mjs --require-r0-verified` PASS)
- **T2 Statutory Fixes**:
  - Case 3 (`ejariChannel = trustee_center`): corrected Ejari Trustee Center fee from legacy `AED 219.75` to `AED 220.00` (22,000 fils).
  - Case 4 (`annualChillerFeeAed`): added numeric annual chiller/district cooling input (`0.00`..`1,000,000.00` AED), automatic `AED 2,000.00` refundable chiller deposit when `> 0`, and exact `effectiveAnnualCostAed = annualRentAed + ejariFeeAed + housingFeeAnnualAed + annualChillerFeeAed`.
- **Test Profile**: [tools/test-profile.json](../tools/test-profile.json) (`R219 confirmed v002`)
- **Oracles**: 34 independent hand-calculated cases (`tools/oracles/compact.json` -> `tools/oracles/index.json` + `tools/r230-probes.json`)
- **Hard Gates**: All 8/8 gates verified via `run-all-gates.mjs ae-ejari-chiller`
- **Independent Jury 2.2 Audit**: **97 / 100 PASS** (Round 2; Round 1 was 87/100 due to 360px `.mobile-summary-strip` ellipsis truncation, fixed by moving `(AED)` to strip labels + localized `perMonthUnit`; 0 P0 / 0 P1 / 0 P2)
