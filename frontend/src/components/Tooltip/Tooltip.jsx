import styles from './Tooltip.module.css';

export default function Tooltip({ content, children }) {
  return (
    <div className={styles.wrapper}>
      {children}
      <div className={styles.tooltip}>{content}</div>
    </div>
  );
}
