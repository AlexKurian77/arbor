import { thesisConfig } from '../../data/thesis';
import styles from './ThesisBar.module.css';

export default function ThesisBar() {
  return (
    <div className={styles.thesisBar}>
      <div className={styles.thesisLabel}>Current Thesis</div>
      <div className={styles.thesisItems}>
        <span className={styles.thesisTag}>{thesisConfig.focus}</span>
        <span className={styles.thesisTag}>{thesisConfig.stage}</span>
        <span className={styles.thesisTag}>{thesisConfig.geography[0]}</span>
        <span className={styles.thesisTag}>{thesisConfig.checkSize}</span>
        <span className={styles.thesisTag}>{thesisConfig.riskAppetite} Risk</span>
      </div>
    </div>
  );
}
