import { TrendingUp, TrendingDown, Minus } from 'lucide-react';
import styles from './ScoreCard.module.css';

export default function ScoreCard({ label, value, trend, trendValue, highlight, suffix = '' }) {
  const trendClass = trend === 'up' ? styles.up : trend === 'down' ? styles.down : styles.stable;
  const TrendIcon = trend === 'up' ? TrendingUp : trend === 'down' ? TrendingDown : Minus;

  return (
    <div className={`${styles.scoreCard} ${highlight ? styles.highlight : ''}`}>
      <div className={styles.label}>{label}</div>
      <div className={styles.value}>
        {value}{suffix}
      </div>
      {(trend || trendValue !== undefined) && (
        <span className={`${styles.trend} ${trendClass}`}>
          <TrendIcon size={12} />
          {trendValue !== undefined && (
            <span>{trend === 'up' ? '+' : ''}{trendValue}</span>
          )}
        </span>
      )}
    </div>
  );
}
