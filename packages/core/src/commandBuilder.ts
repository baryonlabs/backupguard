import type { BackupPolicy, SyncBuildOptions } from "./types";

function quote(value: string): string {
  return `"${value.replace(/"/g, '\\"')}"`;
}

function buildRsync(policy: BackupPolicy): string {
  const parts = ["rsync", "-a", `${quote(policy.source)}/`, quote(policy.destination)];

  if (!policy.deleteProtection) {
    parts.push("--delete");
  }

  return parts.join(" ");
}

function buildRobocopy(policy: BackupPolicy): string {
  const parts = ["robocopy", quote(policy.source), quote(policy.destination), "/E", "/R:1", "/W:1"];

  if (!policy.deleteProtection) {
    parts.push("/MIR");
  }

  return parts.join(" ");
}

export function buildSyncCommand(options: SyncBuildOptions): string {
  const { platform, policy } = options;

  if (platform === "mac" || platform === "linux") {
    return buildRsync(policy);
  }

  if (platform === "windows") {
    return buildRobocopy(policy);
  }

  const unsupported = platform satisfies never;
  throw new Error(`Unsupported platform: ${unsupported}`);
}
