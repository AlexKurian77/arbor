import styles from './LoadingState.module.css';

export default function LoadingState({ message = 'Loading workspace...' }) {
  return (
    <div className={styles.container}>
      <div className={styles.spinner} />
      <span className={styles.text}>{message}</span>
    </div>
  );
}
