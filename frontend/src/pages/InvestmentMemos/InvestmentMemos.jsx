import { useState } from 'react';
import Card from '../../components/Card/Card';
import Table from '../../components/Table/Table';
import StatusBadge from '../../components/StatusBadge/StatusBadge';
import Modal from '../../components/Modal/Modal';
import { memos } from '../../data/memos';
import styles from './InvestmentMemos.module.css';

const sectionLabels = {
  executiveSummary: 'Executive Summary',
  investmentThesis: 'Investment Thesis',
  founderAnalysis: 'Founder Analysis',
  marketAnalysis: 'Market Analysis',
  productAnalysis: 'Product Analysis',
  risks: 'Risks',
  opportunities: 'Opportunities',
  recommendation: 'Recommendation',
};

export default function InvestmentMemos() {
  const [selectedMemo, setSelectedMemo] = useState(null);

  const columns = [
    {
      key: 'company',
      label: 'Company',
      sortable: true,
      render: (val, row) => (
        <button className={styles.link} onClick={() => setSelectedMemo(row)}>
          {val}
        </button>
      ),
    },
    {
      key: 'founderName',
      label: 'Founder',
      sortable: true,
    },
    {
      key: 'date',
      label: 'Date Generated',
      sortable: true,
    },
    {
      key: 'recommendation',
      label: 'Recommendation',
      render: (val) => <StatusBadge status={val} />,
    },
    {
      key: 'status',
      label: 'Status',
      render: (val) => <StatusBadge status={val} />,
    },
  ];

  return (
    <div className={styles.container}>
      <h1 className={styles.title}>Investment Memos</h1>

      <Card noPadding>
        <Table columns={columns} data={memos} />
      </Card>

      {selectedMemo && (
        <Modal
          title={`Investment Memo: ${selectedMemo.founderName} (${selectedMemo.company})`}
          onClose={() => setSelectedMemo(null)}
        >
          <div className={styles.modalContent}>
            <div style={{ marginBottom: 'var(--space-4)', fontSize: '0.8125rem', color: 'var(--color-text-tertiary)' }}>
              Date: {selectedMemo.date} · Status: {selectedMemo.status}
            </div>

            {Object.entries(selectedMemo.sections).map(([key, content]) => (
              <div key={key} className={styles.section}>
                <div className={styles.sectionHeader}>{sectionLabels[key] || key}</div>
                <div className={styles.sectionBody}>
                  {Array.isArray(content) ? (
                    <ul>
                      {content.map((item, i) => (
                        <li key={i} className={styles.listItem}>
                          {item}
                        </li>
                      ))}
                    </ul>
                  ) : (
                    <p>{content}</p>
                  )}
                </div>
              </div>
            ))}
          </div>
        </Modal>
      )}
    </div>
  );
}
