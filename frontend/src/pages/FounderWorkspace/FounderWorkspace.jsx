import { useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { ArrowLeft } from 'lucide-react';
import Tabs from '../../components/Tabs/Tabs';
import ScoreCard from '../../components/ScoreCard/ScoreCard';
import StatusBadge from '../../components/StatusBadge/StatusBadge';
import { useEffect } from 'react';
import OverviewTab from './tabs/OverviewTab';
import SignalsTab from './tabs/SignalsTab';
import EvidenceTab from './tabs/EvidenceTab';
import TimelineTab from './tabs/TimelineTab';
import InvestmentMemoTab from './tabs/InvestmentMemoTab';
import AdversarialTab from './tabs/AdversarialTab';
import TraceabilityTab from './tabs/TraceabilityTab';
import DiscussionTab from './tabs/DiscussionTab';
import styles from './FounderWorkspace.module.css';

const tabs = [
  { id: 'overview', label: 'Overview' },
  { id: 'signals', label: 'Signals' },
  { id: 'evidence', label: 'Evidence' },
  { id: 'timeline', label: 'Timeline' },
  { id: 'memo', label: 'Investment Memo' },
  { id: 'adversarial', label: 'Adversarial' },
  { id: 'traceability', label: 'Traceability' },
  { id: 'discussion', label: 'Discussion' },
];

const tabComponents = {
  overview: OverviewTab,
  signals: SignalsTab,
  evidence: EvidenceTab,
  timeline: TimelineTab,
  memo: InvestmentMemoTab,
  adversarial: AdversarialTab,
  traceability: TraceabilityTab,
  discussion: DiscussionTab,
};

export default function FounderWorkspace() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [activeTab, setActiveTab] = useState('overview');
  const [isEvaluating, setIsEvaluating] = useState(false);
  const [evalResult, setEvalResult] = useState(null);

  const [liveFounder, setLiveFounder] = useState(null);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    async function loadFounder() {
      try {
        const data = await window.api.getFounders();
        if (data) {
          const found = data.find(f => f.id === id);
          setLiveFounder(found || null);
        }
      } catch (e) {
        console.error('Failed to load founder:', e);
      } finally {
        setIsLoading(false);
      }
    }
    loadFounder();
  }, [id]);

  if (isLoading) {
    return (
      <div className={styles.workspace}>
        <div className={styles.backLink} onClick={() => navigate('/founders')}>
          <ArrowLeft size={16} /> Back to Founders
        </div>
        <p>Loading founder data...</p>
      </div>
    );
  }

  if (!liveFounder) {
    return (
      <div className={styles.workspace}>
        <div className={styles.backLink} onClick={() => navigate('/founders')}>
          <ArrowLeft size={16} /> Back to Founders
        </div>
        <p>Founder not found.</p>
      </div>
    );
  }

  const TabComponent = tabComponents[activeTab];

  async function handleEvaluate() {
    setIsEvaluating(true);
    setEvalResult(null);
    try {
      const res = await window.api.scoreFounder(liveFounder.id);
      if (res.success && res.data) {
        setEvalResult(res.data);
        if (res.data.scores) {
          setLiveFounder(prev => ({
            ...prev,
            founderScore: res.data.scores.founder?.value || prev.founderScore,
            marketScore: res.data.scores.market?.value || prev.marketScore,
            ideaScore: res.data.scores.idea?.value || prev.ideaScore,
            trustScore: res.data.trustScore || prev.trustScore,
            recommendation: res.data.recommendation || prev.recommendation,
            momentum: res.data.momentum || prev.momentum,
            status: res.data.status || prev.status,
            thesisMatch: res.data.thesisMatch
          }));
        }
      } else {
        console.error("Evaluation error:", res.error);
        setEvalResult({ error: res.error || 'Failed to parse AI output.' });
      }
    } catch (err) {
      console.error(err);
      setEvalResult({ error: err.message });
    } finally {
      setIsEvaluating(false);
    }
  }

  return (
    <div className={styles.workspace}>
      <div className={styles.backLink} onClick={() => navigate('/founders')}>
        <ArrowLeft size={16} /> Back to Founders
      </div>

      {/* Hero — At a Glance */}
      <div className={styles.hero}>
        <div className={styles.heroTop}>
          <div className={styles.heroInfo}>
            <h1 className={styles.heroName}>{liveFounder.name}</h1>
            <div className={styles.heroMeta}>
              <span>{liveFounder.company}</span>
              <span className={styles.heroMetaDot}>·</span>
              <span>{liveFounder.role}</span>
              <span className={styles.heroMetaDot}>·</span>
              <span>{liveFounder.location}</span>
            </div>
          </div>
          <div className={styles.heroStatus} style={{ display: 'flex', gap: '8px', alignItems: 'center' }}>
            <StatusBadge status={liveFounder.status} />
            <button 
              onClick={handleEvaluate} 
              disabled={isEvaluating}
              style={{
                padding: '4px 12px',
                background: 'var(--color-primary)',
                color: 'white',
                border: 'none',
                borderRadius: '4px',
                fontSize: '12px',
                cursor: isEvaluating ? 'wait' : 'pointer'
              }}
            >
              {isEvaluating ? 'Hermes is evaluating...' : 'Evaluate with Hermes'}
            </button>
          </div>
        </div>

        {evalResult && evalResult.thesisMatch && (
          <div style={{
            marginTop: '8px',
            marginBottom:'8px',
            padding: '8px',
            backgroundColor: evalResult.thesisMatch.passes ? 'var(--color-success-light)' : 'var(--color-warning-light)',
            border: `1px solid ${evalResult.thesisMatch.passes ? 'var(--color-success)' : 'var(--color-warning)'}`,
            borderRadius: '4px',
            fontSize: '13px'
          }}>
            <strong>Thesis Match: </strong> {evalResult.thesisMatch.passes ? 'PASS' : 'FAIL'} — {evalResult.thesisMatch.details}
          </div>
        )}
        {evalResult && evalResult.error && (
          <div style={{ marginTop: '8px', color: 'var(--color-danger)', fontSize: '13px' }}>
            {evalResult.error}
          </div>
        )}

        <div className={styles.heroScores}>
          <div className={styles.heroRecommendation}>
            <div className={styles.heroRecommendationLabel}>Recommendation</div>
            <div className={styles.heroRecommendationValue}>{liveFounder.recommendation.toUpperCase()}</div>
          </div>
          <ScoreCard label="Founder" value={liveFounder.founderScore} highlight />
          <ScoreCard label="Market" value={liveFounder.marketScore} />
          <ScoreCard label="Idea" value={liveFounder.ideaScore} />
          <ScoreCard label="Trust" value={liveFounder.trustScore} suffix="%" />
        </div>

        <div className={styles.heroFooter}>
          <span>
            Momentum:{' '}
            <span className={`${styles.heroMomentum} ${liveFounder.momentum > 0 ? styles.heroMomentumUp : styles.heroMomentumDown}`}>
              {liveFounder.momentum > 0 ? '+' : ''}{liveFounder.momentum}
            </span>
          </span>
          <span>Last Updated: {liveFounder.lastUpdated}</span>
          <span>{liveFounder.sector} · {liveFounder.stage}</span>
        </div>
      </div>

      {/* Tabs */}
      <Tabs tabs={tabs} activeTab={activeTab} onTabChange={setActiveTab} />

      <div className={styles.tabContent}>
        <TabComponent founder={liveFounder} evalResult={evalResult} />
      </div>
    </div>
  );
}
