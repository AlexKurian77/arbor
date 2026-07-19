import { useState } from 'react';
import { Link } from 'react-router-dom';
import Card from '../../components/Card/Card';
import Table from '../../components/Table/Table';
import StatusBadge from '../../components/StatusBadge/StatusBadge';
import { companies } from '../../data/companies';
import styles from './Companies.module.css';

export default function Companies() {
  const [selectedCompanyId, setSelectedCompanyId] = useState(companies[0]?.id || null);

  const activeCompany = companies.find(c => c.id === selectedCompanyId);

  const columns = [
    {
      key: 'name',
      label: 'Company',
      sortable: true,
      render: (val, row) => (
        <span style={{ fontWeight: 500, color: selectedCompanyId === row.id ? 'var(--color-primary)' : 'inherit' }}>
          {val}
        </span>
      ),
    },
    {
      key: 'sector',
      label: 'Sector',
      sortable: true,
    },
    {
      key: 'stage',
      label: 'Stage',
      sortable: true,
    },
    {
      key: 'founderNames',
      label: 'Founders',
      render: (val) => <span>{val.join(', ')}</span>,
    },
    {
      key: 'status',
      label: 'Status',
      sortable: true,
      render: (val) => <StatusBadge status={val} />,
    },
  ];

  return (
    <div className={styles.container}>
      <h1 className={styles.title}>Companies</h1>

      <div className={styles.grid}>
        {/* Company List Table */}
        <Card noPadding>
          <Table
            columns={columns}
            data={companies}
            onRowClick={(row) => setSelectedCompanyId(row.id)}
          />
        </Card>

        {/* Company detail sidebar (Card view) */}
        <div>
          {activeCompany ? (
            <Card className={styles.detailCard}>
              <div className={styles.detailHeader}>
                <div>
                  <h2 className={styles.detailTitle}>{activeCompany.name}</h2>
                  <div style={{ fontSize: '0.75rem', color: 'var(--color-text-tertiary)', marginTop: '2px' }}>
                    Founded {activeCompany.founded} · {activeCompany.location}
                  </div>
                </div>
                <StatusBadge status={activeCompany.status} />
              </div>

              <p className={styles.detailDesc}>{activeCompany.description}</p>

              <div className={styles.metaGrid}>
                <div className={styles.metaItem}>
                  <span className={styles.metaLabel}>Sector</span>
                  <span className={styles.metaValue}>{activeCompany.sector}</span>
                </div>
                <div className={styles.metaItem}>
                  <span className={styles.metaLabel}>Stage</span>
                  <span className={styles.metaValue}>{activeCompany.stage}</span>
                </div>
                <div className={styles.metaItem}>
                  <span className={styles.metaLabel}>Employees</span>
                  <span className={styles.metaValue}>{activeCompany.employees}</span>
                </div>
                <div className={styles.metaItem}>
                  <span className={styles.metaLabel}>Funding Raised</span>
                  <span className={styles.metaValue}>{activeCompany.funding}</span>
                </div>
              </div>

              <div>
                <span className={styles.metaLabel} style={{ display: 'block', marginBottom: 'var(--space-2)' }}>
                  Founders
                </span>
                <div className={styles.founderList}>
                  {activeCompany.founders.map((fId, index) => (
                    <Link
                      key={fId}
                      to={`/founders/${fId}`}
                      className={styles.founderLink}
                    >
                      {activeCompany.founderNames[index]}
                    </Link>
                  ))}
                </div>
              </div>
            </Card>
          ) : (
            <Card>
              <div style={{ textAlign: 'center', color: 'var(--color-text-tertiary)', padding: 'var(--space-6) 0' }}>
                Select a company to view detail metrics
              </div>
            </Card>
          )}
        </div>
      </div>
    </div>
  );
}
