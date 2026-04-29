# @backupguard/core

TypeScript core engine for BackupGuard policy evaluation and platform-specific sync command generation.

## Features

- Backup policy types: `source`, `destination`, `schedule`, `deleteProtection`, `licenseMode`
- License evaluator
  - `personal`: free for single user on non-shared storage
  - `business`: paid required when 2+ users or shared NAS
- Sync command builder
  - macOS/Linux: `rsync` (`deleteProtection=true` prevents `--delete`)
  - Windows: `robocopy` (`deleteProtection=true` prevents `/MIR`)

## API

- `evaluateLicensePolicy(mode, env)`
- `buildSyncCommand({ platform, policy })`
