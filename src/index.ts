import { profiles } from './profiles.ts';
import type { MileageProfile, Purpose, RatePeriod, RateTier, Unit } from './types.ts';

export { profiles };
export type * from './types.ts';

export interface RateOptions {
  /** Defaults to 'business'. Only countries with a rate for the purpose accept another one. */
  purpose?: Purpose;
  /** A key of the profile's `rateVariants`, such as '5cv' for France. Defaults to `defaultRateVariant`. */
  variant?: string;
  /** Applies the profile's `electricVehicleMultiplier`. */
  electric?: boolean;
}

export interface Rate {
  country: string;
  currency: string;
  unit: Unit;
  /** The rate for the first band; for a flat rate, the rate. */
  ratePerUnit: number;
  /** The bands from zero distance this year. A flat rate is one band with no upper bound. */
  tiers: RateTier[];
  /** The schedule period the rate came from, when the profile has a schedule. */
  period?: RatePeriod;
}

export interface CalculateInput extends RateOptions {
  country: string;
  /** Distance in the profile's unit (miles for GB and US, km elsewhere). */
  distance: number;
  /** Day of travel, YYYY-MM-DD or a Date read in local time. Defaults to today. */
  date?: string | Date;
  /** Distance already claimed this year (from `capYearStart`), which moves the trip up the bands and uses up the cap. */
  priorDistance?: number;
}

export interface Calculation extends Rate {
  /** Rounded to the cent. */
  amount: number;
  /** The distance paid for, after the annual cap. */
  paidDistance: number;
  /** The distance paid at each rate, in band order. */
  parts: Array<{ distance: number; ratePerUnit: number }>;
}

/** The profile for an ISO 3166-1 alpha-2 country code, case-insensitive. */
export function getProfile(country: string): MileageProfile | undefined {
  const code = country.toUpperCase();
  return profiles.find((profile) => profile.countryCode === code);
}

function requireProfile(country: string): MileageProfile {
  const profile = getProfile(country);
  if (!profile) {
    throw new RangeError(`No mileage rate for country "${country}". Known: ${profiles.map((p) => p.countryCode).join(', ')}`);
  }
  return profile;
}

function dateKey(date: string | Date | undefined): string {
  const value = date ?? new Date();
  if (typeof value === 'string') {
    if (!/^\d{4}-\d{2}-\d{2}$/.test(value)) throw new RangeError(`Expected a YYYY-MM-DD date, got "${value}"`);
    return value;
  }
  if (Number.isNaN(value.getTime())) throw new RangeError('Invalid Date');
  const pad = (n: number) => String(n).padStart(2, '0');
  return `${value.getFullYear()}-${pad(value.getMonth() + 1)}-${pad(value.getDate())}`;
}

/** The last period starting on or before `day`. Profiles keep their schedules oldest first. */
function periodOn(day: string, schedule: readonly RatePeriod[]): RatePeriod | undefined {
  let found: RatePeriod | undefined;
  for (const period of schedule) {
    if (period.effectiveFrom > day) break;
    found = period;
  }
  return found;
}

function scale(tiers: readonly RateTier[], multiplier: number): RateTier[] {
  // Rates carry three decimals and multipliers one, so four decimals hold the product exactly.
  return tiers.map((tier) => ({ ...tier, ratePerUnit: Math.round(tier.ratePerUnit * multiplier * 10_000) / 10_000 }));
}

/**
 * The rate in force in `country` on `date`.
 *
 * Throws a RangeError for an unknown country, a date before the profile's first dated rate, a purpose
 * the country has no rate for, or an unknown variant. A profile without a schedule carries only the
 * rate for its `taxYear` and returns it for any date.
 */
export function rateOn(country: string, date?: string | Date, options: RateOptions = {}): Rate {
  const profile = requireProfile(country);
  const day = dateKey(date);
  const purpose = options.purpose ?? 'business';

  let period: RatePeriod | undefined;
  if (profile.rateSchedule?.length) {
    period = periodOn(day, profile.rateSchedule);
    if (!period) {
      throw new RangeError(`${profile.countryCode} rates start on ${profile.rateSchedule[0]!.effectiveFrom}; no rate for ${day}`);
    }
  }

  let tiers: RateTier[];
  if (profile.rateVariants) {
    const id = options.variant ?? profile.defaultRateVariant;
    const variant = id === undefined ? undefined : profile.rateVariants[id];
    if (!variant) {
      throw new RangeError(`${profile.countryCode} has no rate variant "${id}". Known: ${Object.keys(profile.rateVariants).join(', ')}`);
    }
    tiers = variant.rateTiers;
  } else if (profile.rateModel === 'tiered') {
    // A tiered profile's schedule carries its own bands (HMRC's 45p became 55p on 6 April 2026).
    tiers = period?.rateTiers ?? profile.rateTiers ?? [];
  } else {
    const byPurpose = period ? period.ratesByClassification : profile.ratesByClassification;
    const rate = purpose === 'business' ? (byPurpose?.business ?? period?.ratePerUnit ?? profile.ratePerUnit) : byPurpose?.[purpose];
    if (rate === undefined) {
      throw new RangeError(`${profile.countryCode} has no ${purpose} mileage rate`);
    }
    tiers = [{ upToUnits: null, ratePerUnit: rate, label: period?.label ?? profile.rateLabel }];
  }

  if (purpose !== 'business' && profile.rateModel === 'tiered') {
    throw new RangeError(`${profile.countryCode} has no ${purpose} mileage rate`);
  }
  if (options.electric && profile.electricVehicleMultiplier) {
    tiers = scale(tiers, profile.electricVehicleMultiplier);
  }

  return {
    country: profile.countryCode,
    currency: profile.currency,
    unit: profile.unit,
    ratePerUnit: tiers[0]!.ratePerUnit,
    tiers,
    ...(period ? { period } : {}),
  };
}

/**
 * The tax-free allowance for one trip, or one total, driven on `date`.
 *
 * Bands are marginal: with `priorDistance` 9,900 miles, a 200-mile UK trip pays 100 miles at the first
 * rate and 100 at the second. The annual cap (Australia 5,000 km, Austria 30,000 km, Belgium 24,000 km)
 * pays nothing beyond it. The caller decides which year `priorDistance` counts; see `capYearStart`.
 */
export function calculate(input: CalculateInput): Calculation {
  const { distance, priorDistance = 0 } = input;
  if (!(distance >= 0) || !(priorDistance >= 0)) {
    throw new RangeError('distance and priorDistance must be non-negative numbers');
  }
  const profile = requireProfile(input.country);
  const rate = rateOn(input.country, input.date, input);

  const cap = profile.reimbursementCapUnitsPerYear;
  const paidDistance = cap ? Math.max(0, Math.min(distance, cap - priorDistance)) : distance;

  const parts: Calculation['parts'] = [];
  let at = priorDistance;
  let remaining = paidDistance;
  let amount = 0;
  for (const tier of rate.tiers) {
    if (remaining <= 0) break;
    const top = tier.upToUnits ?? Infinity;
    const inTier = Math.min(remaining, Math.max(0, top - at));
    if (inTier <= 0) continue;
    parts.push({ distance: inTier, ratePerUnit: tier.ratePerUnit });
    amount += inTier * tier.ratePerUnit;
    remaining -= inTier;
    at += inTier;
  }

  return { ...rate, amount: Math.round(amount * 100) / 100, paidDistance, parts };
}
