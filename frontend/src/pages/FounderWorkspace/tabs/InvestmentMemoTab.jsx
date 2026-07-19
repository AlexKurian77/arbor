import { AlertTriangle } from 'lucide-react';
import { getMemoForFounder } from '../../../data/memos';

const sectionLabels = {
  executiveSummary: 'Executive Summary',
  investmentThesis: 'Investment Thesis',
  founderAnalysis: 'Founder Analysis',
  marketAnalysis: 'Market Analysis',
  productAnalysis: 'Product Analysis',
  risks: 'Risks',
  opportunities: 'Opportunities',
  recommendation: 'Recommendation',
};

export default function InvestmentMemoTab({ founder }) {
  const memo = getMemoForFounder(founder.id);

  if (!memo) {
    return (
      <div style={{ padding: 'var(--space-8) 0', textAlign: 'center' }}>
        <p style={{ fontSize: '0.9375rem', fontWeight: 500, color: 'var(--color-text-secondary)', marginBottom: 'var(--space-2)' }}>
          No investment memo generated yet
        </p>
        <p style={{ fontSize: '0.8125rem', color: 'var(--color-text-tertiary)' }}>
          A memo will be generated once sufficient evidence has been collected.
        </p>
      </div>
    );
  }

  return (
    <div>
      <div style={{
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'space-between',
        marginBottom: 'var(--space-5)',
        paddingBottom: 'var(--space-3)',
        borderBottom: '1px solid var(--color-border)',
      }}>
        <div>
          <span style={{ fontSize: '0.75rem', color: 'var(--color-text-tertiary)' }}>
            {memo.date} · Status: {memo.status}
          </span>
        </div>
      </div>

      {Object.entries(memo.sections).map(([key, content]) => (
        <div key={key} style={{ marginBottom: 'var(--space-6)' }}>
          <h3 style={{
            fontSize: '0.9375rem',
            fontWeight: 600,
            marginBottom: 'var(--space-3)',
            paddingBottom: 'var(--space-2)',
            borderBottom: '1px solid var(--color-border)',
          }}>
            {sectionLabels[key] || key}
          </h3>
          {Array.isArray(content) ? (
            <ul style={{ paddingLeft: 'var(--space-5)', display: 'flex', flexDirection: 'column', gap: 'var(--space-2)' }}>
              {content.map((item, i) => (
                <li key={i} style={{ fontSize: '0.8125rem', color: 'var(--color-text-secondary)', lineHeight: 1.6, listStyle: 'disc' }}>
                  {item}
                </li>
              ))}
            </ul>
          ) : (
            <p style={{ fontSize: '0.8125rem', color: 'var(--color-text-secondary)', lineHeight: 1.7 }}>
              {content}
            </p>
          )}
        </div>
      ))}

      {/* Diligence Gaps & unverified data (Arbor.md Honesty over Polish highlight) */}
      <div style={{
        marginTop: 'var(--space-8)',
        padding: 'var(--space-4) var(--space-5)',
        background: 'var(--color-warning-light)',
        border: '1px solid #FDE68A',
        borderRadius: 'var(--radius-lg)',
      }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: 'var(--space-2)', color: 'var(--color-warning)', fontWeight: 600, fontSize: '0.75rem', textTransform: 'uppercase', letterSpacing: '0.04em', marginBottom: 'var(--space-2)' }}>
          <AlertTriangle size={14} />
          <span>Diligence Gaps & Unverified Data</span>
        </div>
        <p style={{ fontSize: '0.8125rem', color: 'var(--color-text-secondary)', lineHeight: 1.5, marginBottom: 'var(--space-3)' }}>
          The Arbor Intelligence validator flagged the following unverified parameters in this application:
        </p>
        <div style={{ display: 'flex', flexDirection: 'column', gap: 'var(--space-2)' }}>
          <div style={{ fontSize: '0.8125rem', display: 'flex', justifyContent: 'space-between', borderBottom: '1px solid rgba(217, 119, 6, 0.15)', paddingBottom: '4px' }}>
            <span style={{ fontWeight: 500 }}>Cap Table:</span>
            <span style={{ color: 'var(--color-warning)', fontFamily: 'var(--font-mono)' }}>Not Disclosed</span>
          </div>
          <div style={{ fontSize: '0.8125rem', display: 'flex', justifyContent: 'space-between', borderBottom: '1px solid rgba(217, 119, 6, 0.15)', paddingBottom: '4px' }}>
            <span style={{ fontWeight: 500 }}>Customer References:</span>
            <span style={{ color: 'var(--color-warning)', fontFamily: 'var(--font-mono)' }}>Unavailable at this stage</span>
          </div>
          <div style={{ fontSize: '0.8125rem', display: 'flex', justifyContent: 'space-between' }}>
            <span style={{ fontWeight: 500 }}>Revenue Validation:</span>
            <span style={{ color: 'var(--color-warning)', fontFamily: 'var(--font-mono)' }}>Pre-revenue (free tier beta usage only)</span>
          </div>
        </div>
      </div>
    </div>
  );
}
