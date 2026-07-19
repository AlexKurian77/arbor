import EvidenceTable from '../../../components/EvidenceTable/EvidenceTable';
import { getEvidenceForFounder } from '../../../data/evidence';

export default function EvidenceTab({ founder }) {
  const evidenceData = getEvidenceForFounder(founder.id);

  if (evidenceData.length === 0) {
    return <p style={{ color: 'var(--color-text-tertiary)', fontSize: '0.8125rem' }}>No evidence collected yet.</p>;
  }

  return (
    <div>
      <p style={{ fontSize: '0.8125rem', color: 'var(--color-text-secondary)', marginBottom: 'var(--space-4)' }}>
        Every claim is traceable. Click a row to see the supporting evidence chain.
      </p>
      <EvidenceTable evidence={evidenceData} />
    </div>
  );
}
