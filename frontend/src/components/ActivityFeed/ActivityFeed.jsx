import { Activity } from 'lucide-react';
import styles from './ActivityFeed.module.css';

export default function ActivityFeed({ items, renderIcon }) {
  return (
    <div className={styles.feed}>
      {items.map((item, i) => (
        <div key={item.id || i} className={styles.item}>
          <div className={styles.iconWrap}>
            {renderIcon ? renderIcon(item) : <Activity size={14} />}
          </div>
          <div className={styles.content}>
            <div className={styles.title}>{item.title}</div>
            {item.detail && <div className={styles.detail}>{item.detail}</div>}
          </div>
          {item.time && <span className={styles.time}>{item.time}</span>}
        </div>
      ))}
    </div>
  );
}
