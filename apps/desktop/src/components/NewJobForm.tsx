import { useState } from 'react';
import type { BackupJob } from '../types';

type Props = {
  onAdd: (input: {
    path: string;
    frequency: BackupJob['frequency'];
    deleteProtection: boolean;
  }) => void;
};

export const NewJobForm = ({ onAdd }: Props) => {
  const [path, setPath] = useState('');
  const [frequency, setFrequency] = useState<BackupJob['frequency']>('daily');
  const [deleteProtection, setDeleteProtection] = useState(true);

  return (
    <section className="panel">
      <h2>Add New Job</h2>
      <form
        className="form"
        onSubmit={(e) => {
          e.preventDefault();
          onAdd({ path, frequency, deleteProtection });
          setPath('');
          setFrequency('daily');
          setDeleteProtection(true);
        }}
      >
        <label>
          Path
          <input
            value={path}
            onChange={(e) => setPath(e.target.value)}
            placeholder="/Volumes/data/project"
            required
          />
        </label>

        <label>
          Frequency
          <select value={frequency} onChange={(e) => setFrequency(e.target.value as BackupJob['frequency'])}>
            <option value="hourly">Hourly</option>
            <option value="daily">Daily</option>
            <option value="weekly">Weekly</option>
          </select>
        </label>

        <label className="toggle">
          <input
            type="checkbox"
            checked={deleteProtection}
            onChange={(e) => setDeleteProtection(e.target.checked)}
          />
          Delete protection
        </label>

        <button type="submit">Add Job</button>
      </form>
    </section>
  );
};
