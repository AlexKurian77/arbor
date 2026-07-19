import { Inbox } from 'lucide-react';
import styles from './EmptyState.module.css';

export default function EmptyState({ icon: Icon = Inbox, title = 'No data', description = '' }) {
  return (
    <div className={styles.empty}>
      <Icon size={40} className={styles.icon} />
      <div className={styles.title}>{title}</div>
      {description && <div className={styles.description}>{description}</div>}
    </div>
  );
}
