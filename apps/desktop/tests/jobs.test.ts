import { describe, expect, it } from 'vitest';
import { addJob, createJob } from '../src/state/jobs';

describe('jobs state helpers', () => {
  it('creates a normalized job from form input', () => {
    const job = createJob({
      path: '   /tmp/backup-target   ',
      frequency: 'hourly',
      deleteProtection: false
    });

    expect(job.path).toBe('/tmp/backup-target');
    expect(job.frequency).toBe('hourly');
    expect(job.deleteProtection).toBe(false);
    expect(job.status).toBe('idle');
  });

  it('adds a new job to the front of list', () => {
    const initial = [
      {
        id: 'old',
        path: '/old',
        frequency: 'daily' as const,
        deleteProtection: true,
        status: 'idle' as const,
        lastRun: 'never'
      }
    ];

    const next = addJob(initial, {
      id: 'new',
      path: '/new',
      frequency: 'weekly',
      deleteProtection: false,
      status: 'running',
      lastRun: '2026-04-29 08:30'
    });

    expect(next[0].id).toBe('new');
    expect(next).toHaveLength(2);
  });
});
