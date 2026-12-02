export type Unit = 'km' | 'miles';

/** A distance band. `upToUnits` is the inclusive upper bound of the band, null for no bound. */
export interface RateTier {
  upToUnits: number | null;
  ratePerUnit: number;
  label: string;
}

/** Trip purposes some countries pay at their own rate (the US medical, charity and moving rates). */
export type Purpose = 'business' | 'medical' | 'charity' | 'moving';

/** A rate in force from `effectiveFrom` (YYYY-MM-DD, inclusive) until the next period starts. */
export interface RatePeriod {
  effectiveFrom: string;
  ratePerUnit: number;
  label: string;
  ratesByClassification?: Partial<Record<Purpose, number>>;
  rateTiers?: RateTier[];
}

export interface RateVariant {
  label: string;
  rateTiers: RateTier[];
}

export interface Source {
  label: string;
  url: string;
}

export interface MileageProfile {
  /** ISO 3166-1 alpha-2. */
  countryCode: string;
  countryLabel: string;
  /** 'official' is a rate the authority publishes; 'localized_generic' is a common default where none is set. */
  profileOrigin: 'official' | 'localized_generic' | 'manual';
  /** ISO 4217. */
  currency: string;
  unit: Unit;
  rateModel: 'flat' | 'tiered';
  /** The current headline rate. */
  ratePerUnit: number;
  rateLabel: string;
  rateTiers?: RateTier[];
  /** Dated rates, oldest first. */
  rateSchedule?: RatePeriod[];
  ratesByClassification?: Partial<Record<Purpose, number>>;
  /** Rate tables chosen by a vehicle property, such as France's fiscal horsepower (CV). */
  rateVariants?: Record<string, RateVariant>;
  defaultRateVariant?: string;
  rateVariantsNote?: string;
  /** Rates for an electric vehicle are multiplied by this (France: 1.2). */
  electricVehicleMultiplier?: number;
  /** Distance per year above which nothing more is paid. */
  reimbursementCapUnitsPerYear?: number;
  /** Whether the cap applies to each vehicle separately rather than to the person. */
  reimbursementCapPerVehicle?: boolean;
  /** MM-DD on which the distance count and the cap reset. January 1 when absent. */
  capYearStart?: string;
  commuteTreatment: 'not_deductible' | 'allowed_tax_free' | 'separate_allowance' | 'policy_dependent';
  taxYear: number;
  authorityName: string;
  authorityUrl?: string;
  /** When the rate was last checked against the authority, YYYY-MM-DD. */
  sourceUpdatedAt: string;
  complianceNotes: string;
  sourceLinks?: Source[];
}
