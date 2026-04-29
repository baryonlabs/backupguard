import type { BackupJob } from '../types';

export const MOCK_JOBS: BackupJob[] = [
  {
    id: 'job-1',
    path: '/Users/shared/projects',
    frequency: 'daily',
    deleteProtection: true,
    status: 'idle',
    lastRun: '2026-04-28 23:10'
  },
  {
    id: 'job-2',
    path: '/Volumes/archive/finance',
    frequency: 'weekly',
    deleteProtection: true,
    status: 'running',
    lastRun: '2026-04-29 08:20'
  }
];

export const createJob = (input: {
  path: string;
  frequency: BackupJob['frequency'];
  deleteProtection: boolean;
}): BackupJob => {
  const normalizedPath = input.path.trim();
  if (!normalizedPath) {
    throw new Error('Path is required');
  }

  return {
    id: `job-${Date.now()}`,
    path: normalizedPath,
    frequency: input.frequency,
    deleteProtection: input.deleteProtection,
    status: 'idle',
    lastRun: 'never'
  };
};

export const addJob = (jobs: BackupJob[], newJob: BackupJob): BackupJob[] => {
  return [newJob, ...jobs];
};
