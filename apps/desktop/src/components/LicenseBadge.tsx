import type { LicenseState } from '../types';
import { licenseLabel } from '../state/license';

type Props = {
  license: LicenseState;
};

export const LicenseBadge = ({ license }: Props) => {
  return (
    <div className="license-badge" aria-label="license status">
      <span className="dot" />
      <strong>{licenseLabel(license)}</strong>
      <small>Valid until {license.validUntil}</small>
    </div>
  );
};
