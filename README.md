# mileage-rates

[![npm](https://img.shields.io/npm/v/mileage-rates)](https://www.npmjs.com/package/mileage-rates) [![CI](https://github.com/assettrackhq/mileage-rates/actions/workflows/ci.yml/badge.svg)](https://github.com/assettrackhq/mileage-rates/actions/workflows/ci.yml) [![license](https://img.shields.io/npm/l/mileage-rates)](LICENSE)

Official mileage allowance rates for 24 countries, dated and sourced, with a calculator that handles rate changes mid-year, distance bands and annual caps. TypeScript, no dependencies, runs in Node.js and the browser.

> **From the team behind [MileTrack](https://miletrack.app/)**, a mileage tracker for iPhone that logs trips automatically and exports tax-ready PDF, CSV and XLSX reports. These are the rates the app uses. If you want the tracking and the reports without writing code, [get MileTrack at miletrack.app](https://miletrack.app/) or on the [App Store](https://apps.apple.com/app/miletrack-mileage-tracker/id6760934395).

```js
import { calculate } from 'mileage-rates';

calculate({ country: 'US', distance: 120, date: '2026-07-15' }).amount; // 91.2  (76¢ a mile)
```

Use it for:

- **IRS mileage rate 2026**: 72.5¢ a mile until 30 June, 76¢ from 1 July, plus the medical, moving and charity rates
- **HMRC mileage rate**: 45p until 5 April 2026, 55p from 6 April, 25p over 10,000 miles
- **Kilometerpauschale 2026** for business trips in Germany
- **an IRS mileage rate API** that works offline, and the same for the ATO, CRA, HMRC and European tax authorities
- **the French barème kilométrique** by fiscal horsepower (3–7 CV), including the 20% electric car uplift
- **mileage reimbursement and mileage allowance relief** in an expense, payroll or bookkeeping app

## Contents

- [Install](#install)
- [Quick start](#quick-start)
- [Countries](#countries)
- [API](#api)
- [Recipes](#recipes)
- [Where the rates come from](#where-the-rates-come-from)
- [Limits](#limits)
- [FAQ](#faq)

## Install

```bash
npm install mileage-rates
```

Node.js 20 or later, or any bundler. The package is ESM and ships its own type definitions.

## Quick start

```js
import { rateOn, calculate, getProfile } from 'mileage-rates';

// The rate in force on a given day
rateOn('US', '2026-06-30').ratePerUnit; // 0.725
rateOn('US', '2026-07-01').ratePerUnit; // 0.76
rateOn('GB', '2026-04-05').ratePerUnit; // 0.45
rateOn('GB', '2026-04-06').ratePerUnit; // 0.55

// The allowance for a trip, when 9,900 miles were already claimed this tax year
const claim = calculate({ country: 'GB', distance: 200, priorDistance: 9900, date: '2026-05-01' });
claim.amount; // 80
claim.parts;  // [{ distance: 100, ratePerUnit: 0.55 }, { distance: 100, ratePerUnit: 0.25 }]

// Everything known about a country
getProfile('DE').authorityUrl; // the Bundesfinanzministerium page the rate is taken from
```

Distances are in the country's own unit: **miles** for the UK and the US, **kilometres** everywhere else. Amounts are in the country's currency, rounded to the cent.

## Countries

Rates in force on 2 December 2026. "Dated" means the profile records earlier rates, so a past date returns the rate of its day.

| Code | Country and authority | Rate | Annual cap | Dated | Checked |
|---|---|---|---|:---:|---|
| `US` | United States, IRS | $0.76/mile (72.5¢ before 1 July 2026) | | yes | 2026-09-09 |
| `GB` | United Kingdom, HMRC | £0.55/mile to 10,000 miles, then £0.25 | | yes | 2026-09-18 |
| `AU` | Australia, ATO | A$0.91/km | 5,000 km per car | yes | 2026-09-09 |
| `CA` | Canada, CRA | C$0.73/km to 5,000 km, then C$0.67 | | | 2026-03-12 |
| `DE` | Germany, BMF | €0.30/km | | | 2026-09-18 |
| `FR` | France, DGFiP | 5 CV: €0.636/km to 5,000 km, €0.357 to 20,000, then €0.427 | | | 2026-09-26 |
| `ES` | Spain, AEAT | €0.26/km | | | 2026-03-12 |
| `NL` | Netherlands, Belastingdienst | €0.25/km | | | 2026-09-09 |
| `BE` | Belgium, SPF Finances | €0.4761/km | 24,000 km | yes | 2026-09-09 |
| `AT` | Austria, BMF | €0.50/km | 30,000 km | | 2026-09-18 |
| `CH` | Switzerland, ESTV | CHF 0.75/km | | | 2026-09-18 |
| `DK` | Denmark, Skattestyrelsen | DKK 3.94/km to 20,000 km, then DKK 2.28 | | | 2026-09-18 |
| `SE` | Sweden, Skatteverket | SEK 2.50/km | | | 2026-03-16 |
| `NO` | Norway, Skatteetaten | NOK 3.50/km | | | 2026-09-18 |
| `FI` | Finland, Verohallinto | €0.55/km | | | 2026-09-18 |
| `IS` | Iceland, Skatturinn | ISK 142/km (first band) | | | 2026-09-18 |
| `PL` | Poland, Ministry of Infrastructure | PLN 1.15/km | | | 2026-03-16 |
| `PT` | Portugal, Autoridade Tributária | €0.40/km | | | 2026-03-16 |
| `LU` | Luxembourg, ACD | €0.30/km | | | 2026-09-18 |
| `HR` | Croatia, Porezna uprava | €0.50/km | | | 2026-09-18 |
| `SI` | Slovenia | €0.43/km | | | 2026-09-18 |
| `EE` | Estonia, EMTA | €0.50/km | | | 2026-09-18 |
| `CY` | Cyprus, Tax Department | €0.25/km | | | 2026-03-16 |
| `MT` | Malta, Inland Revenue | €0.35/km | | | 2026-03-16 |

## API

### `rateOn(country, date?, options?)`

The rate in force in `country` on `date`.

| Argument | Type | |
|---|---|---|
| `country` | `string` | ISO 3166-1 alpha-2 code, any case: `'US'`, `'gb'` |
| `date` | `string \| Date` | `'YYYY-MM-DD'`, or a `Date` read in local time. Defaults to today |
| `options.purpose` | `'business' \| 'medical' \| 'charity' \| 'moving'` | Defaults to `'business'`. Only the US has the other three |
| `options.variant` | `string` | A rate table chosen by the vehicle: `'3cv'` to `'7cv'` for France, defaults to `'5cv'` |
| `options.electric` | `boolean` | Applies the electric car multiplier where the country has one (France, ×1.2) |

Returns a `Rate`:

```ts
{
  country: 'GB',
  currency: 'GBP',
  unit: 'miles',
  ratePerUnit: 0.55,            // the first band's rate; for a flat rate, the rate
  tiers: [                      // the bands from zero distance in the year
    { upToUnits: 10000, ratePerUnit: 0.55, label: 'First 10,000 miles' },
    { upToUnits: null,  ratePerUnit: 0.25, label: 'Over 10,000 miles' },
  ],
  period: { effectiveFrom: '2026-04-06', ... }  // only for a dated profile
}
```

### `calculate(input)`

The allowance for one trip, or for a total distance driven on one date. Takes the same `country`, `date`, `purpose`, `variant` and `electric` as `rateOn`, and:

| Field | Type | |
|---|---|---|
| `distance` | `number` | Distance to price, in the country's unit |
| `priorDistance` | `number` | Distance already claimed in the same year. Moves the trip up the bands and uses up the cap. Defaults to `0` |

Returns everything `rateOn` returns, plus:

| Field | |
|---|---|
| `amount` | The allowance, rounded to the cent |
| `paidDistance` | The distance paid for after the annual cap |
| `parts` | The distance paid at each rate, in band order: `[{ distance, ratePerUnit }]` |

Bands are marginal: each mile or kilometre is paid at the rate of the band it falls in.

### `getProfile(country)` and `profiles`

The raw data: `profiles` is the array of all 24 countries, and `getProfile` returns one or `undefined`. Besides the rates, each profile has:

| Field | |
|---|---|
| `authorityName`, `authorityUrl` | Who sets the rate, and the page it was taken from |
| `sourceLinks` | Further official sources |
| `sourceUpdatedAt` | The day the rate was last checked against the source |
| `taxYear` | The year the current rate applies to |
| `capYearStart` | `'MM-DD'` on which the yearly distance count restarts: `'04-06'` for the UK, `'07-01'` for Australia, 1 January when absent |
| `reimbursementCapUnitsPerYear`, `reimbursementCapPerVehicle` | The annual cap, and whether it counts per vehicle |
| `commuteTreatment` | How home-to-work travel is treated: `'not_deductible'`, `'allowed_tax_free'`, `'separate_allowance'` or `'policy_dependent'` |
| `complianceNotes`, `rateVariantsNote` | What the rate covers, in plain English |

All types are exported: `MileageProfile`, `Rate`, `Calculation`, `RateTier`, `RatePeriod`, `Purpose` and the rest.

### Errors

`rateOn` and `calculate` throw a `RangeError`, never return a guess, when:

- the country code is unknown;
- the date is earlier than the first rate a dated profile records (US before 2026, for example);
- the purpose has no separate rate in that country (`purpose: 'medical'` outside the US);
- the variant is unknown;
- a distance is negative or not a number.

## Recipes

### A year of trips

Price trips in date order and carry the running total, so the bands and the cap apply across the year. Start a new total on the country's `capYearStart`.

```js
import { calculate } from 'mileage-rates';

// One UK tax year, 6 April 2026 to 5 April 2027, oldest trip first
const trips = [
  { date: '2026-04-20', miles: 6200 },
  { date: '2026-11-02', miles: 5100 },
];

let claimed = 0;
let total = 0;
for (const trip of trips) {
  const { amount } = calculate({ country: 'GB', distance: trip.miles, date: trip.date, priorDistance: claimed });
  total += amount;
  claimed += trip.miles;
}
total; // 5825  (10,000 miles at 55p, 1,300 at 25p)
```

### A US year with two rates

Each trip is priced at the rate of the day it was driven, so a year that spans 1 July 2026 is split automatically.

```js
calculate({ country: 'US', distance: 1000, date: '2026-03-10' }).amount; // 725
calculate({ country: 'US', distance: 1000, date: '2026-09-10' }).amount; // 760
calculate({ country: 'US', distance: 100, date: '2026-09-10', purpose: 'medical' }).amount; // 23.5
```

### France, by horsepower

```js
calculate({ country: 'FR', distance: 6000, variant: '5cv' }).amount; // 3537
calculate({ country: 'FR', distance: 6000, variant: '5cv', electric: true }).amount; // 4244.4
```

### Australia's 5,000 km cap

```js
const claim = calculate({ country: 'AU', distance: 300, priorDistance: 4900, date: '2026-08-01' });
claim.paidDistance; // 100
claim.amount; // 91
```

## Where the rates come from

Every figure is taken from the tax authority that sets it and links back to that page in `authorityUrl` and `sourceLinks`. `sourceUpdatedAt` says when it was last checked.

The table is maintained for [MileTrack](https://miletrack.app/), a mileage log app that prices every logged trip with these rates, and is copied here unchanged. Plain-language explanations of the main rates are on its site:

- [IRS mileage rate 2026](https://miletrack.app/en-us/blog/irs-mileage-rate-2026/)
- [HMRC mileage rates 2026](https://miletrack.app/en-gb/blog/hmrc-mileage-rates-2026/)
- [Kilometerpauschale 2026](https://miletrack.app/de-de/blog/kilometerpauschale-2026-ueberblick/)
- [Mileage rates in Europe 2026](https://miletrack.app/en-gb/blog/mileage-rates-europe-2026/)

If a rate is out of date, open an issue with a link to the authority's page.

## Limits

- **One year without a schedule.** A profile without dated periods holds one year's rate (`taxYear`) and returns it for any date. Only the US, UK, Australia and Belgium record earlier rates, and only the UK goes back as far as 2011.
- **Germany: business trips only.** €0.30/km is the business-trip rate. The commuting allowance (Entfernungspauschale, €0.38/km from the first kilometre since 2026) is a separate deduction and is not calculated.
- **Canada: provinces only.** The territories pay more (C$0.77, then C$0.71); the profile has the provincial rate.
- **Iceland: first band only.** The Icelandic scale is degressive and not marginal: the band your annual total falls in sets the rate for all of it.
- **Belgium: one of two regimes.** The employer picks between the annual forfait and quarterly indexation; the profile uses the annual forfait. The 24,000 km cap is the tax authority's position rather than law, and Belgian courts have set it aside. `calculate` applies it.
- **Netherlands: expiring decree.** €0.25 rests on a decree that expires on 1 January 2027.
- **France: bands, not the formula.** The official formula prices the whole distance at one band plus a fixed amount. Marginal bands give the same figure, or up to about 0.2% less.
- **Not tax advice.** Rates change and rules have conditions this package does not check, such as who may claim the US moving rate.

## FAQ

**What is the IRS mileage rate for 2026?**
72.5 cents a mile for business travel from 1 January to 30 June 2026, and 76 cents from 1 July. Medical and moving rose from 20.5 to 23.5 cents on the same day; the charity rate stays at 14 cents, which is set by statute.

**When did the HMRC mileage rate change to 55p?**
On 6 April 2026, the start of the 2026/27 tax year. It had been 45p a mile for the first 10,000 business miles since 6 April 2011. The rate over 10,000 miles stays at 25p.

**What is the Kilometerpauschale in 2026?**
For business trips in your own car, €0.30 per kilometre driven. For the commute, the Entfernungspauschale is €0.38 per kilometre of one-way distance from the first kilometre, a separate deduction this package does not calculate.

**Does it need an API key or network access?**
No. The rates ship inside the package; nothing is fetched at run time. Update the package to get new rates.

## License

[MIT](LICENSE) © 2026 [MileTrack](https://miletrack.app/). Use the rates and the code in any project, commercial included; keep the copyright notice.

---

Maintained by [MileTrack](https://miletrack.app/), the automatic mileage log for iPhone. Rates are rechecked against the tax authorities whenever the app updates.
