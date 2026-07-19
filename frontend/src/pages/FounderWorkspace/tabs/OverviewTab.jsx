import ScoreCard from '../../../components/ScoreCard/ScoreCard';

export default function OverviewTab({ founder }) {
  return (
    <div>
      <h3 style={{ marginBottom: 'var(--space-4)', fontSize: '0.9375rem' }}>Score Breakdown</h3>
      <div style={{ display: 'flex', gap: 'var(--space-4)', flexWrap: 'wrap', marginBottom: 'var(--space-6)' }}>
        <ScoreCard label="Founder Score" value={founder.founderScore} trend={founder.trend} trendValue={founder.momentum} highlight />
        <ScoreCard label="Market Score" value={founder.marketScore} />
        <ScoreCard label="Idea vs Market" value={founder.ideaScore} />
      </div>

      <div style={{ display: 'flex', gap: 'var(--space-4)', flexWrap: 'wrap', marginBottom: 'var(--space-6)' }}>
        <ScoreCard label="Trust Score" value={founder.trustScore} suffix="%" />
        <ScoreCard label="Momentum" value={founder.momentum > 0 ? `+${founder.momentum}` : founder.momentum} trend={founder.momentum > 0 ? 'up' : founder.momentum < 0 ? 'down' : 'stable'} />
        <ScoreCard label="Recommendation" value={founder.recommendation} />
      </div>

      <h3 style={{ marginBottom: 'var(--space-3)', fontSize: '0.9375rem' }}>Background</h3>
      <p style={{ fontSize: '0.8125rem', color: 'var(--color-text-secondary)', lineHeight: 1.6, marginBottom: 'var(--space-4)' }}>
        {founder.bio}
      </p>

      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 'var(--space-4)' }}>
        <div>
          <h4 style={{ fontSize: '0.75rem', fontWeight: 500, color: 'var(--color-text-tertiary)', textTransform: 'uppercase', letterSpacing: '0.04em', marginBottom: 'var(--space-2)' }}>Education</h4>
          <p style={{ fontSize: '0.8125rem' }}>{founder.education}</p>
        </div>
        <div>
          <h4 style={{ fontSize: '0.75rem', fontWeight: 500, color: 'var(--color-text-tertiary)', textTransform: 'uppercase', letterSpacing: '0.04em', marginBottom: 'var(--space-2)' }}>Previous Companies</h4>
          <p style={{ fontSize: '0.8125rem' }}>{founder.previousCompanies?.join(', ')}</p>
        </div>
      </div>
    </div>
  );
}
