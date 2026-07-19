import { useState } from 'react';
import { ChevronDown, ChevronRight, GitBranch, Trophy, Rocket, FileText, DollarSign, Mic } from 'lucide-react';
import { getSignalsForFounder } from '../../../data/signals';

const iconMap = {
  github: GitBranch,
  hackathon: Trophy,
  product: Rocket,
  paper: FileText,
  funding: DollarSign,
  appearance: Mic,
};

const strengthColors = {
  strong: 'var(--color-success)',
  medium: 'var(--color-warning)',
  weak: 'var(--color-text-tertiary)',
};

export default function SignalsTab({ founder }) {
  const signals = getSignalsForFounder(founder.id);
  const [expandedSignals, setExpandedSignals] = useState(new Set());

  function toggleSignal(id) {
    setExpandedSignals(prev => {
      const next = new Set(prev);
      next.has(id) ? next.delete(id) : next.add(id);
      return next;
    });
  }

  if (signals.length === 0) {
    return <p style={{ color: 'var(--color-text-tertiary)', fontSize: '0.8125rem' }}>No signals detected yet.</p>;
  }

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '0' }}>
      {signals.map(signal => {
        const Icon = iconMap[signal.type] || FileText;
        const isExpanded = expandedSignals.has(signal.id);
        return (
          <div key={signal.id} style={{
            borderBottom: '1px solid var(--color-border)',
            padding: 'var(--space-3) 0',
          }}>
            <div
              onClick={() => toggleSignal(signal.id)}
              style={{
                display: 'flex',
                alignItems: 'flex-start',
                gap: 'var(--space-3)',
                cursor: 'pointer',
              }}
            >
              <div style={{
                width: 28, height: 28,
                borderRadius: 'var(--radius-md)',
                background: 'var(--color-surface)',
                display: 'flex', alignItems: 'center', justifyContent: 'center',
                flexShrink: 0,
                marginTop: 2,
              }}>
                <Icon size={14} style={{ color: 'var(--color-text-secondary)' }} />
              </div>
              <div style={{ flex: 1 }}>
                <div style={{ fontSize: '0.8125rem', fontWeight: 500 }}>{signal.title}</div>
                <div style={{ fontSize: '0.75rem', color: 'var(--color-text-secondary)', marginTop: 2 }}>
                  {signal.source} · {signal.date}
                  <span style={{
                    marginLeft: 8,
                    display: 'inline-block',
                    width: 6, height: 6,
                    borderRadius: '50%',
                    background: strengthColors[signal.strength],
                    verticalAlign: 'middle',
                  }} />
                </div>
              </div>
              <span style={{ color: 'var(--color-text-tertiary)', marginTop: 4, transition: 'transform 0.15s' }}>
                {isExpanded ? <ChevronDown size={14} /> : <ChevronRight size={14} />}
              </span>
            </div>
            {isExpanded && (
              <div style={{
                marginTop: 'var(--space-2)',
                marginLeft: 40,
                padding: 'var(--space-3)',
                background: 'var(--color-surface)',
                borderRadius: 'var(--radius-md)',
                fontSize: '0.8125rem',
                color: 'var(--color-text-secondary)',
                lineHeight: 1.6,
              }}>
                {signal.description}
                <div style={{ marginTop: 'var(--space-2)', display: 'flex', gap: 'var(--space-3)' }}>
                  <span style={{
                    fontSize: '0.6875rem',
                    padding: '1px 6px',
                    border: '1px solid var(--color-border)',
                    borderRadius: 'var(--radius-sm)',
                    color: 'var(--color-text-tertiary)',
                  }}>
                    {signal.category}
                  </span>
                  <span style={{
                    fontSize: '0.6875rem',
                    padding: '1px 6px',
                    border: '1px solid var(--color-border)',
                    borderRadius: 'var(--radius-sm)',
                    color: strengthColors[signal.strength],
                  }}>
                    {signal.strength}
                  </span>
                </div>
              </div>
            )}
          </div>
        );
      })}
    </div>
  );
}
