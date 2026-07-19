import { useState, useRef, useEffect } from 'react';
import { Bell } from 'lucide-react';
import { notifications as initialNotifications } from '../../data/notifications';
import styles from './NotificationCenter.module.css';

export default function NotificationCenter() {
  const [open, setOpen] = useState(false);
  const [notifs, setNotifs] = useState(initialNotifications);
  const ref = useRef(null);

  const unreadCount = notifs.filter(n => !n.read).length;

  useEffect(() => {
    function handleClick(e) {
      if (ref.current && !ref.current.contains(e.target)) {
        setOpen(false);
      }
    }
    document.addEventListener('mousedown', handleClick);
    return () => document.removeEventListener('mousedown', handleClick);
  }, []);

  function markAllRead() {
    setNotifs(notifs.map(n => ({ ...n, read: true })));
  }

  return (
    <div className={styles.wrapper} ref={ref}>
      <button className={styles.bell} onClick={() => setOpen(!open)}>
        <Bell size={18} />
        {unreadCount > 0 && <span className={styles.badge} />}
      </button>

      {open && (
        <div className={styles.dropdown}>
          <div className={styles.dropdownHeader}>
            <span className={styles.dropdownTitle}>
              Notifications {unreadCount > 0 && `(${unreadCount})`}
            </span>
            {unreadCount > 0 && (
              <button className={styles.markRead} onClick={markAllRead}>
                Mark all read
              </button>
            )}
          </div>

          {notifs.length === 0 ? (
            <div className={styles.empty}>No notifications</div>
          ) : (
            notifs.map(n => (
              <div
                key={n.id}
                className={`${styles.notifItem} ${!n.read ? styles.unread : ''}`}
              >
                <div
                  className={`${styles.notifDot} ${n.read ? styles.notifDotRead : ''}`}
                />
                <div className={styles.notifContent}>
                  <div className={styles.notifTitle}>{n.title}</div>
                  <div className={styles.notifDetail}>{n.detail}</div>
                </div>
                <span className={styles.notifTime}>{n.time}</span>
              </div>
            ))
          )}
        </div>
      )}
    </div>
  );
}
