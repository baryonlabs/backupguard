import { describe, expect, it } from "vitest";
import { buildSyncCommand, evaluateLicensePolicy, type BackupPolicy } from "../../packages/core/src";

const basePolicy: BackupPolicy = {
  source: "/src",
  destination: "/dst",
  schedule: { type: "cron", expression: "0 2 * * *" },
  deleteProtection: true,
  licenseMode: "personal"
};

describe("evaluateLicensePolicy", () => {
  it("accepts personal single-user non-shared usage as free", () => {
    const result = evaluateLicensePolicy("personal", { userCount: 1, sharedNas: false });
    expect(result.compliant).toBe(true);
    expect(result.requiresPaid).toBe(false);
  });

  it("rejects personal usage with multiple users", () => {
    const result = evaluateLicensePolicy("personal", { userCount: 2, sharedNas: false });
    expect(result.compliant).toBe(false);
    expect(result.requiresPaid).toBe(true);
  });

  it("rejects personal usage with shared NAS", () => {
    const result = evaluateLicensePolicy("personal", { userCount: 1, sharedNas: true });
    expect(result.compliant).toBe(false);
    expect(result.requiresPaid).toBe(true);
  });

  it("marks business multi-user usage as paid-required", () => {
    const result = evaluateLicensePolicy("business", { userCount: 3, sharedNas: false });
    expect(result.compliant).toBe(true);
    expect(result.requiresPaid).toBe(true);
  });

  it("rejects invalid user count", () => {
    const result = evaluateLicensePolicy("business", { userCount: 0, sharedNas: false });
    expect(result.compliant).toBe(false);
  });
});

describe("buildSyncCommand", () => {
  it("builds rsync without --delete when deleteProtection is true", () => {
    const command = buildSyncCommand({ platform: "linux", policy: basePolicy });
    expect(command).toContain("rsync");
    expect(command).not.toContain("--delete");
  });

  it("builds rsync with --delete when deleteProtection is false", () => {
    const command = buildSyncCommand({
      platform: "mac",
      policy: { ...basePolicy, deleteProtection: false }
    });
    expect(command).toContain("--delete");
  });

  it("builds robocopy without /MIR when deleteProtection is true", () => {
    const command = buildSyncCommand({ platform: "windows", policy: basePolicy });
    expect(command).toContain("robocopy");
    expect(command).not.toContain("/MIR");
  });

  it("builds robocopy with /MIR when deleteProtection is false", () => {
    const command = buildSyncCommand({
      platform: "windows",
      policy: { ...basePolicy, deleteProtection: false }
    });
    expect(command).toContain("/MIR");
  });

  it("quotes source and destination paths", () => {
    const command = buildSyncCommand({
      platform: "linux",
      policy: { ...basePolicy, source: "/path with space/src", destination: "/path with space/dst" }
    });
    expect(command).toContain('"/path with space/src"/');
    expect(command).toContain('"/path with space/dst"');
  });
});
