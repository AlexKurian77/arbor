import StatusBadge from '../StatusBadge/StatusBadge';
import styles from './CompareGrid.module.css';

const metrics = [
  { key: 'founderScore', label: 'Founder Score' },
  { key: 'marketScore', label: 'Market Score' },
  { key: 'ideaScore', label: 'Idea Score' },
  { key: 'trustScore', label: 'Trust Score', suffix: '%' },
  { key: 'momentum', label: 'Momentum', prefix: '+' },
];

export default function CompareGrid({ founderA, founderB, signalsA = [], signalsB = [] }) {
  if (!founderA || !founderB) return null;

  function getStrength(a, b) {
    if (a > b) return { aClass: styles.stronger, bClass: styles.weaker };
    if (b > a) return { aClass: styles.weaker, bClass: styles.stronger };
    return { aClass: styles.equal, bClass: styles.equal };
  }

  return (
    <div>
      {/* Scores comparison */}
      {metrics.map(m => {
        const aVal = founderA[m.key];
        const bVal = founderB[m.key];
        const { aClass, bClass } = getStrength(aVal, bVal);
        return (
          <div key={m.key} className={styles.metricRow}>
            <div className={styles.metricLabel}>{m.label}</div>
            <div className={`${styles.metricValue} ${aClass}`}>
              {m.prefix && aVal > 0 ? m.prefix : ''}{aVal}{m.suffix || ''}
            </div>
            <div className={`${styles.metricValue} ${bClass}`}>
              {m.prefix && bVal > 0 ? m.prefix : ''}{bVal}{m.suffix || ''}
            </div>
          </div>
        );
      })}

      {/* Recommendation */}
      <div className={styles.metricRow}>
        <div className={styles.metricLabel}>Recommendation</div>
        <div><StatusBadge status={founderA.recommendation} /></div>
        <div><StatusBadge status={founderB.recommendation} /></div>
      </div>

      {/* Status */}
      <div className={styles.metricRow}>
        <div className={styles.metricLabel}>Status</div>
        <div><StatusBadge status={founderA.status} /></div>
        <div><StatusBadge status={founderB.status} /></div>
      </div>

      {/* Key Signals */}
      <div className={styles.metricRow}>
        <div className={styles.sectionTitle}>Key Signals</div>
        <div className={styles.column}>
          {signalsA.slice(0, 4).map(s => (
            <div key={s.id} className={styles.columnItem}>{s.title}</div>
          ))}
          {signalsA.length === 0 && (
            <div className={styles.columnItem} style={{ color: 'var(--color-text-tertiary)' }}>No signals</div>
          )}
        </div>
        <div className={styles.column}>
          {signalsB.slice(0, 4).map(s => (
            <div key={s.id} className={styles.columnItem}>{s.title}</div>
          ))}
          {signalsB.length === 0 && (
            <div className={styles.columnItem} style={{ color: 'var(--color-text-tertiary)' }}>No signals</div>
          )}
        </div>
      </div>
    </div>
  );
}
