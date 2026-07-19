import { useState } from 'react';
import { ChevronRight, ChevronDown } from 'lucide-react';
import { getEvidenceForFounder } from '../../../data/evidence';

export default function TraceabilityTab({ founder }) {
  const evidence = getEvidenceForFounder(founder.id);
  const [expandedClaims, setExpandedClaims] = useState(new Set());

  function toggleClaim(id) {
    setExpandedClaims(prev => {
      const next = new Set(prev);
      next.has(id) ? next.delete(id) : next.add(id);
      return next;
    });
  }

  if (evidence.length === 0) {
    return <p style={{ color: 'var(--color-text-tertiary)', fontSize: '0.8125rem' }}>No traceability data available.</p>;
  }

  return (
    <div>
      <p style={{ fontSize: '0.8125rem', color: 'var(--color-text-secondary)', marginBottom: 'var(--space-5)' }}>
        Every conclusion traces back to evidence. Click to expand the full chain.
      </p>

      <div style={{ display: 'flex', flexDirection: 'column', gap: 'var(--space-3)' }}>
        {evidence.map(item => {
          const isExpanded = expandedClaims.has(item.id);
          return (
            <div key={item.id} style={{
              border: '1px solid var(--color-border)',
              borderRadius: 'var(--radius-lg)',
              overflow: 'hidden',
            }}>
              {/* Claim header */}
              <div
                onClick={() => toggleClaim(item.id)}
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  gap: 'var(--space-3)',
                  padding: 'var(--space-4)',
                  cursor: 'pointer',
                  transition: 'background-color 0.1s',
                  background: isExpanded ? 'var(--color-surface)' : 'var(--color-bg)',
                }}
              >
                <span style={{ color: 'var(--color-text-tertiary)', transition: 'transform 0.15s' }}>
                  {isExpanded ? <ChevronDown size={16} /> : <ChevronRight size={16} />}
                </span>
                <div style={{ flex: 1 }}>
                  <div style={{ fontSize: '0.875rem', fontWeight: 500 }}>{item.claim}</div>
                  <div style={{ fontSize: '0.75rem', color: 'var(--color-text-secondary)', marginTop: 2 }}>
                    Confidence: {item.confidence}% · {item.status} · {item.sources.length} sources
                  </div>
                </div>
              </div>

              {/* Expanded chain */}
              {isExpanded && (
                <div style={{ padding: '0 var(--space-4) var(--space-4)', paddingLeft: 'var(--space-8)' }}>
                  {/* Chain visualization */}
                  <div style={{ position: 'relative', paddingLeft: 'var(--space-6)' }}>
                    {/* Vertical line */}
                    <div style={{
                      position: 'absolute',
                      left: 7,
                      top: 0,
                      bottom: 0,
                      width: 2,
                      background: 'var(--color-border)',
                    }} />

                    {item.sources.map((source, j) => (
                      <div key={j} style={{ position: 'relative', paddingBottom: 'var(--space-4)' }}>
                        {/* Dot */}
                        <div style={{
                          position: 'absolute',
                          left: -20,
                          top: 4,
                          width: 12,
                          height: 12,
                          borderRadius: '50%',
                          background: 'var(--color-bg)',
                          border: '2px solid var(--color-primary)',
                          zIndex: 1,
                        }} />

                        <div style={{
                          padding: 'var(--space-3)',
                          background: 'var(--color-bg)',
                          border: '1px solid var(--color-border)',
                          borderRadius: 'var(--radius-md)',
                        }}>
                          {/* Evidence */}
                          <div style={{
                            fontSize: '0.6875rem',
                            fontWeight: 500,
                            textTransform: 'uppercase',
                            letterSpacing: '0.04em',
                            color: 'var(--color-text-tertiary)',
                            marginBottom: 'var(--space-1)',
                          }}>
                            Evidence · {source.type}
                          </div>
                          <div style={{ fontSize: '0.8125rem', marginBottom: 'var(--space-2)' }}>
                            {source.detail}
                          </div>

                          {/* Source & Validator */}
                          <div style={{ display: 'flex', gap: 'var(--space-4)', fontSize: '0.75rem', color: 'var(--color-text-secondary)' }}>
                            <span>Validator: {source.validator}</span>
                            <span>Confidence: {source.confidence}%</span>
                          </div>
                        </div>
                      </div>
                    ))}

                    {/* Impact node */}
                    <div style={{ position: 'relative' }}>
                      <div style={{
                        position: 'absolute',
                        left: -20,
                        top: 4,
                        width: 12,
                        height: 12,
                        borderRadius: '50%',
                        background: item.confidence >= 80 ? 'var(--color-success)' : 'var(--color-warning)',
                        zIndex: 1,
                      }} />
                      <div style={{
                        padding: 'var(--space-3)',
                        background: item.confidence >= 80 ? 'var(--color-success-light)' : 'var(--color-warning-light)',
                        border: `1px solid ${item.confidence >= 80 ? '#BBF7D0' : '#FDE68A'}`,
                        borderRadius: 'var(--radius-md)',
                      }}>
                        <div style={{
                          fontSize: '0.6875rem',
                          fontWeight: 500,
                          textTransform: 'uppercase',
                          letterSpacing: '0.04em',
                          color: 'var(--color-text-tertiary)',
                          marginBottom: 'var(--space-1)',
                        }}>
                          Impact
                        </div>
                        <div style={{ fontSize: '0.8125rem', fontWeight: 500 }}>
                          {item.claim} — {item.confidence}% confidence — {item.status}
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              )}
            </div>
          );
        })}
      </div>
    </div>
  );
}
