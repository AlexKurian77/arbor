import { useState } from 'react';
import Card from '../../components/Card/Card';
import CompareGrid from '../../components/CompareGrid/CompareGrid';
import { founders } from '../../data/founders';
import { getSignalsForFounder } from '../../data/signals';

export default function Compare() {
  const [founderAId, setFounderAId] = useState(founders[0]?.id || '');
  const [founderBId, setFounderBId] = useState(founders[1]?.id || '');

  const founderA = founders.find(f => f.id === founderAId);
  const founderB = founders.find(f => f.id === founderBId);
  const signalsA = getSignalsForFounder(founderAId);
  const signalsB = getSignalsForFounder(founderBId);

  return (
    <div style={{ maxWidth: 1200 }}>
      <h1 style={{ fontSize: '1.25rem', fontWeight: 600, letterSpacing: '-0.02em', marginBottom: 'var(--space-5)' }}>
        Compare Founders
      </h1>

      {/* Selectors */}
      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 'var(--space-6)', marginBottom: 'var(--space-5)' }}>
        <div>
          <label style={{
            display: 'block',
            fontSize: '0.75rem',
            fontWeight: 500,
            color: 'var(--color-text-tertiary)',
            textTransform: 'uppercase',
            letterSpacing: '0.04em',
            marginBottom: 'var(--space-2)',
          }}>
            Founder A
          </label>
          <select
            value={founderAId}
            onChange={e => setFounderAId(e.target.value)}
            style={{
              width: '100%',
              padding: 'var(--space-3) var(--space-4)',
              border: '1px solid var(--color-border)',
              borderRadius: 'var(--radius-md)',
              fontSize: '0.875rem',
              background: 'var(--color-bg)',
              cursor: 'pointer',
            }}
          >
            {founders.map(f => (
              <option key={f.id} value={f.id}>{f.name} — {f.company}</option>
            ))}
          </select>
        </div>
        <div>
          <label style={{
            display: 'block',
            fontSize: '0.75rem',
            fontWeight: 500,
            color: 'var(--color-text-tertiary)',
            textTransform: 'uppercase',
            letterSpacing: '0.04em',
            marginBottom: 'var(--space-2)',
          }}>
            Founder B
          </label>
          <select
            value={founderBId}
            onChange={e => setFounderBId(e.target.value)}
            style={{
              width: '100%',
              padding: 'var(--space-3) var(--space-4)',
              border: '1px solid var(--color-border)',
              borderRadius: 'var(--radius-md)',
              fontSize: '0.875rem',
              background: 'var(--color-bg)',
              cursor: 'pointer',
            }}
          >
            {founders.map(f => (
              <option key={f.id} value={f.id}>{f.name} — {f.company}</option>
            ))}
          </select>
        </div>
      </div>

      {/* Founder names header */}
      <Card>
        <div style={{
          display: 'grid',
          gridTemplateColumns: '1fr 1fr',
          gap: 'var(--space-6)',
          marginBottom: 'var(--space-4)',
          paddingBottom: 'var(--space-4)',
          borderBottom: '1px solid var(--color-border)',
        }}>
          <div>
            <div style={{ fontSize: '1.125rem', fontWeight: 600 }}>{founderA?.name}</div>
            <div style={{ fontSize: '0.8125rem', color: 'var(--color-text-secondary)' }}>{founderA?.company} · {founderA?.sector}</div>
          </div>
          <div>
            <div style={{ fontSize: '1.125rem', fontWeight: 600 }}>{founderB?.name}</div>
            <div style={{ fontSize: '0.8125rem', color: 'var(--color-text-secondary)' }}>{founderB?.company} · {founderB?.sector}</div>
          </div>
        </div>

        <CompareGrid
          founderA={founderA}
          founderB={founderB}
          signalsA={signalsA}
          signalsB={signalsB}
        />
      </Card>
    </div>
  );
}
