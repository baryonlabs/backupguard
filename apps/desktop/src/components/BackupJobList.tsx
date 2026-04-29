import type { BackupJob } from '../types';

type Props = {
  jobs: BackupJob[];
};

export const BackupJobList = ({ jobs }: Props) => {
  return (
    <section className="panel">
      <h2>Backup Jobs</h2>
      <ul className="job-list">
        {jobs.map((job) => (
          <li key={job.id} className="job-item">
            <div>
              <div className="job-path">{job.path}</div>
              <div className="job-meta">
                {job.frequency} · Delete protection: {job.deleteProtection ? 'ON' : 'OFF'}
              </div>
            </div>
            <div className={`status status-${job.status}`}>{job.status}</div>
          </li>
        ))}
      </ul>
    </section>
  );
};
