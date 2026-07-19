import styles from './Timeline.module.css';

export default function Timeline({ events }) {
  return (
    <div className={styles.timeline}>
      <div className={styles.line} />
      {events.map((event, i) => (
        <div key={event.id || i} className={styles.item}>
          <div className={`${styles.dot} ${event.highlight ? styles.dotHighlight : ''}`} />
          <div className={styles.date}>{event.date}</div>
          <div className={styles.title}>{event.title}</div>
          {event.description && (
            <div className={styles.description}>{event.description}</div>
          )}
          {event.tag && (
            <span className={styles.tag}>{event.tag}</span>
          )}
        </div>
      ))}
    </div>
  );
}
