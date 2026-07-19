import { NavLink, useNavigate } from 'react-router-dom';
import {
  LayoutDashboard,
  Users,
  Building2,
  GitCompareArrows,
  Briefcase,
  Activity,
  Search,
  FileText,
  Target,
  MessageSquare,
  Settings,
  Terminal,
} from 'lucide-react';
import ThesisBar from '../ThesisBar/ThesisBar';
import foundryLogo from '../../assets/foundry.png';
import styles from './Sidebar.module.css';

const navGroups = [
  {
    label: 'Main',
    items: [
      { to: '/', icon: LayoutDashboard, label: 'Dashboard' },
      { to: '/founders', icon: Users, label: 'Founders' },
      { to: '/companies', icon: Building2, label: 'Companies' },
      { to: '/compare', icon: GitCompareArrows, label: 'Compare' },
      { to: '/portfolio', icon: Briefcase, label: 'Portfolio' },
    ],
  },
  {
    label: 'Intelligence',
    items: [
      { to: '/intelligence', icon: Activity, label: 'Intelligence' },
      { to: '/search', icon: Search, label: 'Search' },
    ],
  },
  {
    label: 'Strategy',
    items: [
      { to: '/memos', icon: FileText, label: 'Investment Memos' },
      { to: '/thesis', icon: Target, label: 'Thesis Engine' },
      { to: '/analyst', icon: MessageSquare, label: 'Arbor Analyst' },
      { to: '/traceability', icon: Terminal, label: 'Agent Logs' },
    ],
  },
];

export default function Sidebar() {
  const navigate = useNavigate();

  return (
    <aside className={styles.sidebar}>
      <button className={styles.logo} onClick={() => navigate('/')}>
        <img src={foundryLogo} className={styles.logoImg} alt="Arbor Logo" />
        <span className={styles.logoText}>Arbor</span>
      </button>

      <ThesisBar />

      {navGroups.map((group) => (
        <div key={group.label} className={styles.navGroup}>
          <div className={styles.navGroupLabel}>{group.label}</div>
          {group.items.map((item) => (
            <NavLink
              key={item.to}
              to={item.to}
              end={item.to === '/'}
              className={({ isActive }) =>
                `${styles.navItem} ${isActive ? styles.active : ''}`
              }
            >
              <item.icon className={styles.navIcon} />
              {item.label}
            </NavLink>
          ))}
        </div>
      ))}

      <div className={styles.spacer} />

      <div className={styles.navGroup}>
        <NavLink
          to="/settings"
          className={({ isActive }) =>
            `${styles.navItem} ${isActive ? styles.active : ' '}`
          }
        >
          <Settings className={styles.navIcon} />
          Settings
        </NavLink>
      </div>
    </aside>
  );
}
