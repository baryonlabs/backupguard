import type { LicenseDecision, LicenseMode, RuntimeEnvironment } from "./types";

export function evaluateLicensePolicy(
  mode: LicenseMode,
  env: RuntimeEnvironment
): LicenseDecision {
  if (env.userCount < 1) {
    return {
      compliant: false,
      requiresPaid: false,
      reason: "userCount must be at least 1"
    };
  }

  const businessScale = env.userCount >= 2 || env.sharedNas;

  if (mode === "personal") {
    if (businessScale) {
      return {
        compliant: false,
        requiresPaid: true,
        reason: "Personal license only supports one user on non-shared storage"
      };
    }

    return {
      compliant: true,
      requiresPaid: false,
      reason: "Eligible for personal free use"
    };
  }

  return {
    compliant: true,
    requiresPaid: businessScale,
    reason: businessScale
      ? "Business usage requires paid license for 2+ users or shared NAS"
      : "Business mode with single user and non-shared storage does not require paid tier"
  };
}
