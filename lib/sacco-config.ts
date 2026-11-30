/**
 * Single source of truth for Moenco SACCO's business figures.
 * Sourced from the signed-off Business Requirements Document (Moenco SACCO Mobile App
 * and Admin Panel, v1.0, Pitron Technology Solutions, 26 November 2026).
 * `confirmed: false` marks anything not stated in that document —
 * pages must hedge those ("to be confirmed") instead of stating them as fact.
 */

export interface ConfirmableValue<T> {
  value: T
  confirmed: boolean
}

export const ORG = {
  nameEn: 'Moenco Workers Savings and Credit Cooperative',
  nameAm: 'ሞኤንኮ ሰራተኞች ቁጠባና ብድር ህብረት ስራ ማህበር',
  shortName: 'Moenco SACCO',
}

export const BANKING = {
  bankNameEn: 'Zemen Bank',
  bankNameAm: 'ዘመን ባንክ',
  accountNumber: '202410701604018',
  accountNameEn: 'Moenco Worker Saving and Credit',
  accountNameAm: 'ሞኤንኮ ሠራተኞች ቁጠባና ብድር',
}

export const MEMBERSHIP_FEES = {
  registration: { value: 1400, confirmed: true } as ConfirmableValue<number>,
  application: { value: 1068, confirmed: true } as ConfirmableValue<number>,
  annualCharity: { value: 600, confirmed: true } as ConfirmableValue<number>,
  annualRetirement: { value: 420, confirmed: true } as ConfirmableValue<number>,
  minimumShares: { value: 5, confirmed: true } as ConfirmableValue<number>,
  pricePerShare: { value: 1000, confirmed: true } as ConfirmableValue<number>,
  minimumShareCapital: { value: 5000, confirmed: true } as ConfirmableValue<number>,
}

export const SAVINGS_RULES = {
  nonManagement: { minPercent: 5, maxPercent: 50 },
  management: { minimumInitialAmount: 5290, annualIncreasePercent: 15 },
  /** A member can request a saving increase any time, but a decrease only after 1 year since the last change. */
  decreaseWaitYears: 1,
  /** Simple interest on the saving principal only; interest earned does not itself earn interest. */
  monthlyInterestRatePercent: 5,
}

export const SALARY_RANGES = [
  { range: 1, minGross: 5000, maxGross: 25000 },
  { range: 2, minGross: 25001, maxGross: 50000 },
  { range: 3, minGross: 50001, maxGross: 100000 },
  { range: 4, minGross: 100001, maxGross: null as number | null },
]

export const GUARANTOR_LIMITS = {
  bySalaryRange: [
    { range: 1, canGuaranteeUpTo: 150000 },
    { range: 2, canGuaranteeUpTo: 200000 },
    { range: 3, canGuaranteeUpTo: 225000 },
    { range: 4, canGuaranteeUpTo: 250000 },
  ],
  longMembershipExceptions: [
    { salaryRange: '3 or 4', minYears: 10, maxYears: 14, canGuaranteeUpTo: 400000 },
    { salaryAbove: 40000, minYears: 7, maxYears: 9, canGuaranteeUpTo: 300000 },
  ],
}

export const LOAN_PRODUCTS = {
  normal: {
    maxAmount: 1_200_000,
    maxAmountSubBranchCommittee: 1_300_000,
    maxAmountManagementCommittee: 1_400_000,
    maxMonths: 84,
    annualInterestRate: 0.09,
    interestMethod: 'reducing-balance' as const,
    minMembershipMonths: 6,
    minMembershipMonthsIfRejoined: 12,
    /** Monthly repayment on a Normal loan cannot exceed this share of gross salary. */
    maxMonthlyRepaymentFractionOfSalary: 1 / 3,
    guarantorRequired: true,
    topUpAvailable: true,
    insurance: {
      confirmed: true,
      /** Charged only on the guaranteed portion (the part not covered by the borrower's own savings). */
      marriedUpTo100k: 0.01,
      marriedOver100k: 0.02,
      singleUpTo100k: 0.005,
      singleOver100k: 0.01,
    },
  },
  material: {
    maxAmount: 100_000,
    maxMonths: 12,
    serviceChargeRate: 0.05,
    requestWindow: 'any-time' as const,
    guarantorRequired: true,
    topUpAvailable: false,
  },
  holiday: {
    minAmount: 15_000,
    maxAmount: 20_000,
    /** 12 months for a request made in April; 1 month shorter for each month after April. */
    maxMonthsIfRequestedInApril: 12,
    serviceChargeRate: 0.05,
    requestWindow: 'opens-april' as const,
    guarantorRequired: true,
    topUpAvailable: false,
  },
}

/** Waiting period of consecutive on-time repayment months required before each Normal-loan top-up round. */
export const TOP_UP_WAITING_MONTHS = [12, 18, 24]
export const TOP_UP_WAITING_MONTHS_INCREMENT_AFTER = 6

export const BRANCHES = [
  'Head Office',
  'Southern Addis',
  'Kality Machinery',
  'Adama',
  'Hawassa',
  'Bahir Dar',
  'Dire Dawa',
  'Jacros (BYD)',
]
export const BRANCH_COUNT = BRANCHES.length

export const CONTACT = {
  emailConfirmed: false,
  phoneConfirmed: false,
  workingHoursConfirmed: false,
}
