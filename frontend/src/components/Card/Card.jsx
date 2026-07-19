import styles from './Card.module.css';

export default function Card({ title, action, onAction, noPadding, children, className = '' }) {
  return (
    <div className={`${styles.card} ${noPadding ? styles.noPadding : ''} ${className}`}>
      {title && (
        <div className={styles.cardHeader}>
          <h3 className={styles.cardTitle}>{title}</h3>
          {action && (
            <button className={styles.cardAction} onClick={onAction}>
              {action}
            </button>
          )}
        </div>
      )}
      <div className={styles.cardBody}>{children}</div>
    </div>
  );
}
