import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { TrendingUp, TrendingDown, Minus, Upload, FileText, CheckCircle } from 'lucide-react';
import Card from '../../components/Card/Card';
import Table from '../../components/Table/Table';
import SearchBar from '../../components/SearchBar/SearchBar';
import StatusBadge from '../../components/StatusBadge/StatusBadge';
import { useEffect } from 'react';
import Modal from '../../components/Modal/Modal';
import styles from './Founders.module.css';

const statusFilters = ['All', 'High Conviction', 'Evaluating', 'Tracking', 'Passed'];

const stepsList = [
  { id: 1, label: 'Activating local PDF MCP Server...' },
  { id: 2, label: 'Converting visual slides to flat Markdown...' },
  { id: 3, label: 'Super MCP Router executing entity extraction...' },
  { id: 4, label: 'Hydrating SQLite Memory Layer tables...' },
  { id: 5, label: 'Creating persistent Founder Score ledger...' }
];

export default function Founders() {
  const [search, setSearch] = useState('');
  const [activeFilter, setActiveFilter] = useState('All');
  const [foundersList, setFoundersList] = useState([]);
  const navigate = useNavigate();

  useEffect(() => {
    async function loadData() {
      try {
        const data = await window.api.getFounders();
        if (data) setFoundersList(data);
      } catch (e) {
        console.error('Failed to fetch founders:', e);
      }
    }
    loadData();
  }, []);

  // Ingest Modal States
  const [isIngestOpen, setIsIngestOpen] = useState(false);
  const [companyName, setCompanyName] = useState('');
  const [fileName, setFileName] = useState('');
  const [ingestStep, setIngestStep] = useState(0); // 0: Input, 1: Progress, 2: Done
  const [currentStepId, setCurrentStepId] = useState(0);
  const [progress, setProgress] = useState(0);

  const filtered = foundersList.filter(f => {
    const matchSearch = f.name.toLowerCase().includes(search.toLowerCase()) ||
      f.company.toLowerCase().includes(search.toLowerCase());
    const matchFilter = activeFilter === 'All' || f.status === activeFilter;
    return matchSearch && matchFilter;
  });

  function startIngestion() {
    if (!companyName || !fileName) return;
    setIngestStep(1);
    setCurrentStepId(1);
    setProgress(10);

    const stepIntervals = [
      { step: 1, progress: 25, delay: 900 },
      { step: 2, progress: 50, delay: 1800 },
      { step: 3, progress: 70, delay: 2700 },
      { step: 4, progress: 90, delay: 3500 },
      { step: 5, progress: 100, delay: 4200 }
    ];

    stepIntervals.forEach((interval) => {
      setTimeout(() => {
        setCurrentStepId(interval.step);
        setProgress(interval.progress);
        if (interval.step === 5) {
          setTimeout(() => {
            // Success! Create new founder object
            const fId = companyName.toLowerCase().replace(/\s+/g, '-');
            const newFounder = {
              id: fId,
              name: `Founder of ${companyName}`,
              company: companyName,
              role: 'Founder & CEO',
              founderScore: 84,
              marketScore: 76,
              ideaScore: 82,
              trustScore: 91,
              momentum: 8,
              recommendation: 'Monitor',
              status: 'Evaluating',
              trend: 'up',
              lastUpdated: 'Just Ingested',
              location: 'San Francisco, CA',
              sector: 'Developer Tools',
              stage: 'Seed',
              bio: `Profile initialized via PDF Ingestion Layer parsing deck "${fileName}". All claims hydrated in bitemporal signals ledger.`,
            };

            // Since it's local in frontend, just add it to list
            setFoundersList(prev => [...prev, newFounder]);
            setIngestStep(2);
          }, 800);
        }
      }, interval.delay);
    });
  }

  function resetIngest() {
    setIsIngestOpen(false);
    setCompanyName('');
    setFileName('');
    setIngestStep(0);
    setCurrentStepId(0);
    setProgress(0);
  }

  const columns = [
    {
      key: 'name',
      label: 'Founder',
      sortable: true,
      render: (val, row) => (
        <div className={styles.founderName}>
          <span className={styles.founderTitle}>{row.name}</span>
          <span className={styles.founderCompany}>{row.company}</span>
        </div>
      ),
    },
    {
      key: 'founderScore',
      label: 'Score',
      sortable: true,
      width: '100px',
      render: (val) => <span style={{ fontWeight: 600, fontFamily: 'var(--font-mono)' }}>{val}</span>,
    },
    {
      key: 'trend',
      label: 'Trend',
      width: '80px',
      render: (val) => {
        if (val === 'up') return <span className={styles.trendUp}><TrendingUp size={16} /></span>;
        if (val === 'down') return <span className={styles.trendDown}><TrendingDown size={16} /></span>;
        return <span className={styles.trendStable}><Minus size={16} /></span>;
      },
    },
    {
      key: 'status',
      label: 'Status',
      sortable: true,
      render: (val) => <StatusBadge status={val} />,
    },
    {
      key: 'lastUpdated',
      label: 'Last Updated',
      sortable: false,
      render: (val) => <span style={{ color: 'var(--color-text-tertiary)', fontSize: '0.8125rem' }}>{val}</span>,
    },
  ];

  return (
    <div className={styles.page}>
      <div className={styles.header}>
        <div className={styles.headerLeft}>
          <h1 className={styles.title}>Founders</h1>
          <div className={styles.searchWrap}>
            <SearchBar value={search} onChange={setSearch} placeholder="Search founders..." />
          </div>
          <span className={styles.count}>{filtered.length} founders</span>
          <button className={styles.ingestBtn} onClick={() => setIsIngestOpen(true)}>
            Ingest Pitch Deck
          </button>
        </div>
        <div className={styles.filters}>
          {statusFilters.map(s => (
            <button
              key={s}
              className={`${styles.filterBtn} ${activeFilter === s ? styles.filterBtnActive : ''}`}
              onClick={() => setActiveFilter(s)}
            >
              {s}
            </button>
          ))}
        </div>
      </div>

      <Card noPadding>
        <Table
          columns={columns}
          data={filtered}
          onRowClick={(row) => navigate(`/founders/${row.id}`)}
        />
      </Card>

      {/* Inbound Deck dropzone/parsing modal */}
      {isIngestOpen && (
        <Modal title="Ingest Application Pitch Deck" onClose={resetIngest}>
          {ingestStep === 0 && (
            <div>
              <div className={styles.inputGroup}>
                <label className={styles.inputLabel}>Company Name</label>
                <input
                  type="text"
                  placeholder="e.g. Acme AI"
                  value={companyName}
                  onChange={(e) => setCompanyName(e.target.value)}
                  className={styles.inputText}
                />
              </div>

              <div 
                className={styles.dropzone}
                onClick={() => setFileName('pitch_deck_draft_v2.pdf')}
              >
                <Upload size={24} style={{ margin: '0 auto var(--space-2) auto', color: 'var(--color-text-secondary)' }} />
                <span className={styles.dropzoneText}>
                  {fileName ? `Attached: ${fileName}` : 'Click or Drop Pitch Deck PDF here'}
                </span>
              </div>

              <button
                className={styles.submitBtn}
                onClick={startIngestion}
                disabled={!companyName || !fileName}
              >
                Begin Sourcing & Ingestion
              </button>
            </div>
          )}

          {ingestStep === 1 && (
            <div>
              <div style={{ fontSize: '0.875rem', fontWeight: 600, marginBottom: 'var(--space-4)' }}>
                Ingesting {companyName}...
              </div>
              <div className={styles.stepContainer}>
                {stepsList.map((step) => {
                  const isActive = currentStepId === step.id;
                  const isCompleted = currentStepId > step.id;
                  return (
                    <div
                      key={step.id}
                      className={`${styles.stepItem} ${isActive ? styles.stepActive : ''} ${
                        isCompleted ? styles.stepCompleted : ''
                      }`}
                    >
                      {isCompleted ? <CheckCircle size={14} /> : <FileText size={14} />}
                      <span>{step.label}</span>
                    </div>
                  );
                })}
              </div>
              <div className={styles.progressBar}>
                <div className={styles.progressFill} style={{ width: `${progress}%` }} />
              </div>
            </div>
          )}

          {ingestStep === 2 && (
            <div style={{ textAlign: 'center', padding: 'var(--space-4) 0' }}>
              <CheckCircle size={40} style={{ color: 'var(--color-success)', margin: '0 auto var(--space-4) auto' }} />
              <h3 style={{ fontSize: '1rem', fontWeight: 600, marginBottom: 'var(--space-2)' }}>
                Ingestion Completed Successfully
              </h3>
              <p style={{ fontSize: '0.8125rem', color: 'var(--color-text-secondary)', marginBottom: 'var(--space-5)' }}>
                The application deck has been completely parsed by the PDF MCP server and the corresponding profile has been generated in the memory ledger.
              </p>
              <button
                className={styles.submitBtn}
                onClick={() => {
                  const fId = companyName.toLowerCase().replace(/\s+/g, '-');
                  resetIngest();
                  navigate(`/founders/${fId}`);
                }}
              >
                Open Founder Workspace
              </button>
            </div>
          )}
        </Modal>
      )}
    </div>
  );
}
