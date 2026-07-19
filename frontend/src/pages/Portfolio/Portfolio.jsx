import { Link } from 'react-router-dom';
import Card from '../../components/Card/Card';
import Table from '../../components/Table/Table';
import StatusBadge from '../../components/StatusBadge/StatusBadge';
import { portfolio } from '../../data/portfolio';
import styles from './Portfolio.module.css';

export default function Portfolio() {
  const investedColumns = [
    {
      key: 'company',
      label: 'Company',
      sortable: true,
      render: (val, row) => (
        <Link to={`/founders/${row.founderId}`} className={styles.link}>
          {val}
        </Link>
      ),
    },
    {
      key: 'founder',
      label: 'Founder',
      sortable: true,
    },
    {
      key: 'checkSize',
      label: 'Check Size',
      sortable: true,
      render: (val) => <span className="text-mono font-medium">{val}</span>,
    },
    {
      key: 'valuation',
      label: 'Valuation',
      sortable: true,
      render: (val) => <span className="text-mono">{val}</span>,
    },
    {
      key: 'date',
      label: 'Date Invested',
      sortable: true,
    },
    {
      key: 'status',
      label: 'Status',
      render: (val) => <StatusBadge status={val} />,
    },
  ];

  const watchlistColumns = [
    {
      key: 'founder',
      label: 'Founder',
      sortable: true,
      render: (val, row) => (
        <Link to={`/founders/${row.founderId}`} className={styles.link}>
          {val}
        </Link>
      ),
    },
    {
      key: 'company',
      label: 'Company',
      sortable: true,
    },
    {
      key: 'score',
      label: 'Score',
      sortable: true,
      render: (val) => <span className="text-mono font-semibold">{val}</span>,
    },
    {
      key: 'reason',
      label: 'Reason',
      render: (val) => <span className="text-secondary">{val}</span>,
    },
    {
      key: 'nextReview',
      label: 'Next Review',
      sortable: true,
    },
  ];

  const passedColumns = [
    {
      key: 'founder',
      label: 'Founder',
      sortable: true,
    },
    {
      key: 'company',
      label: 'Company',
      sortable: true,
    },
    {
      key: 'reason',
      label: 'Reason for Pass',
      render: (val) => <span className="text-secondary">{val}</span>,
    },
    {
      key: 'date',
      label: 'Date Passed',
      sortable: true,
    },
  ];

  return (
    <div className={styles.container}>
      <h1 className={styles.title}>Portfolio & Watchlist</h1>

      <div className={styles.grid}>
        {/* Left Column - Core Tables */}
        <div>
          <div className={styles.tableCard}>
            <h2 className={styles.sectionTitle}>Current Investments</h2>
            <Card noPadding>
              <Table columns={investedColumns} data={portfolio.invested} />
            </Card>
          </div>

          <div className={styles.tableCard}>
            <h2 className={styles.sectionTitle}>Thesis Watchlist</h2>
            <Card noPadding>
              <Table columns={watchlistColumns} data={portfolio.watchlist} />
            </Card>
          </div>

          <div className={styles.tableCard}>
            <h2 className={styles.sectionTitle}>Passed Evaluations</h2>
            <Card noPadding>
              <Table columns={passedColumns} data={portfolio.passed} />
            </Card>
          </div>
        </div>

        {/* Right Column - System Action Items & Logs */}
        <div>
          <div className={styles.tableCard}>
            <h2 className={styles.sectionTitle}>Active Follow-ups</h2>
            <Card>
              <div className={styles.followUpList}>
                {portfolio.followUps.map((item, i) => (
                  <div key={i} className={styles.followUpItem}>
                    <span
                      className={`${styles.followUpIndicator} ${
                        item.status === 'due-soon' ? styles.dueSoon : styles.upcoming
                      }`}
                    />
                    <div className={styles.followUpContent}>
                      <div className={styles.followUpAction}>{item.action}</div>
                      <div className={styles.followUpMeta}>
                        {item.founder} ({item.company})
                      </div>
                    </div>
                    <div className={styles.followUpDate}>{item.dueDate}</div>
                  </div>
                ))}
              </div>
            </Card>
          </div>

          <div className={styles.tableCard}>
            <h2 className={styles.sectionTitle}>Recent Outcomes</h2>
            <Card noPadding>
              <Table
                columns={[
                  {
                    key: 'founder',
                    label: 'Founder',
                    render: (val, row) => (
                      <Link to={`/founders/${row.founderId}`} className={styles.link}>
                        {val}
                      </Link>
                    ),
                  },
                  { key: 'outcome', label: 'Outcome' },
                  { key: 'date', label: 'Date' },
                ]}
                data={portfolio.recentlyReviewed}
              />
            </Card>
          </div>
        </div>
      </div>
    </div>
  );
}
