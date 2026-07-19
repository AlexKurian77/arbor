import { daemonStatus } from '../../data/intelligence';
import styles from './DaemonStatus.module.css';

export default function DaemonStatus() {
  const daemons = [
    daemonStatus.github,
    daemonStatus.hackathons,
    daemonStatus.papers,
    daemonStatus.crunchbase,
    daemonStatus.productHunt,
  ];

  return (
    <div className={styles.strip}>
      <div className={styles.daemonGroup}>
        {daemons.map(d => (
          <div key={d.name} className={styles.daemon}>
            <span className={`${styles.dot} ${d.status === 'active' ? styles.dotActive : styles.dotIdle}`} />
            {d.name}
          </div>
        ))}
      </div>
      <div className={styles.divider} />
      <div className={styles.stat}>
        <span className={styles.statLabel}>Signals Today</span>
        <span className={styles.statValue}>{daemonStatus.signalsToday}</span>
      </div>
      <div className={styles.stat}>
        <span className={styles.statLabel}>Evaluations</span>
        <span className={styles.statValue}>{daemonStatus.evaluationsRunning}</span>
      </div>
      <div className={styles.stat}>
        <span className={styles.statLabel}>Queued</span>
        <span className={styles.statValue}>{daemonStatus.queued}</span>
      </div>
    </div>
  );
}
