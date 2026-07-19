import { useState } from 'react';
import { ChevronRight } from 'lucide-react';
import StatusBadge from '../StatusBadge/StatusBadge';
import styles from './EvidenceTable.module.css';

export default function EvidenceTable({ evidence }) {
  const [expandedRows, setExpandedRows] = useState(new Set());

  function toggleRow(id) {
    setExpandedRows(prev => {
      const next = new Set(prev);
      if (next.has(id)) {
        next.delete(id);
      } else {
        next.add(id);
      }
      return next;
    });
  }

  function getConfidenceLevel(conf) {
    if (conf >= 80) return '';
    if (conf >= 60) return styles.medium;
    return styles.low;
  }

  return (
    <table className={styles.table}>
      <thead>
        <tr>
          <th style={{ width: '40%' }}>Claim</th>
          <th style={{ width: '20%' }}>Confidence</th>
          <th style={{ width: '25%' }}>Status</th>
          <th style={{ width: '15%' }}>Sources</th>
        </tr>
      </thead>
      <tbody>
        {evidence.map((item) => {
          const isExpanded = expandedRows.has(item.id);
          return (
            <>
              <tr
                key={item.id}
                className={`${styles.row} ${isExpanded ? styles.expanded : ''}`}
                onClick={() => toggleRow(item.id)}
              >
                <td>
                  <span className={styles.expandIcon}>
                    <ChevronRight size={14} />
                  </span>
                  {item.claim}
                </td>
                <td>
                  <span>{item.confidence}%</span>
                  <div className={`${styles.confidenceBar} ${getConfidenceLevel(item.confidence)}`}>
                    <div
                      className={styles.confidenceFill}
                      style={{ width: `${item.confidence}%` }}
                    />
                  </div>
                </td>
                <td><StatusBadge status={item.status} /></td>
                <td>{item.sources?.length || 0} sources</td>
              </tr>
              {isExpanded && (
                <tr key={`${item.id}-expanded`}>
                  <td colSpan={4} style={{ padding: 0 }}>
                    <div className={styles.expandedContent}>
                      <div className={styles.sourceList}>
                        {item.sources?.map((src, j) => (
                          <div key={j} className={styles.sourceItem}>
                            <div className={styles.sourceType}>{src.type}</div>
                            <div className={styles.sourceDetail}>{src.detail}</div>
                            <div className={styles.sourceValidator}>Validator: {src.validator}</div>
                            <div className={styles.sourceConfidence}>Confidence: {src.confidence}%</div>
                          </div>
                        ))}
                      </div>
                      {item.contradictions?.length > 0 && (
                        <div className={styles.contradictions}>
                          <div className={styles.contradictionTitle}>Contradictions</div>
                          {item.contradictions.map((c, j) => (
                            <div key={j} className={styles.contradictionItem}>
                              {c.detail}
                              <span className={styles.severity} style={{
                                color: c.severity === 'high' ? 'var(--color-danger)' : 'var(--color-warning)'
                              }}>
                                {c.severity}
                              </span>
                            </div>
                          ))}
                        </div>
                      )}
                    </div>
                  </td>
                </tr>
              )}
            </>
          );
        })}
      </tbody>
    </table>
  );
}
