import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import Card from '../../components/Card/Card';
import StatusBadge from '../../components/StatusBadge/StatusBadge';
import DaemonStatus from '../../components/DaemonStatus/DaemonStatus';
import { founders } from '../../data/founders';
import { memos } from '../../data/memos';
import styles from './Dashboard.module.css';

const highConviction = founders.filter(f => f.status === 'High Conviction');
const recentEvals = founders.slice(0, 4);
const momentumChanges = [...founders].sort((a, b) => Math.abs(b.momentum) - Math.abs(a.momentum)).slice(0, 4);
const newFounders = founders.filter(f => f.status === 'Tracking');

const jobs = [
  { id: 'j1', label: 'GitHub scan — 8 founders', status: 'Running', running: true },
  { id: 'j2', label: 'Hackathon results — TreeHacks', status: 'Running', running: true },
  { id: 'j3', label: 'Evidence validation — CodeWeave', status: 'Running', running: true },
  { id: 'j4', label: 'Paper scan — arXiv', status: 'Queued', running: false },
  { id: 'j5', label: 'Crunchbase funding updates', status: 'Queued', running: false },
];

export default function Dashboard() {
  const navigate = useNavigate();
  const [activeView, setActiveView] = useState('mission'); // 'mission' or 'analytics'

  return (
    <div className={styles.dashboard}>
      <DaemonStatus />

      {/* View Switcher Tabs */}
      <div className={styles.tabsContainer}>
        <button
          className={`${styles.tabBtn} ${activeView === 'mission' ? styles.tabBtnActive : ''}`}
          onClick={() => setActiveView('mission')}
        >
          Mission Control
        </button>
        <button
          className={`${styles.tabBtn} ${activeView === 'analytics' ? styles.tabBtnActive : ''}`}
          onClick={() => setActiveView('analytics')}
        >
          Fund Analytics
        </button>
      </div>

      {activeView === 'mission' ? (
        <div className={styles.grid}>
          {/* High Conviction Founders */}
          <Card title="High Conviction Founders" action="View all" onAction={() => navigate('/founders')}>
            {highConviction.map(f => (
              <div key={f.id} className={styles.listItem} onClick={() => navigate(`/founders/${f.id}`)}>
                <div className={styles.listLeft}>
                  <span className={styles.listName}>{f.name}</span>
                  <span className={styles.listDetail}>{f.company} · {f.sector}</span>
                </div>
                <div className={styles.listRight}>
                  <span className={styles.listScore}>{f.founderScore}</span>
                  <StatusBadge status={f.recommendation} />
                </div>
              </div>
            ))}
          </Card>

          {/* Recent Evaluations */}
          <Card title="Recent Evaluations" action="View all" onAction={() => navigate('/intelligence')}>
            {recentEvals.map(f => (
              <div key={f.id} className={styles.listItem} onClick={() => navigate(`/founders/${f.id}`)}>
                <div className={styles.listLeft}>
                  <span className={styles.listName}>{f.name}</span>
                  <span className={styles.listDetail}>{f.company}</span>
                </div>
                <div className={styles.listRight}>
                  <span className={styles.listScore}>{f.founderScore}</span>
                  <span className={styles.listTime}>{f.lastUpdated}</span>
                </div>
              </div>
            ))}
          </Card>

          {/* Biggest Momentum Changes */}
          <Card title="Biggest Momentum Changes">
            {momentumChanges.map(f => (
              <div key={f.id} className={styles.listItem} onClick={() => navigate(`/founders/${f.id}`)}>
                <div className={styles.listLeft}>
                  <span className={styles.listName}>{f.name}</span>
                  <span className={styles.listDetail}>{f.company}</span>
                </div>
                <div className={styles.listRight}>
                  <span className={`${styles.momentum} ${f.momentum > 0 ? styles.momentumUp : styles.momentumDown}`}>
                    {f.momentum > 0 ? '+' : ''}{f.momentum}
                  </span>
                </div>
              </div>
            ))}
          </Card>

          {/* Newly Discovered */}
          <Card title="Newly Discovered Founders">
            {newFounders.length > 0 ? newFounders.map(f => (
              <div key={f.id} className={styles.listItem} onClick={() => navigate(`/founders/${f.id}`)}>
                <div className={styles.listLeft}>
                  <span className={styles.listName}>{f.name}</span>
                  <span className={styles.listDetail}>{f.company} · {f.sector}</span>
                </div>
                <div className={styles.listRight}>
                  <span className={styles.listScore}>{f.founderScore}</span>
                  <StatusBadge status={f.status} />
                </div>
              </div>
            )) : (
              <div style={{ padding: 'var(--space-4) 0', color: 'var(--color-text-tertiary)', fontSize: '0.8125rem' }}>No new founders today</div>
            )}
          </Card>

          {/* Latest Memos */}
          <Card title="Latest Investment Memos" action="View all" onAction={() => navigate('/memos')}>
            {memos.slice(0, 4).map(m => (
              <div key={m.id} className={styles.listItem} onClick={() => navigate(`/founders/${m.founderId}`)}>
                <div className={styles.listLeft}>
                  <span className={styles.listName}>{m.founderName} — {m.company}</span>
                  <span className={styles.listDetail}>{m.date}</span>
                </div>
                <div className={styles.listRight}>
                  <StatusBadge status={m.status} />
                </div>
              </div>
            ))}
          </Card>

          {/* Active Background Jobs */}
          <Card title="Active Background Jobs">
            {jobs.map(j => (
              <div key={j.id} className={styles.jobItem}>
                <span className={`${styles.jobDot} ${j.running ? styles.jobRunning : styles.jobQueued}`} />
                <span className={styles.jobLabel}>{j.label}</span>
                <span className={styles.jobStatus}>{j.status}</span>
              </div>
            ))}
          </Card>
        </div>
      ) : (
        <div>
          {/* Key Metric Blocks */}
          <div className={styles.kpiGrid}>
            <div className={styles.kpiCard}>
              <span className={styles.kpiLabel}>Fund AUM Allocation</span>
              <span className={styles.kpiVal}>$12.5M</span>
            </div>
            <div className={styles.kpiCard}>
              <span className={styles.kpiLabel}>Applications Scanned</span>
              <span className={styles.kpiVal}>2,400</span>
            </div>
            <div className={styles.kpiCard}>
              <span className={styles.kpiLabel}>Evaluations Run</span>
              <span className={styles.kpiVal}>272</span>
            </div>
            <div className={styles.kpiCard}>
              <span className={styles.kpiLabel}>Thesis Yield Rate</span>
              <span className={styles.kpiVal}>4.2%</span>
            </div>
          </div>

          <div className={styles.chartGrid}>
            {/* Sourcing Funnel Yield */}
            <div className={styles.chartCard}>
              <span className={styles.chartTitle}>Sourcing Pipeline Yield (Funnel)</span>
              <div className={styles.funnelContainer}>
                <div className={styles.funnelStep}>
                  <span className={styles.funnelLabel}>Ingested/Scanned</span>
                  <div className={styles.funnelBarContainer}>
                    <div className={styles.funnelBar} style={{ width: '100%', background: 'var(--color-text-tertiary)' }}>2400</div>
                  </div>
                </div>
                <div className={styles.funnelStep}>
                  <span className={styles.funnelLabel}>Signals Triggered</span>
                  <div className={styles.funnelBarContainer}>
                    <div className={styles.funnelBar} style={{ width: '75%', background: 'var(--color-primary)' }}>520</div>
                  </div>
                </div>
                <div className={styles.funnelStep}>
                  <span className={styles.funnelLabel}>Evaluated</span>
                  <div className={styles.funnelBarContainer}>
                    <div className={styles.funnelBar} style={{ width: '45%', background: 'var(--color-warning)' }}>272</div>
                  </div>
                </div>
                <div className={styles.funnelStep}>
                  <span className={styles.funnelLabel}>High Conviction</span>
                  <div className={styles.funnelBarContainer}>
                    <div className={styles.funnelBar} style={{ width: '15%', background: 'var(--color-success)' }}>38</div>
                  </div>
                </div>
                <div className={styles.funnelStep}>
                  <span className={styles.funnelLabel}>Deals Funded</span>
                  <div className={styles.funnelBarContainer}>
                    <div className={styles.funnelBar} style={{ width: '8%', background: 'var(--color-text)' }}>5</div>
                  </div>
                </div>
              </div>
            </div>

            {/* Sector Asset Allocation */}
            <div className={styles.chartCard}>
              <span className={styles.chartTitle}>Asset Allocation by Sector</span>
              <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center' }}>
                <svg viewBox="0 0 200 200" style={{ width: '100%', height: '170px' }}>
                  <circle cx="100" cy="100" r="70" fill="none" stroke="var(--color-border)" strokeWidth="16" />
                  <circle cx="100" cy="100" r="70" fill="none" stroke="var(--color-primary)" strokeWidth="16"
                    strokeDasharray="197.9 439.8" strokeDashoffset="0" transform="rotate(-90 100 100)" />
                  <circle cx="100" cy="100" r="70" fill="none" stroke="var(--color-success)" strokeWidth="16"
                    strokeDasharray="110 439.8" strokeDashoffset="-197.9" transform="rotate(-90 100 100)" />
                  <circle cx="100" cy="100" r="70" fill="none" stroke="var(--color-warning)" strokeWidth="16"
                    strokeDasharray="66 439.8" strokeDashoffset="-307.9" transform="rotate(-90 100 100)" />
                  <circle cx="100" cy="100" r="70" fill="none" stroke="var(--color-text-secondary)" strokeWidth="16"
                    strokeDasharray="66 439.8" strokeDashoffset="-373.9" transform="rotate(-90 100 100)" />
                  <text x="100" y="95" fontSize="9" fontWeight="500" fill="var(--color-text-tertiary)" textAnchor="middle" textTransform="uppercase" letterSpacing="0.04em">Total Invested</text>
                  <text x="100" y="115" fontSize="16" fontWeight="700" fill="var(--color-text)" textAnchor="middle">$500K</text>
                </svg>
                <div className={styles.donutLegend}>
                  <div className={styles.legendItem}>
                    <span className={styles.legendColor} style={{ backgroundColor: 'var(--color-primary)' }} />
                    <span>AI Infra (45%)</span>
                  </div>
                  <div className={styles.legendItem}>
                    <span className={styles.legendColor} style={{ backgroundColor: 'var(--color-success)' }} />
                    <span>DevTools (25%)</span>
                  </div>
                  <div className={styles.legendItem}>
                    <span className={styles.legendColor} style={{ backgroundColor: 'var(--color-warning)' }} />
                    <span>HealthTech (15%)</span>
                  </div>
                  <div className={styles.legendItem}>
                    <span className={styles.legendColor} style={{ backgroundColor: 'var(--color-text-secondary)' }} />
                    <span>AgTech (15%)</span>
                  </div>
                </div>
              </div>
            </div>

            {/* Outbound Activity Trend */}
            <div className={styles.chartCard}>
              <span className={styles.chartTitle}>Scanned Outbound Activity Trends (Weekly stars/commits)</span>
              <div style={{ display: 'flex', flexDirection: 'column', height: '100%', justifyContent: 'center' }}>
                <svg viewBox="0 0 500 200" style={{ width: '100%', height: '180px' }}>
                  <path
                    d="M 50 150 Q 120 120 200 130 T 350 70 T 450 40"
                    fill="none"
                    stroke="var(--color-primary)"
                    strokeWidth="2.5"
                  />
                  <circle cx="450" cy="40" r="4" fill="var(--color-primary)" />
                  <line x1="50" y1="170" x2="450" y2="170" stroke="var(--color-border-strong)" strokeWidth="1" />
                  <line x1="50" y1="30" x2="50" y2="170" stroke="var(--color-border-strong)" strokeWidth="1" />
                  <text x="45" y="174" fontSize="9" fill="var(--color-text-tertiary)" textAnchor="end">Week 1</text>
                  <text x="450" y="185" fontSize="9" fill="var(--color-text-tertiary)" textAnchor="middle">Week 8</text>
                  <text x="42" y="45" fontSize="9" fill="var(--color-text-tertiary)" textAnchor="end">2,400★</text>
                </svg>
              </div>
            </div>

            {/* Conviction Quadrant mapping */}
            <div className={styles.chartCard}>
              <span className={styles.chartTitle}>Conviction Quadrant (Market vs. Founder evaluation)</span>
              <div className={styles.scatterPlot}>
                <svg viewBox="0 0 400 280" style={{ width: '100%', height: '220px' }}>
                  <line x1="40" y1="20" x2="380" y2="20" stroke="var(--color-border)" strokeWidth="1" strokeDasharray="4" />
                  <line x1="40" y1="125" x2="380" y2="125" stroke="var(--color-border)" strokeWidth="1" strokeDasharray="4" />
                  <line x1="40" y1="230" x2="380" y2="230" stroke="var(--color-border-strong)" strokeWidth="1" />
                  <line x1="40" y1="20" x2="40" y2="230" stroke="var(--color-border-strong)" strokeWidth="1" />
                  <line x1="210" y1="20" x2="210" y2="230" stroke="var(--color-border)" strokeWidth="1" strokeDasharray="4" />
                  <line x1="380" y1="20" x2="380" y2="230" stroke="var(--color-border)" strokeWidth="1" strokeDasharray="4" />
                  
                  <text x="210" y="255" fontSize="10" fontWeight="500" fill="var(--color-text-secondary)" textAnchor="middle">Market Score (X)</text>
                  <text x="14" y="125" fontSize="10" fontWeight="500" fill="var(--color-text-secondary)" textAnchor="middle" transform="rotate(-90 14 125)">Founder Score (Y)</text>
                  
                  <text x="35" y="24" fontSize="8" fill="var(--color-text-tertiary)" textAnchor="end">100</text>
                  <text x="35" y="129" fontSize="8" fill="var(--color-text-tertiary)" textAnchor="end">50</text>
                  <text x="35" y="233" fontSize="8" fill="var(--color-text-tertiary)" textAnchor="end">0</text>
                  
                  <text x="40" y="244" fontSize="8" fill="var(--color-text-tertiary)" textAnchor="middle">0</text>
                  <text x="210" y="244" fontSize="8" fill="var(--color-text-tertiary)" textAnchor="middle">50</text>
                  <text x="380" y="244" fontSize="8" fill="var(--color-text-tertiary)" textAnchor="middle">100</text>

                  <text x="125" y="40" fontSize="9" fontWeight="600" fill="var(--color-text-tertiary)" opacity="0.35" textAnchor="middle">High Potential</text>
                  <text x="295" y="40" fontSize="9" fontWeight="600" fill="var(--color-primary)" opacity="0.45" textAnchor="middle">High Conviction</text>
                  <text x="125" y="200" fontSize="9" fontWeight="600" fill="var(--color-text-tertiary)" opacity="0.35" textAnchor="middle">Out of Thesis</text>
                  <text x="295" y="200" fontSize="9" fontWeight="600" fill="var(--color-text-tertiary)" opacity="0.35" textAnchor="middle">Market Driven</text>

                  {/* Node Sarah Chen: Market 74 (x=291), Founder 92 (y=38) */}
                  <g style={{ cursor: 'pointer' }} onClick={() => navigate('/founders/sarah-chen')}>
                    <circle cx="291" cy="38" r="6" fill="var(--color-primary)" />
                    <text x="291" y="26" fontSize="8" fontWeight="600" fill="var(--color-text)" textAnchor="middle">Sarah (92, 74)</text>
                  </g>

                  {/* Node Priya Patel: Market 90 (x=346), Founder 88 (y=47) */}
                  <g style={{ cursor: 'pointer' }} onClick={() => navigate('/founders/priya-patel')}>
                    <circle cx="346" cy="47" r="6" fill="var(--color-success)" />
                    <text x="346" y="59" fontSize="8" fontWeight="600" fill="var(--color-text)" textAnchor="middle">Priya (88, 90)</text>
                  </g>

                  {/* Node Abrez Khan: Market 74 (x=291), Founder 86 (y=52) */}
                  <g style={{ cursor: 'pointer' }} onClick={() => navigate('/founders/abrez-khan')}>
                    <circle cx="291" cy="52" r="6" fill="var(--color-text-secondary)" />
                    <text x="281" y="56" fontSize="8" fontWeight="600" fill="var(--color-text)" textAnchor="end">Abrez (86, 74)</text>
                  </g>

                  {/* Node David Okonkwo: Market 80 (x=312), Founder 84 (y=56) */}
                  <g style={{ cursor: 'pointer' }} onClick={() => navigate('/founders/david-okonkwo')}>
                    <circle cx="312" cy="56" r="6" fill="var(--color-warning)" />
                    <text x="322" y="60" fontSize="8" fontWeight="600" fill="var(--color-text)" textAnchor="start">David (84, 80)</text>
                  </g>
                </svg>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
