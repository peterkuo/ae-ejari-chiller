# Dubai Rent & Ejari Costs (`ae-ejari-chiller`)

An offline-first UAE / Dubai tenancy move-in cost and post-dated cheque calculator for phones, tablets, and desktop browsers (`data-region="AE"` · `v001 · Beta`).

## What it calculates

- **Post-dated rent cheques**: Splits annual rent into **1, 2, 4, 6, or 12 cheques** using exact integer *fils* arithmetic (zero rounding drift) and UTC month-end date clamping.
- **Security deposit**: **5%** (unfurnished) or **10%** (furnished), separated into refundable deposits.
- **Agency fee + UAE VAT**: Standard **5% agency commission + 5% VAT** (5.25% effective), optional **0% direct-from-landlord**, and an optional **AED 5,000 minimum floor** toggle.
- **Ejari registration**: **Dubai REST (AED 177.75)**, **Trustee Center (AED 219.75)**, or **AED 0**.
- **DEWA & Chiller**: **AED 2,000** (apartment) or **AED 4,000** (villa) refundable DEWA deposit + **AED 155** activation/registration, plus **Chiller-Free (AED 0)** vs **District Cooling (+AED 2,000 deposit + AED 100 setup)**.
- **Dubai Municipality Housing Fee**: **5% of annual rent** split across 12 monthly DEWA bills (with optional UAE National owner-occupier exemption toggle).
- **Exports & Print**: Copy text summary, export UTF-8 BOM CSV (with formula-injection escaping), and print a clean A4 summary sheet from any view.

## Languages & privacy

- **Beta Bilingual (`[ar, en]`)**: Full Arabic (`dir="rtl"`) and English (`dir="ltr"`) UI with automatic primary-language fallback (`navigator.languages?.[0]` → `en`).
- **100% Local**: Zero backend, zero third-party CDNs, zero data uploads. Preferences stay in `localStorage`.

## Page views

On the official site, [GoatCounter](https://www.goatcounter.com/help/privacy) counts online page visits under the fixed path `/ae-ejari-chiller/`. Local previews, offline launches, and downloaded HTML files skip counting.

## Updates and offline use

Browser tabs check for updates when opened. Installed apps update on demand via **? → Check for updates and install**. Use Ctrl+S, ⌘S, or **? → Download offline HTML** to save a standalone single-file copy.

## Development

Use Node.js 22.15+ or 24+ and Git. Run from the project root:

```sh
node tools/prepare-preview.mjs
node --test tools/verify.mjs
node ../webapp-kit/tools/stability-lint.mjs . --strict
node ../webapp-kit/tools/stability-smoke.mjs ae-ejari-chiller
```

## Author and license

I write under the pen name TaiOne, which sounds like Taiwan. If these little tools make your day a bit easier, I hope they’ll bring Taiwan a little closer to your heart.

[MIT License](LICENSE) · [Handoff](docs/HANDOFF.md)
