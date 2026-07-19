import { Search } from 'lucide-react';
import styles from './SearchBar.module.css';

export default function SearchBar({ value, onChange, onKeyDown, placeholder = 'Search...', large = false, autoFocus = false }) {
  return (
    <div className={`${styles.searchBar} ${large ? styles.large : ''}`}>
      <Search size={large ? 20 : 16} className={styles.icon} />
      <input
        type="text"
        className={styles.input}
        placeholder={placeholder}
        value={value}
        onChange={(e) => onChange(e.target.value)}
        onKeyDown={onKeyDown}
        autoFocus={autoFocus}
      />
    </div>
  );
}
