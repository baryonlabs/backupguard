export type BackupJob = {
  id: string;
  path: string;
  frequency: 'hourly' | 'daily' | 'weekly';
  deleteProtection: boolean;
  status: 'idle' | 'running' | 'error';
  lastRun: string;
};

export type LicenseTier = 'free' | 'pro' | 'enterprise';

export type LicenseState = {
  tier: LicenseTier;
  validUntil: string;
  seatsUsed: number;
  seatsTotal: number;
};
