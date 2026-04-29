import { useState } from 'react';
import { BackupJobList } from './components/BackupJobList';
import { LicenseBadge } from './components/LicenseBadge';
import { NewJobForm } from './components/NewJobForm';
import { MOCK_LICENSE } from './state/license';
import { MOCK_JOBS, addJob, createJob } from './state/jobs';
import type { BackupJob } from './types';

export const App = () => {
  const [jobs, setJobs] = useState<BackupJob[]>(MOCK_JOBS);

  return (
    <main className="container">
      <header className="header">
        <div>
          <h1>BackupGuard Desktop</h1>
          <p>Safe backup scheduler UI scaffold with mock data</p>
        </div>
        <LicenseBadge license={MOCK_LICENSE} />
      </header>

      <div className="grid">
        <NewJobForm
          onAdd={(input) => {
            const job = createJob(input);
            setJobs((prev) => addJob(prev, job));
          }}
        />
        <BackupJobList jobs={jobs} />
      </div>
    </main>
  );
};
