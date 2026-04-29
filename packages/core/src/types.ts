export type LicenseMode = "personal" | "business";

export type SchedulePolicy = {
  type: "cron" | "interval";
  expression: string;
};

export type BackupPolicy = {
  source: string;
  destination: string;
  schedule: SchedulePolicy;
  deleteProtection: boolean;
  licenseMode: LicenseMode;
};

export type RuntimeEnvironment = {
  userCount: number;
  sharedNas: boolean;
};

export type Platform = "mac" | "linux" | "windows";

export type SyncBuildOptions = {
  platform: Platform;
  policy: BackupPolicy;
};

export type LicenseDecision = {
  compliant: boolean;
  requiresPaid: boolean;
  reason: string;
};
