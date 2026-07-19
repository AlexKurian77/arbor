import { AlertTriangle, ShieldAlert, Scale } from 'lucide-react';
import { getMemoForFounder } from '../../../data/memos';
import { getEvidenceForFounder } from '../../../data/evidence';

export default function AdversarialTab({ founder }) {
  const memo = getMemoForFounder(founder.id);
  const evidence = getEvidenceForFounder(founder.id);

  const risks = memo?.sections?.risks || [];
  const contradictions = evidence.flatMap(e =>
    (e.contradictions || []).map(c => ({ ...c, claim: e.claim }))
  );

  const counterArguments = [
    {
      thesis: `${founder.name} is a strong investment opportunity`,
      counterArguments: [
        founder.founderScore > 80 ? 'High score may reflect recency bias from recent achievements' : 'Score indicates significant gaps in founder evaluation',
        'Market conditions could shift before product reaches maturity',
        'Competition from well-funded incumbents may limit market entry',
      ],
    },
  ];

  return (
    <div>
      <p style={{ fontSize: '0.8125rem', color: 'var(--color-text-secondary)', marginBottom: 'var(--space-5)' }}>
        This analysis intentionally challenges the investment thesis. Every conclusion should be stress-tested.
      </p>

      {/* Risks */}
      <div style={{ marginBottom: 'var(--space-6)' }}>
        <div style={{
          display: 'flex', alignItems: 'center', gap: 'var(--space-2)',
          marginBottom: 'var(--space-3)',
          paddingBottom: 'var(--space-2)',
          borderBottom: '1px solid var(--color-border)',
        }}>
          <AlertTriangle size={16} style={{ color: 'var(--color-warning)' }} />
          <h3 style={{ fontSize: '0.9375rem', fontWeight: 600 }}>Risks</h3>
        </div>
        {risks.length > 0 ? (
          <div style={{ display: 'flex', flexDirection: 'column', gap: 'var(--space-3)' }}>
            {risks.map((risk, i) => (
              <div key={i} style={{
                padding: 'var(--space-3) var(--space-4)',
                background: 'var(--color-warning-light)',
                border: '1px solid #FDE68A',
                borderRadius: 'var(--radius-md)',
                fontSize: '0.8125rem',
                lineHeight: 1.6,
              }}>
                {risk}
              </div>
            ))}
          </div>
        ) : (
          <p style={{ fontSize: '0.8125rem', color: 'var(--color-text-tertiary)' }}>No risks identified yet.</p>
        )}
      </div>

      {/* Contradictions */}
      <div style={{ marginBottom: 'var(--space-6)' }}>
        <div style={{
          display: 'flex', alignItems: 'center', gap: 'var(--space-2)',
          marginBottom: 'var(--space-3)',
          paddingBottom: 'var(--space-2)',
          borderBottom: '1px solid var(--color-border)',
        }}>
          <ShieldAlert size={16} style={{ color: 'var(--color-danger)' }} />
          <h3 style={{ fontSize: '0.9375rem', fontWeight: 600 }}>Contradictions</h3>
        </div>
        {contradictions.length > 0 ? (
          <div style={{ display: 'flex', flexDirection: 'column', gap: 'var(--space-3)' }}>
            {contradictions.map((c, i) => (
              <div key={i} style={{
                padding: 'var(--space-3) var(--space-4)',
                background: 'var(--color-danger-light)',
                border: '1px solid #FECACA',
                borderRadius: 'var(--radius-md)',
                fontSize: '0.8125rem',
                lineHeight: 1.6,
              }}>
                <div style={{ fontWeight: 500, marginBottom: 'var(--space-1)' }}>
                  Re: {c.claim}
                </div>
                <div style={{ color: 'var(--color-text-secondary)' }}>{c.detail}</div>
                <span style={{
                  display: 'inline-block',
                  marginTop: 'var(--space-1)',
                  fontSize: '0.6875rem',
                  fontWeight: 500,
                  textTransform: 'uppercase',
                  color: c.severity === 'high' ? 'var(--color-danger)' : 'var(--color-warning)',
                }}>
                  {c.severity} severity
                </span>
              </div>
            ))}
          </div>
        ) : (
          <p style={{ fontSize: '0.8125rem', color: 'var(--color-text-tertiary)' }}>No contradictions found.</p>
        )}
      </div>

      {/* Counter Arguments */}
      <div>
        <div style={{
          display: 'flex', alignItems: 'center', gap: 'var(--space-2)',
          marginBottom: 'var(--space-3)',
          paddingBottom: 'var(--space-2)',
          borderBottom: '1px solid var(--color-border)',
        }}>
          <Scale size={16} style={{ color: 'var(--color-text-secondary)' }} />
          <h3 style={{ fontSize: '0.9375rem', fontWeight: 600 }}>Counter Arguments</h3>
        </div>
        {counterArguments.map((group, i) => (
          <div key={i}>
            <p style={{
              fontSize: '0.8125rem',
              fontWeight: 500,
              marginBottom: 'var(--space-3)',
              fontStyle: 'italic',
              color: 'var(--color-text-secondary)',
            }}>
              Thesis: "{group.thesis}"
            </p>
            <div style={{ display: 'flex', flexDirection: 'column', gap: 'var(--space-2)' }}>
              {group.counterArguments.map((arg, j) => (
                <div key={j} style={{
                  padding: 'var(--space-3) var(--space-4)',
                  background: 'var(--color-surface)',
                  border: '1px solid var(--color-border)',
                  borderRadius: 'var(--radius-md)',
                  fontSize: '0.8125rem',
                  color: 'var(--color-text-secondary)',
                  lineHeight: 1.6,
                }}>
                  {arg}
                </div>
              ))}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
