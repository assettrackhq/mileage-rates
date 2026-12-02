// Copied from the MileTrack app's rate table (src/data/tax-profiles.ts), which is checked against
// the official sources listed on each profile. Edit the rates there and copy them here.
import type { MileageProfile } from './types.ts';

export const profiles: readonly MileageProfile[] = [
  {
    "countryCode": "GB",
    "countryLabel": "United Kingdom (HMRC)",
    "profileOrigin": "official",
    "currency": "GBP",
    "unit": "miles",
    "rateModel": "tiered",
    "ratePerUnit": 0.55,
    "rateLabel": "55p/mile (first 10,000), then 25p/mile",
    "rateTiers": [
      {
        "upToUnits": 10000,
        "ratePerUnit": 0.55,
        "label": "First 10,000 miles"
      },
      {
        "upToUnits": null,
        "ratePerUnit": 0.25,
        "label": "Over 10,000 miles"
      }
    ],
    "rateSchedule": [
      {
        "effectiveFrom": "2011-04-06",
        "ratePerUnit": 0.45,
        "label": "Tax years 2011/12 to 2025/26",
        "rateTiers": [
          {
            "upToUnits": 10000,
            "ratePerUnit": 0.45,
            "label": "First 10,000 miles"
          },
          {
            "upToUnits": null,
            "ratePerUnit": 0.25,
            "label": "Over 10,000 miles"
          }
        ]
      },
      {
        "effectiveFrom": "2026-04-06",
        "ratePerUnit": 0.55,
        "label": "From 6 Apr 2026",
        "rateTiers": [
          {
            "upToUnits": 10000,
            "ratePerUnit": 0.55,
            "label": "First 10,000 miles"
          },
          {
            "upToUnits": null,
            "ratePerUnit": 0.25,
            "label": "Over 10,000 miles"
          }
        ]
      }
    ],
    "rateVariantsNote": "HMRC raised the first-tier AMAP rate for cars and vans from 45p to 55p with effect from 6 April 2026, the first change since 2011. The 25p rate for business miles over 10,000 in a tax year is unchanged. Each trip is priced at the rate in force on the day it was driven: 45p for the first 10,000 business miles of a tax year before 6 April 2026, 55p from that day, and 25p beyond them, counted over each UK tax year (6 April to 5 April).",
    "capYearStart": "04-06",
    "commuteTreatment": "not_deductible",
    "taxYear": 2026,
    "authorityName": "HM Revenue & Customs (HMRC)",
    "authorityUrl": "https://www.gov.uk/expenses-and-benefits-business-travel-mileage/rules-for-tax",
    "sourceUpdatedAt": "2026-09-18",
    "complianceNotes": "Ordinary home-to-work commuting is generally not allowable. Keep journey date, distance and business purpose for each claim.",
    "sourceLinks": [
      {
        "label": "HMRC mileage rules and rates",
        "url": "https://www.gov.uk/expenses-and-benefits-business-travel-mileage/rules-for-tax"
      },
      {
        "label": "GOV.UK employee vehicle tax relief",
        "url": "https://www.gov.uk/tax-relief-for-employees/vehicles-you-use-for-work"
      }
    ]
  },
  {
    "countryCode": "US",
    "countryLabel": "United States (IRS)",
    "profileOrigin": "official",
    "currency": "USD",
    "unit": "miles",
    "rateModel": "flat",
    "ratePerUnit": 0.725,
    "rateLabel": "$0.725/mile through 30 Jun 2026, $0.76/mile from 1 Jul 2026",
    "rateSchedule": [
      {
        "effectiveFrom": "2026-01-01",
        "ratePerUnit": 0.725,
        "label": "Through 30 Jun 2026",
        "ratesByClassification": {
          "business": 0.725,
          "medical": 0.205,
          "charity": 0.14,
          "moving": 0.205
        }
      },
      {
        "effectiveFrom": "2026-07-01",
        "ratePerUnit": 0.76,
        "label": "From 1 Jul 2026",
        "ratesByClassification": {
          "business": 0.76,
          "medical": 0.235,
          "charity": 0.14,
          "moving": 0.235
        }
      }
    ],
    "ratesByClassification": {
      "business": 0.725,
      "medical": 0.205,
      "charity": 0.14,
      "moving": 0.205
    },
    "rateVariantsNote": "The IRS raised the business rate from 72.5 to 76 cents, and medical and moving from 20.5 to 23.5 cents, for travel on or after 1 July 2026. A report spanning the whole year prices each trip at the rate in force on the day it was driven. The moving rate is only deductible by Armed Forces members on active duty moving under orders, and from 2026 by certain intelligence community personnel (IRC §217(g), OBBBA §70113(b)); everyone else logging moving miles is recording them for their own records, not for a deduction.",
    "commuteTreatment": "not_deductible",
    "taxYear": 2026,
    "authorityName": "Internal Revenue Service (IRS)",
    "authorityUrl": "https://www.irs.gov/tax-professionals/standard-mileage-rates",
    "sourceUpdatedAt": "2026-09-09",
    "complianceNotes": "Use contemporaneous logs with date, destination, business purpose and miles. Ordinary commuting is non-deductible.",
    "sourceLinks": [
      {
        "label": "IRS Announcement 2026-11 (mid-year increase to 76 cents)",
        "url": "https://www.irs.gov/irb/2026-29_irb"
      },
      {
        "label": "IRS 2026 standard mileage rate release",
        "url": "https://www.irs.gov/newsroom/irs-sets-2026-business-standard-mileage-rate-at-725-cents-per-mile-up-25-cents"
      },
      {
        "label": "IRS Notice 2026-10",
        "url": "https://www.irs.gov/pub/irs-drop/n-26-10.pdf"
      },
      {
        "label": "IRS Publication 463",
        "url": "https://www.irs.gov/publications/p463"
      }
    ]
  },
  {
    "countryCode": "AU",
    "countryLabel": "Australia (ATO)",
    "profileOrigin": "official",
    "currency": "AUD",
    "unit": "km",
    "rateModel": "flat",
    "ratePerUnit": 0.88,
    "rateLabel": "A$0.88/km through 30 Jun 2026, A$0.91/km from 1 Jul 2026 (ATO cents per kilometre method)",
    "rateSchedule": [
      {
        "effectiveFrom": "2025-07-01",
        "ratePerUnit": 0.88,
        "label": "From 1 Jul 2025"
      },
      {
        "effectiveFrom": "2026-07-01",
        "ratePerUnit": 0.91,
        "label": "From 1 Jul 2026"
      }
    ],
    "rateVariantsNote": "The 2026-27 income year rate is 91 cents: an 89 cent base plus a one-off 2 cent uplift. The 88 cent rate covered 2025-26, and the Australian income year turns on 1 July, so a calendar-year report crosses the change.",
    "reimbursementCapUnitsPerYear": 5000,
    "reimbursementCapPerVehicle": true,
    "capYearStart": "07-01",
    "commuteTreatment": "not_deductible",
    "taxYear": 2026,
    "authorityName": "Australian Taxation Office (ATO)",
    "authorityUrl": "https://www.legislation.gov.au/F2026L00785/asmade",
    "sourceUpdatedAt": "2026-09-09",
    "complianceNotes": "Cents per kilometre method allows up to 5,000 business km per car per year. Keep evidence of how business distance was calculated.",
    "sourceLinks": [
      {
        "label": "Income Tax Assessment (Cents per Kilometre Deduction Rate for Car Expenses) Determination 2026 (LI 2026/19)",
        "url": "https://www.legislation.gov.au/F2026L00785/asmade"
      },
      {
        "label": "ATO — cents per kilometre method",
        "url": "https://www.ato.gov.au/businesses-and-organisations/income-deductions-and-concessions/income-and-deductions-for-business/deductions/deductions-for-motor-vehicle-expenses/cents-per-kilometre-method"
      }
    ]
  },
  {
    "countryCode": "CA",
    "countryLabel": "Canada (CRA/Finance Canada)",
    "profileOrigin": "official",
    "currency": "CAD",
    "unit": "km",
    "rateModel": "tiered",
    "ratePerUnit": 0.73,
    "rateLabel": "C$0.73/km first 5,000, then C$0.67/km",
    "rateTiers": [
      {
        "upToUnits": 5000,
        "ratePerUnit": 0.73,
        "label": "First 5,000 km (provinces)"
      },
      {
        "upToUnits": null,
        "ratePerUnit": 0.67,
        "label": "Over 5,000 km (provinces)"
      }
    ],
    "rateVariantsNote": "Territory rates are higher in 2026: C$0.77 for first 5,000 km, then C$0.71.",
    "commuteTreatment": "not_deductible",
    "taxYear": 2026,
    "authorityName": "Department of Finance Canada / CRA",
    "authorityUrl": "https://www.canada.ca/en/department-finance/news/2026/01/government-announces-the-2026-automobile-deduction-limits-and-expense-benefit-rates-for-businesses.html",
    "sourceUpdatedAt": "2026-03-12",
    "complianceNotes": "Home-to-regular workplace travel is personal driving. Use business-only mileage unless travel is to a point of call or between workplaces.",
    "sourceLinks": [
      {
        "label": "Finance Canada 2026 limits and rates",
        "url": "https://www.canada.ca/en/department-finance/news/2026/01/government-announces-the-2026-automobile-deduction-limits-and-expense-benefit-rates-for-businesses.html"
      },
      {
        "label": "CRA T4130 (personal vs business driving)",
        "url": "https://www.canada.ca/en/revenue-agency/services/forms-publications/publications/t4130/employers-guide-taxable-benefits-allowances.html"
      }
    ]
  },
  {
    "countryCode": "DE",
    "countryLabel": "Germany (BMF)",
    "profileOrigin": "official",
    "currency": "EUR",
    "unit": "km",
    "rateModel": "flat",
    "ratePerUnit": 0.3,
    "rateLabel": "€0.30/km (business travel, private car)",
    "rateVariantsNote": "Commuting allowance (Entfernungspauschale) is €0.38/km from the 1st km since 2026, previously €0.30 for km 1–20 and €0.38 from km 21 (Steueränderungsgesetz 2025, BGBl. 2025 I Nr. 363). It counts the one-way distance per working day and is capped at €4,500/year — but the cap does not apply when the commuter uses their own car.",
    "commuteTreatment": "separate_allowance",
    "taxYear": 2026,
    "authorityName": "Bundesministerium der Finanzen (BMF)",
    "authorityUrl": "https://esth.bundesfinanzministerium.de/lsth/2026/B-Anhaenge/Anhang-25/I/inhalt.html",
    "sourceUpdatedAt": "2026-09-18",
    "complianceNotes": "For business travel (Auswärtstätigkeit), private car reimbursement is €0.30/km. Home-work commute is handled via Entfernungspauschale separately.",
    "sourceLinks": [
      {
        "label": "BMF LStH 2026 Anhang 25: Reisekosten",
        "url": "https://esth.bundesfinanzministerium.de/lsth/2026/B-Anhaenge/Anhang-25/I/inhalt.html"
      },
      {
        "label": "BMF: tax changes 2026 (Entfernungspauschale update)",
        "url": "https://www.bundesfinanzministerium.de/Content/DE/Standardartikel/Themen/Steuern/das-aendert-sich-2026.html"
      }
    ]
  },
  {
    "countryCode": "ES",
    "countryLabel": "Spain (AEAT)",
    "profileOrigin": "official",
    "currency": "EUR",
    "unit": "km",
    "rateModel": "flat",
    "ratePerUnit": 0.26,
    "rateLabel": "€0.26/km (IRPF locomotion reference)",
    "commuteTreatment": "not_deductible",
    "taxYear": 2026,
    "authorityName": "Agencia Tributaria / BOE",
    "authorityUrl": "https://sede.agenciatributaria.gob.es/Sede/ayuda/manuales-videos-folletos/manuales-ayuda-presentacion/irpf-2024/7-cumplimentacion-irpf/7_1-rendimientos-trabajo-personal/7_1_1-rendimientos-integros/7_1_1_2-dietas-gastos-viaje/asignaciones-gastos-locomocion.html",
    "sourceUpdatedAt": "2026-03-12",
    "complianceNotes": "IRPF locomotion allowance references €0.26/km with substantiated travel. Toll and parking may be included when justified.",
    "sourceLinks": [
      {
        "label": "AEAT IRPF 2024 manual: Asignaciones para gastos de locomoción",
        "url": "https://sede.agenciatributaria.gob.es/Sede/ayuda/manuales-videos-folletos/manuales-ayuda-presentacion/irpf-2024/7-cumplimentacion-irpf/7_1-rendimientos-trabajo-personal/7_1_1-rendimientos-integros/7_1_1_2-dietas-gastos-viaje/asignaciones-gastos-locomocion.html"
      },
      {
        "label": "BOE Order HFP/792/2023 (€0.26/km)",
        "url": "https://www.boe.es/buscar/doc.php?id=BOE-A-2023-16461"
      }
    ]
  },
  {
    "countryCode": "FR",
    "countryLabel": "France (barème kilométrique)",
    "profileOrigin": "official",
    "currency": "EUR",
    "unit": "km",
    "rateModel": "tiered",
    "ratePerUnit": 0.636,
    "rateLabel": "€0.636/km for the first 5,000 km, then €0.357 (5 CV)",
    "rateTiers": [
      {
        "upToUnits": 5000,
        "ratePerUnit": 0.636,
        "label": "First 5,000 km"
      },
      {
        "upToUnits": 20000,
        "ratePerUnit": 0.357,
        "label": "5,001-20,000 km"
      },
      {
        "upToUnits": null,
        "ratePerUnit": 0.427,
        "label": "Over 20,000 km"
      }
    ],
    "rateVariants": {
      "3cv": {
        "label": "3 CV and under",
        "rateTiers": [
          {
            "upToUnits": 5000,
            "ratePerUnit": 0.529,
            "label": "First 5,000 km"
          },
          {
            "upToUnits": 20000,
            "ratePerUnit": 0.316,
            "label": "5,001-20,000 km"
          },
          {
            "upToUnits": null,
            "ratePerUnit": 0.37,
            "label": "Over 20,000 km"
          }
        ]
      },
      "4cv": {
        "label": "4 CV",
        "rateTiers": [
          {
            "upToUnits": 5000,
            "ratePerUnit": 0.606,
            "label": "First 5,000 km"
          },
          {
            "upToUnits": 20000,
            "ratePerUnit": 0.34,
            "label": "5,001-20,000 km"
          },
          {
            "upToUnits": null,
            "ratePerUnit": 0.407,
            "label": "Over 20,000 km"
          }
        ]
      },
      "5cv": {
        "label": "5 CV",
        "rateTiers": [
          {
            "upToUnits": 5000,
            "ratePerUnit": 0.636,
            "label": "First 5,000 km"
          },
          {
            "upToUnits": 20000,
            "ratePerUnit": 0.357,
            "label": "5,001-20,000 km"
          },
          {
            "upToUnits": null,
            "ratePerUnit": 0.427,
            "label": "Over 20,000 km"
          }
        ]
      },
      "6cv": {
        "label": "6 CV",
        "rateTiers": [
          {
            "upToUnits": 5000,
            "ratePerUnit": 0.665,
            "label": "First 5,000 km"
          },
          {
            "upToUnits": 20000,
            "ratePerUnit": 0.374,
            "label": "5,001-20,000 km"
          },
          {
            "upToUnits": null,
            "ratePerUnit": 0.447,
            "label": "Over 20,000 km"
          }
        ]
      },
      "7cv": {
        "label": "7 CV and over",
        "rateTiers": [
          {
            "upToUnits": 5000,
            "ratePerUnit": 0.697,
            "label": "First 5,000 km"
          },
          {
            "upToUnits": 20000,
            "ratePerUnit": 0.394,
            "label": "5,001-20,000 km"
          },
          {
            "upToUnits": null,
            "ratePerUnit": 0.47,
            "label": "Over 20,000 km"
          }
        ]
      }
    },
    "defaultRateVariant": "5cv",
    "rateVariantsNote": "The barème depends on the car’s fiscal horsepower, box P.6 of the carte grise. The driver picks the band in Settings; until then the 5 CV band applies. A fully electric car adds 20% to the result; the published electric table rounds its coefficients, so it can differ from that by under 0.1%. The official formula prices the whole distance at the rate of the band it falls in, plus a fixed amount between 5,001 and 20,000 km; the tiers here price each kilometre at its own band instead. That gives the same figure except €2 less for 6 CV between 5,001 and 20,000 km, and €5 to €15 less above 20,000 km (a fifth more for an electric car) — at most about 0.2% of the claim. The 2026 barème (2025 income) was not revalued and is identical to 2025.",
    "electricVehicleMultiplier": 1.2,
    "commuteTreatment": "allowed_tax_free",
    "taxYear": 2026,
    "authorityName": "Direction générale des Finances publiques (DGFiP)",
    "authorityUrl": "https://www.economie.gouv.fr/particuliers/impots-et-fiscalite/gerer-mon-impot-sur-le-revenu/impot-sur-le-revenu-tout-savoir-sur-le-bareme-des-frais-kilometriques",
    "sourceUpdatedAt": "2026-09-26",
    "complianceNotes": "Frais réels are claimed with the barème kilométrique, which covers home-to-work travel as well as professional travel. The commute is normally allowed for up to 40 km each way; a longer one has to be justified. Keep the date, distance and purpose of every journey.",
    "sourceLinks": [
      {
        "label": "economie.gouv.fr: barème des frais kilométriques",
        "url": "https://www.economie.gouv.fr/particuliers/impots-et-fiscalite/gerer-mon-impot-sur-le-revenu/impot-sur-le-revenu-tout-savoir-sur-le-bareme-des-frais-kilometriques"
      },
      {
        "label": "impots.gouv.fr: frais de transport (frais réels)",
        "url": "https://www.impots.gouv.fr/particulier/questions/comment-puis-je-deduire-mes-frais-de-transport"
      }
    ]
  },
  {
    "countryCode": "NL",
    "countryLabel": "Netherlands (Belastingdienst)",
    "profileOrigin": "official",
    "currency": "EUR",
    "unit": "km",
    "rateModel": "flat",
    "ratePerUnit": 0.25,
    "rateLabel": "€0.25/km (onbelaste kilometervergoeding)",
    "rateVariantsNote": "Raised from €0.23 to €0.25 with retroactive effect from 1 January 2026, so the whole of 2026 is priced at €0.25 — no mid-year split applies. The instrument is the energy-shock beleidsbesluit of 17 May 2026 (Stcrt. 2026, 18302), which expires on 1 January 2027; statutory codification was still only a bill at Prinsjesdag 2026. Do not carry €0.25 into 2027 without rechecking.",
    "commuteTreatment": "policy_dependent",
    "taxYear": 2026,
    "authorityName": "Belastingdienst",
    "authorityUrl": "https://www.belastingdienst.nl/wps/wcm/connect/bldcontentnl/belastingdienst/zakelijk/winst/inkomstenbelasting/veranderingen-inkomstenbelasting-2026/zakelijk-gebruik-privevervoermiddel-2026",
    "sourceUpdatedAt": "2026-09-09",
    "complianceNotes": "Flat allowance includes typical running costs. Commute may be reimbursed tax-free depending on employer policy.",
    "sourceLinks": [
      {
        "label": "Belastingdienst 2026 private-vehicle business use",
        "url": "https://www.belastingdienst.nl/wps/wcm/connect/bldcontentnl/belastingdienst/zakelijk/winst/inkomstenbelasting/veranderingen-inkomstenbelasting-2026/zakelijk-gebruik-privevervoermiddel-2026"
      }
    ]
  },
  {
    "countryCode": "DK",
    "countryLabel": "Denmark (Skattestyrelsen)",
    "profileOrigin": "official",
    "currency": "DKK",
    "unit": "km",
    "rateModel": "tiered",
    "ratePerUnit": 3.94,
    "rateLabel": "3.94 DKK/km first 20,000, then 2.28 DKK/km",
    "rateTiers": [
      {
        "upToUnits": 20000,
        "ratePerUnit": 3.94,
        "label": "First 20,000 km"
      },
      {
        "upToUnits": null,
        "ratePerUnit": 2.28,
        "label": "Over 20,000 km"
      }
    ],
    "commuteTreatment": "policy_dependent",
    "taxYear": 2026,
    "authorityName": "Skattestyrelsen",
    "authorityUrl": "https://sktst.dk/nyheder-og-pressemeddelelser/hoejere-fradrag-til-pendlerne-i-2026",
    "sourceUpdatedAt": "2026-09-18",
    "complianceNotes": "Skattefri kørselsgodtgørelse applies to business driving in own car, and the 20,000 km threshold is counted per employer. The daily commute follows the separate befordringsfradrag, which lov nr. 616 af 30. juni 2026 raised retroactively for the whole of income year 2026: nothing for the first 24 km, DKK 3.17/km from 25 to 120 km, DKK 1.59/km above 120 km, and DKK 3.51/km throughout for residents of yderkommuner and small islands.",
    "sourceLinks": [
      {
        "label": "Skattestyrelsen 2026 mileage rates",
        "url": "https://sktst.dk/nyheder-og-pressemeddelelser/hoejere-fradrag-til-pendlerne-i-2026"
      }
    ]
  },
  {
    "countryCode": "PL",
    "countryLabel": "Poland (Ministerstwo Infrastruktury)",
    "profileOrigin": "official",
    "currency": "PLN",
    "unit": "km",
    "rateModel": "flat",
    "ratePerUnit": 1.15,
    "rateLabel": "PLN 1.15/km (engine > 900 cm³)",
    "rateVariantsNote": "Engine ≤ 900 cm³: PLN 0.89/km. Motorcycles: PLN 0.69/km. Mopeds: PLN 0.42/km.",
    "commuteTreatment": "not_deductible",
    "taxYear": 2026,
    "authorityName": "Ministerstwo Infrastruktury",
    "authorityUrl": "https://isap.sejm.gov.pl/isap.nsf/DocDetails.xsp?id=WDU20230000005",
    "sourceUpdatedAt": "2026-03-16",
    "complianceNotes": "Rate for cars with engine > 900 cm³ (vast majority of vehicles). For ≤ 900 cm³: PLN 0.89/km. Local business travel has monthly km caps by city size (300/500/700 km). Business trips (podróże służbowe) have no km cap.",
    "sourceLinks": [
      {
        "label": "Rozporządzenie Ministra Infrastruktury (Dz.U. 2023 poz. 5)",
        "url": "https://isap.sejm.gov.pl/isap.nsf/DocDetails.xsp?id=WDU20230000005"
      },
      {
        "label": "Podatki.gov.pl: stawki i limity PIT",
        "url": "https://www.podatki.gov.pl/podatki-firmowe/pit/stawki-i-limity/"
      }
    ]
  },
  {
    "countryCode": "PT",
    "countryLabel": "Portugal (Autoridade Tributária)",
    "profileOrigin": "official",
    "currency": "EUR",
    "unit": "km",
    "rateModel": "flat",
    "ratePerUnit": 0.4,
    "rateLabel": "€0.40/km (ajudas de custo)",
    "commuteTreatment": "not_deductible",
    "taxYear": 2026,
    "authorityName": "Autoridade Tributária e Aduaneira",
    "authorityUrl": "https://dre.pt/pesquisa/-/search/243733/details/maximized",
    "sourceUpdatedAt": "2026-03-16",
    "complianceNotes": "Rate applies to business travel (deslocações em serviço) only. Regular commuting is not covered.",
    "sourceLinks": [
      {
        "label": "Portaria 1553-D/2008 (rate regulation)",
        "url": "https://dre.pt/pesquisa/-/search/243733/details/maximized"
      }
    ]
  },
  {
    "countryCode": "BE",
    "countryLabel": "Belgium (SPF Finances)",
    "profileOrigin": "official",
    "currency": "EUR",
    "unit": "km",
    "rateModel": "flat",
    "ratePerUnit": 0.4449,
    "rateLabel": "€0.4449/km through 30 Jun 2026, €0.4761/km from 1 Jul 2026 (annual indexation)",
    "rateSchedule": [
      {
        "effectiveFrom": "2025-07-01",
        "ratePerUnit": 0.4449,
        "label": "From 1 Jul 2025"
      },
      {
        "effectiveFrom": "2026-07-01",
        "ratePerUnit": 0.4761,
        "label": "From 1 Jul 2026"
      }
    ],
    "rateVariantsNote": "Belgium runs two indexation regimes and the employer picks one; check which applies before relying on this figure. This profile uses the annual forfait (Omzendbrief 767 of 08.06.2026): €0.4449/km for Jul 2025–Jun 2026, €0.4761/km for Jul 2026–Jun 2027, and electing it binds for the full Jul–Jun period. On the quarterly mechanism the figures are €0.4326/km for Q1 2026 and €0.4440/km for Q3 2026 — with Q2 2026 replaced by exceptional monthly energy amounts of €0.4571 (April), €0.4841 (May) and €0.5055 (June).",
    "reimbursementCapUnitsPerYear": 24000,
    "commuteTreatment": "not_deductible",
    "taxYear": 2026,
    "authorityName": "SPF BOSA / FOD Financiën",
    "authorityUrl": "https://bosa.belgium.be/nl/news/het-staatsblad-kilometervergoeding-8",
    "sourceUpdatedAt": "2026-09-09",
    "complianceNotes": "Rate is indexed quarterly or annually. Commuting reimbursement is separate (max €500/year tax-exempt for car in income year 2026, up from €490 in 2025), and the exemption falls away if the employee proves actual costs instead. The 24,000 km/year ceiling is an administrative position of the tax authority rather than a figure written into law, and Belgian courts have set it aside for want of a legal basis; treat distance beyond it as arguable, not as automatically excluded.",
    "sourceLinks": [
      {
        "label": "BOSA indexed kilometre allowance",
        "url": "https://bosa.belgium.be/nl/news/het-staatsblad-kilometervergoeding-8"
      }
    ]
  },
  {
    "countryCode": "AT",
    "countryLabel": "Austria (BMF)",
    "profileOrigin": "official",
    "currency": "EUR",
    "unit": "km",
    "rateModel": "flat",
    "ratePerUnit": 0.5,
    "rateLabel": "€0.50/km (amtliches Kilometergeld)",
    "rateVariantsNote": "In force since 1 January 2025 (Kilometergeldverordnung, BGBl. II Nr. 289/2024), which also unified the two-wheeler rates: motorcycles and bicycles are both €0.25/km, with the bicycle rate capped at 3,000 km/year. A carried passenger adds €0.15/km.",
    "reimbursementCapUnitsPerYear": 30000,
    "commuteTreatment": "separate_allowance",
    "taxYear": 2026,
    "authorityName": "Bundesministerium für Finanzen (BMF)",
    "authorityUrl": "https://www.bmf.gv.at/themen/steuern/kraftfahrzeuge/kilometergeld.html",
    "sourceUpdatedAt": "2026-09-18",
    "complianceNotes": "Kilometergeld for business travel with own car. Max 30,000 km/year. Commuting uses Pendlerpauschale separately: up to €3,672/year for the große Pendlerpauschale over 60 km, plus the Pendlereuro, which rose to €6 per one-way kilometre per year in 2026 (it was €2 through 2025).",
    "sourceLinks": [
      {
        "label": "BMF Kilometergeld",
        "url": "https://www.bmf.gv.at/themen/steuern/kraftfahrzeuge/kilometergeld.html"
      }
    ]
  },
  {
    "countryCode": "CH",
    "countryLabel": "Switzerland (ESTV)",
    "profileOrigin": "official",
    "currency": "CHF",
    "unit": "km",
    "rateModel": "flat",
    "ratePerUnit": 0.75,
    "rateLabel": "CHF 0.75/km (federal tax deduction)",
    "rateVariantsNote": "Raised from CHF 0.70 to CHF 0.75 for the 2026 tax year. The federal figure is derived from the TCS annual kilometre price for a reference vehicle, so it is not an independent number from the TCS rate.",
    "commuteTreatment": "policy_dependent",
    "taxYear": 2026,
    "authorityName": "Eidgenössische Steuerverwaltung (ESTV)",
    "authorityUrl": "https://www.estv.admin.ch",
    "sourceUpdatedAt": "2026-09-18",
    "complianceNotes": "Federal rate for business and commuting deduction. The commuting deduction for direct federal tax is capped at CHF 3,000/year (art. 26(1)(a) DBG); cantons set their own limits and many are higher.",
    "sourceLinks": [
      {
        "label": "ESTV Professional Expenses Ordinance",
        "url": "https://www.estv.admin.ch"
      }
    ]
  },
  {
    "countryCode": "SE",
    "countryLabel": "Sweden (Skatteverket)",
    "profileOrigin": "official",
    "currency": "SEK",
    "unit": "km",
    "rateModel": "flat",
    "ratePerUnit": 2.5,
    "rateLabel": "SEK 2.50/km (25 kr/mil, own car)",
    "commuteTreatment": "policy_dependent",
    "taxYear": 2026,
    "authorityName": "Skatteverket",
    "authorityUrl": "https://www.skatteverket.se/servicelankar/otherlanguages/englishengelska/individualsandemployees/declaringtaxesforindividuals/commondeductionsinthetaxreturn.4.7be5268414bea064694c75e.html",
    "sourceUpdatedAt": "2026-03-16",
    "complianceNotes": "Rate applies to own car for business and qualifying commuting. Commuting deduction threshold: SEK 15,000/year (2026); only excess is deductible.",
    "sourceLinks": [
      {
        "label": "Skatteverket common deductions (English)",
        "url": "https://www.skatteverket.se/servicelankar/otherlanguages/englishengelska/individualsandemployees/declaringtaxesforindividuals/commondeductionsinthetaxreturn.4.7be5268414bea064694c75e.html"
      }
    ]
  },
  {
    "countryCode": "NO",
    "countryLabel": "Norway (Skatteetaten)",
    "profileOrigin": "official",
    "currency": "NOK",
    "unit": "km",
    "rateModel": "flat",
    "ratePerUnit": 3.5,
    "rateLabel": "NOK 3.50/km (tax-free allowance)",
    "commuteTreatment": "separate_allowance",
    "taxYear": 2026,
    "authorityName": "Skatteetaten",
    "authorityUrl": "https://www.skatteetaten.no/en/rates/car-allowance-distance-based-allowance/",
    "sourceUpdatedAt": "2026-09-18",
    "complianceNotes": "Tax-free portion of employer mileage reimbursement, at every distance including electric cars. The government standard rate is NOK 5.30/km (2026), so the NOK 1.80 difference is subject to withholding and employer contributions. The commuting deduction (reisefradrag) is separate: NOK 1.90/km in 2026, with a NOK 12,000 floor and a NOK 120,000 upper limit, and a 2.5 km minimum each way.",
    "sourceLinks": [
      {
        "label": "Skatteetaten car allowance rates",
        "url": "https://www.skatteetaten.no/en/rates/car-allowance-distance-based-allowance/"
      }
    ]
  },
  {
    "countryCode": "FI",
    "countryLabel": "Finland (Verohallinto)",
    "profileOrigin": "official",
    "currency": "EUR",
    "unit": "km",
    "rateModel": "flat",
    "ratePerUnit": 0.55,
    "rateLabel": "€0.55/km (2026 tax-free kilometre allowance)",
    "rateVariantsNote": "The commuting deduction allows own-car kilometres only where no transit exists, the walk to a stop is 3 km or more, waiting time reaches two hours, or travel falls between 00:00 and 05:00. The own-car rate for that deduction is €0.27/km, with a €900 deductible floor and a €7,000 ceiling; the binding 2026 decision is not published until late 2026, and a bill to cut the floor to €800 for 2026 was still pending as of September 2026.",
    "commuteTreatment": "separate_allowance",
    "taxYear": 2026,
    "authorityName": "Verohallinto (Finnish Tax Administration)",
    "authorityUrl": "https://www.vero.fi/en/individuals/deductions/kilometre-and-per-diem-allowances/",
    "sourceUpdatedAt": "2026-09-18",
    "complianceNotes": "The €0.55/km is for work trips (temporary business travel) only. Commuting to a permanent workplace is relieved separately through the matkakuluvähennys, which is computed on the cheapest available mode — normally public transport fares, not car kilometres.",
    "sourceLinks": [
      {
        "label": "Verohallinto kilometre and per diem allowances",
        "url": "https://www.vero.fi/en/individuals/deductions/kilometre-and-per-diem-allowances/"
      }
    ]
  },
  {
    "countryCode": "LU",
    "countryLabel": "Luxembourg (Administration des contributions)",
    "profileOrigin": "official",
    "currency": "EUR",
    "unit": "km",
    "rateModel": "flat",
    "ratePerUnit": 0.3,
    "rateLabel": "€0.30/km (indemnité kilométrique)",
    "commuteTreatment": "separate_allowance",
    "taxYear": 2026,
    "authorityName": "Règlement du Gouvernement en Conseil / Administration des contributions directes",
    "authorityUrl": "https://legilux.public.lu/eli/etat/leg/rgc/2015/06/19/n1/jo",
    "sourceUpdatedAt": "2026-09-18",
    "complianceNotes": "The €0.30/km is the civil-service rate fixed by the Règlement du Gouvernement en Conseil of 19 June 2015, unindexed since. Circulaire L.I.R. n° 115/6 makes it the tax-free ceiling for private-sector employees too: anything above is taxable salary. It must not be applied to home-to-work travel, which is taxable and relieved instead through the unités d'éloignement deduction (€99 per unit per year, first 4 units disregarded, capped at 26 units = €2,574).",
    "sourceLinks": [
      {
        "label": "RGC du 19 juin 2015 fixant l'indemnité kilométrique",
        "url": "https://legilux.public.lu/eli/etat/leg/rgc/2015/06/19/n1/jo"
      },
      {
        "label": "Circulaire L.I.R. n° 115/6 du 13 juillet 2018",
        "url": "https://impotsdirects.public.lu/dam-assets/fr/legislation/legi18/circulaireLIR-115-6du13072018.pdf"
      },
      {
        "label": "ACD: frais de déplacement (unités d'éloignement)",
        "url": "https://impotsdirects.public.lu/fr/az/f/frais-deplacement-forfaitaires/frais-depl.html"
      }
    ]
  },
  {
    "countryCode": "HR",
    "countryLabel": "Croatia (Porezna uprava)",
    "profileOrigin": "official",
    "currency": "EUR",
    "unit": "km",
    "rateModel": "flat",
    "ratePerUnit": 0.5,
    "rateLabel": "€0.50/km (neoporezivi primitak)",
    "commuteTreatment": "not_deductible",
    "taxYear": 2026,
    "authorityName": "Porezna uprava",
    "authorityUrl": "https://porezna-uprava.gov.hr/hr/neoporezive-naknade-potpore-darovi-nagrade-dnevnice-dodaci-otpremnine-i-drugi-primici-koji-se-ne-smatraju-dohodkom-od-nesamostalnog-rada/4680",
    "sourceUpdatedAt": "2026-09-18",
    "complianceNotes": "Tax-free maximum for business use of a personal car, in force since 2 January 2024 (NN 143/2023); €0.40/km applied for 2023. Requires an evidencija o korištenju privatnog automobila or a putni nalog with opening and closing odometer readings. Commuting is separate and has no per-km figure: an employer may only reimburse it tax-free at the price of a public-transport ticket, so the €0.50 must never be applied to it.",
    "sourceLinks": [
      {
        "label": "Porezna uprava: neoporezive naknade (rate in force since 2 January 2024)",
        "url": "https://porezna-uprava.gov.hr/hr/neoporezive-naknade-potpore-darovi-nagrade-dnevnice-dodaci-otpremnine-i-drugi-primici-koji-se-ne-smatraju-dohodkom-od-nesamostalnog-rada/4680"
      }
    ]
  },
  {
    "countryCode": "SI",
    "countryLabel": "Slovenia (Uredba o davčni obravnavi povračil stroškov)",
    "profileOrigin": "official",
    "currency": "EUR",
    "unit": "km",
    "rateModel": "flat",
    "ratePerUnit": 0.43,
    "rateLabel": "€0.43/km (business trip allowance)",
    "rateVariantsNote": "Commuting is a separate scheme at €0.21/km of home-to-workplace distance per day present, provided the workplace is at least 1 km away, with €140/month tax-free regardless if the computed total falls below it. It is nil where the employer provides a car with fuel.",
    "commuteTreatment": "separate_allowance",
    "taxYear": 2026,
    "authorityName": "Finančna uprava Republike Slovenije (FURS)",
    "authorityUrl": "https://www.uradni-list.si/glasilo-uradni-list-rs/vsebina/2022-01-2098/",
    "sourceUpdatedAt": "2026-09-18",
    "complianceNotes": "Kilometrina za službeno pot, unchanged since July 2022 (Uradni list RS 87/2022), claimed on a potni nalog. Amounts above €0.43/km are taxable. Business driving inside the city is still €0.43/km."
  },
  {
    "countryCode": "EE",
    "countryLabel": "Estonia (EMTA)",
    "profileOrigin": "official",
    "currency": "EUR",
    "unit": "km",
    "rateModel": "flat",
    "ratePerUnit": 0.5,
    "rateLabel": "€0.50/km (tax-exempt business mileage, max €550/month)",
    "rateVariantsNote": "There is no separate commuting allowance. Home-to-work travel is tax-free only where TuMS § 48 lg 5¹ applies (public transport unusable in reasonable time or cost, disability, an employer vehicle with 8 or more seats, or a residence at least 50 km from work); where it does and the employee drives their own car, it is reimbursed under these same €0.50/km and €550/month limits.",
    "commuteTreatment": "policy_dependent",
    "taxYear": 2026,
    "authorityName": "Maksu- ja Tolliamet (EMTA)",
    "authorityUrl": "https://www.emta.ee/en/admin/content/handbook_article/338",
    "sourceUpdatedAt": "2026-09-18",
    "complianceNotes": "Isikliku sõiduauto kasutamise hüvitis: €0.50/km tax-exempt, capped at €550 per calendar month per employer (raised from €0.30 and €335 on 1 January 2025). A sõidupäevik is mandatory — without a logbook the whole payment is wage income.",
    "sourceLinks": [
      {
        "label": "EMTA business trips handbook",
        "url": "https://www.emta.ee/en/admin/content/handbook_article/338"
      }
    ]
  },
  {
    "countryCode": "CY",
    "countryLabel": "Cyprus (Tax Department)",
    "profileOrigin": "official",
    "currency": "EUR",
    "unit": "km",
    "rateModel": "flat",
    "ratePerUnit": 0.25,
    "rateLabel": "€0.25/km (tax-free mileage)",
    "commuteTreatment": "not_deductible",
    "taxYear": 2026,
    "authorityName": "Cyprus Tax Department",
    "sourceUpdatedAt": "2026-03-16",
    "complianceNotes": "Tax-free if documented with a logbook. Only business-related km qualify; commuting excluded."
  },
  {
    "countryCode": "MT",
    "countryLabel": "Malta (Inland Revenue)",
    "profileOrigin": "official",
    "currency": "EUR",
    "unit": "km",
    "rateModel": "flat",
    "ratePerUnit": 0.35,
    "rateLabel": "€0.35/km (tax-free business mileage)",
    "commuteTreatment": "not_deductible",
    "taxYear": 2026,
    "authorityName": "Commissioner for Revenue",
    "sourceUpdatedAt": "2026-03-16",
    "complianceNotes": "Tax-free if documented with logbook. Amounts above €0.35/km treated as fringe benefit. Logbook retained 6 years."
  },
  {
    "countryCode": "IS",
    "countryLabel": "Iceland (Skatturinn)",
    "profileOrigin": "official",
    "currency": "ISK",
    "unit": "km",
    "rateModel": "flat",
    "ratePerUnit": 142,
    "rateLabel": "ISK 142/km (ökutækjastyrkur, first band of a degressive scale)",
    "rateVariantsNote": "This profile prices the first band only. The Icelandic rate is degressive and, unlike every other tiered profile here, not marginal: the band your total annual business mileage falls into sets the rate for all of it, so crossing a threshold reprices kilometres already driven. 2026 runs from ISK 142/km (0-1,000 km) down to ISK 83/km (15,001 km and above) — check the band your annual total lands in before relying on the amount. The separate akstursgjald paid under state employment agreements is a different scheme at ISK 150/135/120 per km from 1 June 2026.",
    "commuteTreatment": "not_deductible",
    "taxYear": 2026,
    "authorityName": "Skatturinn (Directorate of Internal Revenue)",
    "authorityUrl": "https://www.skatturinn.is/einstaklingar/tekjur-og-fradraettir/okutaekjastyrkur/",
    "sourceUpdatedAt": "2026-09-18",
    "complianceNotes": "Rate set annually by Skatturinn in the skattmat. Driving log required.",
    "sourceLinks": [
      {
        "label": "Skatturinn ökutækjastyrkur",
        "url": "https://www.skatturinn.is/einstaklingar/tekjur-og-fradraettir/okutaekjastyrkur/"
      }
    ]
  }
];
