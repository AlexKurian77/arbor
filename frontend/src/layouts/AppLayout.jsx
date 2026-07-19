import { useState, useEffect } from 'react';
import { Outlet, useLocation } from 'react-router-dom';
import { Sun, Moon } from 'lucide-react';
import Sidebar from '../components/Sidebar/Sidebar';
import NotificationCenter from '../components/NotificationCenter/NotificationCenter';
import styles from './AppLayout.module.css';

const routeNames = {
  '/': 'Dashboard',
  '/founders': 'Founders',
  '/companies': 'Companies',
  '/compare': 'Compare',
  '/portfolio': 'Portfolio',
  '/intelligence': 'Intelligence',
  '/search': 'Search',
  '/memos': 'Investment Memos',
  '/thesis': 'Thesis Engine',
  '/analyst': 'VC Analyst',
  '/traceability': 'System Traceability',
  '/settings': 'Settings',
};

export default function AppLayout() {
  const location = useLocation();
  const path = location.pathname;

  const [theme, setTheme] = useState(() => {
    return localStorage.getItem('theme') || 'light';
  });

  useEffect(() => {
    document.documentElement.setAttribute('data-theme', theme);
    localStorage.setItem('theme', theme);
  }, [theme]);

  const toggleTheme = () => {
    setTheme(prev => (prev === 'light' ? 'dark' : 'light'));
  };

  // Handle dynamic routes like /founders/:id
  let pageName = routeNames[path] || '';
  if (path.startsWith('/founders/') && path !== '/founders') {
    pageName = 'Founder Workspace';
  }

  return (
    <div className={styles.layout}>
      <Sidebar />
      <div className={styles.main}>
        <header className={styles.header}>
          <div className={styles.breadcrumb}>
            {path !== '/' && (
              <>
                <span>The VC Brain</span>
                <span>/</span>
              </>
            )}
            <span className={styles.breadcrumbCurrent}>{pageName || 'The VC Brain'}</span>
          </div>
          <div className={styles.headerRight}>
            <button className={styles.themeToggle} onClick={toggleTheme} title="Toggle Theme">
              {theme === 'light' ? <Moon size={18} /> : <Sun size={18} />}
            </button>
            <NotificationCenter />
          </div>
        </header>
        <main className={styles.content}>
          <Outlet />
        </main>
      </div>
    </div>
  );
}
