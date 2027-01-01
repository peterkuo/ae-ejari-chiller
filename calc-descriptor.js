'use strict';
// Auto-generated calculator-kit descriptor payload for classic script & CommonJS adapters.
(function (root) {
  const descriptor = Object.freeze({
  "schemaVersion": "1.0.0",
  "id": "ae-ejari-chiller",
  "revision": "1.2.0",
  "mode": "production",
  "templates": [
    "A",
    "B"
  ],
  "crossPeriodPolicy": "eventDate",
  "LAW_META": {
    "region": "AE",
    "jurisdiction": "United Arab Emirates — Dubai (DLD / RERA / DEWA / FTA)",
    "taxYear": 2026,
    "effectiveFrom": "2026-01-01",
    "effectiveTo": "2026-12-31",
    "reviewDue": "2027-01-15",
    "authority": "Dubai Land Department (DLD / RERA) · DEWA · Federal Tax Authority (FTA)",
    "officialUrl": "https://dubailand.gov.ae/en/eservices/ejari-registration/",
    "checkedAt": "2027-01-01",
    "timeZone": "Asia/Dubai",
    "sources": [
      "Dubai Land Department (DLD / RERA) — Ejari Tenancy Registration Service Fees: AED 177.75 online via Dubai REST App or AED 220.00 via Real Estate Services Trustee Center.",
      "Dubai Electricity & Water Authority (DEWA) — Dubai Municipality Housing Fee (5% of annual Ejari rent billed over 12 monthly DEWA bills, 0% VAT) and Residential Security Deposits (AED 2,000 Apartment / AED 4,000 Villa + AED 155 activation).",
      "Federal Tax Authority (FTA) — UAE Federal Decree-Law No. 8 of 2017 on VAT: 5% standard VAT on standard 5% real estate brokerage commission (5.25% effective)."
    ],
    "exclusions": [
      "Does not model monthly metered DEWA electricity/water/sewerage consumption slabs (covered separately by ae-dewa-bill) or commercial Ejari lease schedules.",
      "Does not include optional landlord-specific agency minimum floors (e.g. AED 5,000) or municipality housing fee waivers for UAE National owner-occupiers."
    ],
    "assumptions": [
      "All AED amounts are computed in exact integer fils (1 AED = 100 fils) with HALF_UP rounding to 2 decimal places.",
      "Standard refundable security deposit is 5% unfurnished or 10% furnished; district cooling deposit of AED 2,000 applies when annualChillerFeeAed > 0."
    ]
  },
  "privacy": {
    "storage": "optIn",
    "share": "none",
    "shareFields": [],
    "allowSensitiveShare": false
  },
  "ruleSets": [
    {
      "id": "ae-ejari-chiller-2026",
      "from": "2026-01-01",
      "toExclusive": "2027-01-01",
      "paramsRef": "ae2026"
    }
  ],
  "format": {
    "currency": "AED",
    "moneyDigits": 2,
    "decimal": ".",
    "group": ",",
    "date": "YYYY-MM-DD",
    "rounding": "HALF_UP"
  },
  "inputs": [
    {
      "id": "annualRentAed",
      "type": "money",
      "min": "100",
      "max": "5000000000",
      "default": "100000.00",
      "allowGrouping": false,
      "privacy": "private",
      "required": true
    },
    {
      "id": "annualChillerFeeAed",
      "type": "money",
      "min": "0",
      "max": "100000000",
      "default": "0.00",
      "allowGrouping": false,
      "privacy": "private",
      "required": true
    },
    {
      "id": "furnished",
      "type": "enum",
      "options": [
        "false",
        "true"
      ],
      "default": "false",
      "privacy": "private",
      "required": true
    },
    {
      "id": "ejariChannel",
      "type": "enum",
      "options": [
        "online_rest",
        "trustee_center"
      ],
      "default": "online_rest",
      "privacy": "private",
      "required": true
    },
    {
      "id": "chequeCount",
      "type": "enum",
      "options": [
        "1",
        "2",
        "4",
        "6",
        "12"
      ],
      "default": "4",
      "privacy": "private",
      "required": true
    },
    {
      "id": "propertyType",
      "type": "enum",
      "options": [
        "apartment",
        "villa"
      ],
      "default": "apartment",
      "privacy": "private",
      "required": true
    },
    {
      "id": "brokerageMode",
      "type": "enum",
      "options": [
        "standard_5pct_vat",
        "direct_0pct"
      ],
      "default": "standard_5pct_vat",
      "privacy": "private",
      "required": true
    }
  ],
  "params": {
    "ae2026": {
      "zero": "0",
      "one": "1",
      "five": "5",
      "ten": "10",
      "twelve": "12",
      "hundred": "100",
      "ejariOnlineFils": "17775",
      "ejariTrusteeFils": "22000",
      "dewaAptDepositFils": "200000",
      "dewaVillaDepositFils": "400000",
      "dewaActivationFils": "15500",
      "chillerDepositFils": "200000",
      "validFurnishedTable": {
        "false": "1",
        "true": "1"
      },
      "depositRateTable": {
        "false": "5",
        "true": "10"
      },
      "validEjariTable": {
        "online_rest": "1",
        "trustee_center": "1"
      },
      "ejariFeeTable": {
        "online_rest": "17775",
        "trustee_center": "22000"
      },
      "validChequeTable": {
        "1": "1",
        "2": "1",
        "4": "1",
        "6": "1",
        "12": "1"
      },
      "chequeCountNumTable": {
        "1": "1",
        "2": "2",
        "4": "4",
        "6": "6",
        "12": "12"
      },
      "validPropertyTable": {
        "apartment": "1",
        "villa": "1"
      },
      "dewaDepositTable": {
        "apartment": "200000",
        "villa": "400000"
      },
      "validBrokerageTable": {
        "standard_5pct_vat": "1",
        "direct_0pct": "1"
      },
      "hasBrokerageTable": {
        "standard_5pct_vat": "1",
        "direct_0pct": "0"
      }
    }
  },
  "nodes": [
    {
      "id": "guardRent",
      "op": "round.clamp",
      "args": [
        "$in.annualRentAed"
      ],
      "hardMin": "100",
      "hardMax": "5000000000",
      "errorField": "annualRentAed"
    },
    {
      "id": "guardChiller",
      "op": "round.clamp",
      "args": [
        "$in.annualChillerFeeAed"
      ],
      "hardMin": "0",
      "hardMax": "100000000",
      "errorField": "annualChillerFeeAed"
    },
    {
      "id": "furnishedValidRaw",
      "op": "lookup.exact",
      "args": [
        "$p.validFurnishedTable",
        "$in.furnished"
      ]
    },
    {
      "id": "guardFurnished",
      "op": "round.clamp",
      "args": [
        "$n.furnishedValidRaw"
      ],
      "hardMin": "1",
      "hardMax": "1",
      "errorField": "furnished"
    },
    {
      "id": "ejariValidRaw",
      "op": "lookup.exact",
      "args": [
        "$p.validEjariTable",
        "$in.ejariChannel"
      ]
    },
    {
      "id": "guardEjari",
      "op": "round.clamp",
      "args": [
        "$n.ejariValidRaw"
      ],
      "hardMin": "1",
      "hardMax": "1",
      "errorField": "ejariChannel"
    },
    {
      "id": "chequeValidRaw",
      "op": "lookup.exact",
      "args": [
        "$p.validChequeTable",
        "$in.chequeCount"
      ]
    },
    {
      "id": "guardCheque",
      "op": "round.clamp",
      "args": [
        "$n.chequeValidRaw"
      ],
      "hardMin": "1",
      "hardMax": "1",
      "errorField": "chequeCount"
    },
    {
      "id": "propValidRaw",
      "op": "lookup.exact",
      "args": [
        "$p.validPropertyTable",
        "$in.propertyType"
      ]
    },
    {
      "id": "guardProperty",
      "op": "round.clamp",
      "args": [
        "$n.propValidRaw"
      ],
      "hardMin": "1",
      "hardMax": "1",
      "errorField": "propertyType"
    },
    {
      "id": "brokValidRaw",
      "op": "lookup.exact",
      "args": [
        "$p.validBrokerageTable",
        "$in.brokerageMode"
      ]
    },
    {
      "id": "guardBrokerage",
      "op": "round.clamp",
      "args": [
        "$n.brokValidRaw"
      ],
      "hardMin": "1",
      "hardMax": "1",
      "errorField": "brokerageMode"
    },
    {
      "id": "zeroVal",
      "op": "math.add",
      "args": [
        "$p.zero",
        "$p.zero"
      ]
    },
    {
      "id": "ejariFeeRaw",
      "op": "lookup.exact",
      "args": [
        "$p.ejariFeeTable",
        "$in.ejariChannel"
      ],
      "requires": [
        "$n.guardRent",
        "$n.guardEjari"
      ]
    },
    {
      "id": "ejariFeeAed",
      "op": "math.add",
      "args": [
        "$n.ejariFeeRaw",
        "$p.zero"
      ]
    },
    {
      "id": "depositRateRaw",
      "op": "lookup.exact",
      "args": [
        "$p.depositRateTable",
        "$in.furnished"
      ],
      "requires": [
        "$n.guardFurnished"
      ]
    },
    {
      "id": "depositRatePct",
      "op": "math.add",
      "args": [
        "$n.depositRateRaw",
        "$p.zero"
      ]
    },
    {
      "id": "securityDepositAed",
      "op": "math.mulDivRound",
      "args": [
        "$in.annualRentAed",
        "$n.depositRatePct",
        "$p.hundred"
      ],
      "requires": [
        "$n.guardRent",
        "$n.guardFurnished"
      ]
    },
    {
      "id": "housingFeeAnnualAed",
      "op": "math.mulDivRound",
      "args": [
        "$in.annualRentAed",
        "$p.five",
        "$p.hundred"
      ],
      "requires": [
        "$n.guardRent"
      ]
    },
    {
      "id": "housingFeeMonthlyAed",
      "op": "math.mulDivRound",
      "args": [
        "$n.housingFeeAnnualAed",
        "$p.one",
        "$p.twelve"
      ]
    },
    {
      "id": "rentPlusEjari",
      "op": "math.add",
      "args": [
        "$in.annualRentAed",
        "$n.ejariFeeAed"
      ],
      "requires": [
        "$n.guardRent"
      ]
    },
    {
      "id": "rentEjariHousing",
      "op": "math.add",
      "args": [
        "$n.rentPlusEjari",
        "$n.housingFeeAnnualAed"
      ]
    },
    {
      "id": "effectiveAnnualCostAed",
      "op": "math.add",
      "args": [
        "$n.rentEjariHousing",
        "$in.annualChillerFeeAed"
      ],
      "requires": [
        "$n.guardChiller"
      ]
    },
    {
      "id": "effectiveMonthlyCostAed",
      "op": "math.mulDivRound",
      "args": [
        "$n.effectiveAnnualCostAed",
        "$p.one",
        "$p.twelve"
      ]
    },
    {
      "id": "chequeCountNum",
      "op": "lookup.exact",
      "args": [
        "$p.chequeCountNumTable",
        "$in.chequeCount"
      ],
      "requires": [
        "$n.guardCheque"
      ]
    },
    {
      "id": "firstChequeAed",
      "op": "math.mulDivRound",
      "args": [
        "$in.annualRentAed",
        "$p.one",
        "$n.chequeCountNum"
      ],
      "requires": [
        "$n.guardRent",
        "$n.guardCheque"
      ]
    },
    {
      "id": "remainingRentAed",
      "op": "math.sub",
      "args": [
        "$in.annualRentAed",
        "$n.firstChequeAed"
      ]
    },
    {
      "id": "hasBrokerageNum",
      "op": "lookup.exact",
      "args": [
        "$p.hasBrokerageTable",
        "$in.brokerageMode"
      ],
      "requires": [
        "$n.guardBrokerage"
      ]
    },
    {
      "id": "hasBrokerage",
      "op": "logic.eq",
      "args": [
        "$n.hasBrokerageNum",
        "$p.one"
      ]
    },
    {
      "id": "brokerageBaseRaw",
      "op": "math.mulDivRound",
      "args": [
        "$in.annualRentAed",
        "$p.five",
        "$p.hundred"
      ],
      "requires": [
        "$n.guardRent"
      ]
    },
    {
      "id": "brokerageBaseAed",
      "op": "logic.if",
      "args": [
        "$n.hasBrokerage",
        "$n.brokerageBaseRaw",
        "$n.zeroVal"
      ]
    },
    {
      "id": "brokerageVatAed",
      "op": "math.mulDivRound",
      "args": [
        "$n.brokerageBaseAed",
        "$p.five",
        "$p.hundred"
      ]
    },
    {
      "id": "brokerageTotalAed",
      "op": "math.add",
      "args": [
        "$n.brokerageBaseAed",
        "$n.brokerageVatAed"
      ]
    },
    {
      "id": "dewaDepositRaw",
      "op": "lookup.exact",
      "args": [
        "$p.dewaDepositTable",
        "$in.propertyType"
      ],
      "requires": [
        "$n.guardProperty"
      ]
    },
    {
      "id": "dewaDepositAed",
      "op": "math.add",
      "args": [
        "$n.dewaDepositRaw",
        "$p.zero"
      ]
    },
    {
      "id": "dewaActivationAed",
      "op": "math.add",
      "args": [
        "$p.dewaActivationFils",
        "$p.zero"
      ],
      "requires": [
        "$n.guardRent"
      ]
    },
    {
      "id": "hasChillerFee",
      "op": "logic.gt",
      "args": [
        "$in.annualChillerFeeAed",
        "$p.zero"
      ],
      "requires": [
        "$n.guardChiller"
      ]
    },
    {
      "id": "chillerDepositRaw",
      "op": "logic.if",
      "args": [
        "$n.hasChillerFee",
        "$p.chillerDepositFils",
        "$n.zeroVal"
      ]
    },
    {
      "id": "chillerDepositAed",
      "op": "math.add",
      "args": [
        "$n.chillerDepositRaw",
        "$p.zero"
      ]
    },
    {
      "id": "secPlusDewaDep",
      "op": "math.add",
      "args": [
        "$n.securityDepositAed",
        "$n.dewaDepositAed"
      ]
    },
    {
      "id": "refundableDepositsAed",
      "op": "math.add",
      "args": [
        "$n.secPlusDewaDep",
        "$n.chillerDepositAed"
      ]
    },
    {
      "id": "brokPlusEjari",
      "op": "math.add",
      "args": [
        "$n.brokerageTotalAed",
        "$n.ejariFeeAed"
      ]
    },
    {
      "id": "upfrontNonRefundableAed",
      "op": "math.add",
      "args": [
        "$n.brokPlusEjari",
        "$n.dewaActivationAed"
      ]
    },
    {
      "id": "chequePlusDeposits",
      "op": "math.add",
      "args": [
        "$n.firstChequeAed",
        "$n.refundableDepositsAed"
      ]
    },
    {
      "id": "totalMoveInCashAed",
      "op": "math.add",
      "args": [
        "$n.chequePlusDeposits",
        "$n.upfrontNonRefundableAed"
      ]
    },
    {
      "id": "effPlusBrokerage",
      "op": "math.add",
      "args": [
        "$n.effectiveAnnualCostAed",
        "$n.brokerageTotalAed"
      ]
    },
    {
      "id": "year1TotalSunkCostAed",
      "op": "math.add",
      "args": [
        "$n.effPlusBrokerage",
        "$n.dewaActivationAed"
      ]
    }
  ],
  "outputs": [
    {
      "id": "ejariFeeAed",
      "ref": "$n.ejariFeeAed",
      "type": "money",
      "primary": false
    },
    {
      "id": "housingFeeAnnualAed",
      "ref": "$n.housingFeeAnnualAed",
      "type": "money",
      "primary": false
    },
    {
      "id": "housingFeeMonthlyAed",
      "ref": "$n.housingFeeMonthlyAed",
      "type": "money",
      "primary": false
    },
    {
      "id": "securityDepositAed",
      "ref": "$n.securityDepositAed",
      "type": "money",
      "primary": false
    },
    {
      "id": "effectiveAnnualCostAed",
      "ref": "$n.effectiveAnnualCostAed",
      "type": "money",
      "primary": true
    },
    {
      "id": "effectiveMonthlyCostAed",
      "ref": "$n.effectiveMonthlyCostAed",
      "type": "money",
      "primary": false
    },
    {
      "id": "firstChequeAed",
      "ref": "$n.firstChequeAed",
      "type": "money",
      "primary": false
    },
    {
      "id": "remainingRentAed",
      "ref": "$n.remainingRentAed",
      "type": "money",
      "primary": false
    },
    {
      "id": "brokerageBaseAed",
      "ref": "$n.brokerageBaseAed",
      "type": "money",
      "primary": false
    },
    {
      "id": "brokerageVatAed",
      "ref": "$n.brokerageVatAed",
      "type": "money",
      "primary": false
    },
    {
      "id": "brokerageTotalAed",
      "ref": "$n.brokerageTotalAed",
      "type": "money",
      "primary": false
    },
    {
      "id": "dewaDepositAed",
      "ref": "$n.dewaDepositAed",
      "type": "money",
      "primary": false
    },
    {
      "id": "dewaActivationAed",
      "ref": "$n.dewaActivationAed",
      "type": "money",
      "primary": false
    },
    {
      "id": "chillerDepositAed",
      "ref": "$n.chillerDepositAed",
      "type": "money",
      "primary": false
    },
    {
      "id": "refundableDepositsAed",
      "ref": "$n.refundableDepositsAed",
      "type": "money",
      "primary": false
    },
    {
      "id": "upfrontNonRefundableAed",
      "ref": "$n.upfrontNonRefundableAed",
      "type": "money",
      "primary": false
    },
    {
      "id": "totalMoveInCashAed",
      "ref": "$n.totalMoveInCashAed",
      "type": "money",
      "primary": false
    },
    {
      "id": "year1TotalSunkCostAed",
      "ref": "$n.year1TotalSunkCostAed",
      "type": "money",
      "primary": false
    },
    {
      "id": "depositRatePct",
      "ref": "$n.depositRatePct",
      "type": "integer",
      "primary": false
    },
    {
      "id": "hasChillerFee",
      "ref": "$n.hasChillerFee",
      "type": "boolean",
      "primary": false
    }
  ],
  "layout": {
    "blocks": [
      {
        "type": "header"
      },
      {
        "type": "quickInputs"
      },
      {
        "type": "advanced"
      },
      {
        "type": "kpi"
      },
      {
        "type": "breakdown"
      },
      {
        "type": "actions"
      },
      {
        "type": "sources"
      }
    ]
  },
  "oracles": {
    "file": "tools/oracles/index.json"
  },
  "acceptance": {
    "desktopMaxWidth": 1280,
    "mobileMinWidth": 360,
    "capabilities": [
      "amount",
      "boundary",
      "field"
    ]
  }
});
  if (typeof module !== 'undefined' && module.exports) {
    module.exports = descriptor;
  } else {
    root.CalculatorDescriptor = descriptor;
  }
})(typeof globalThis !== 'undefined' ? globalThis : (typeof self !== 'undefined' ? self : this));
