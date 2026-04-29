import type { LicenseState } from '../types';

export const MOCK_LICENSE: LicenseState = {
  tier: 'pro',
  validUntil: '2027-03-31',
  seatsUsed: 4,
  seatsTotal: 10
};

export const licenseLabel = (license: LicenseState): string => {
  return `${license.tier.toUpperCase()} · ${license.seatsUsed}/${license.seatsTotal} seats`;
};
