import { useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { ArrowLeft } from 'lucide-react';
import Tabs from '../../components/Tabs/Tabs';
import ScoreCard from '../../components/ScoreCard/ScoreCard';
import StatusBadge from '../../components/StatusBadge/StatusBadge';
import { getFounderById } from '../../data/founders';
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

  const founder = getFounderById(id);

  if (!founder) {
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

  return (
    <div className={styles.workspace}>
      <div className={styles.backLink} onClick={() => navigate('/founders')}>
        <ArrowLeft size={16} /> Back to Founders
      </div>

      {/* Hero — At a Glance */}
      <div className={styles.hero}>
        <div className={styles.heroTop}>
          <div className={styles.heroInfo}>
            <h1 className={styles.heroName}>{founder.name}</h1>
            <div className={styles.heroMeta}>
              <span>{founder.company}</span>
              <span className={styles.heroMetaDot}>·</span>
              <span>{founder.role}</span>
              <span className={styles.heroMetaDot}>·</span>
              <span>{founder.location}</span>
            </div>
          </div>
          <div className={styles.heroStatus}>
            <StatusBadge status={founder.status} />
          </div>
        </div>

        <div className={styles.heroScores}>
          <div className={styles.heroRecommendation}>
            <div className={styles.heroRecommendationLabel}>Recommendation</div>
            <div className={styles.heroRecommendationValue}>{founder.recommendation.toUpperCase()}</div>
          </div>
          <ScoreCard label="Founder" value={founder.founderScore} highlight />
          <ScoreCard label="Market" value={founder.marketScore} />
          <ScoreCard label="Idea" value={founder.ideaScore} />
          <ScoreCard label="Trust" value={founder.trustScore} suffix="%" />
        </div>

        <div className={styles.heroFooter}>
          <span>
            Momentum:{' '}
            <span className={`${styles.heroMomentum} ${founder.momentum > 0 ? styles.heroMomentumUp : styles.heroMomentumDown}`}>
              {founder.momentum > 0 ? '+' : ''}{founder.momentum}
            </span>
          </span>
          <span>Last Updated: {founder.lastUpdated}</span>
          <span>{founder.sector} · {founder.stage}</span>
        </div>
      </div>

      {/* Tabs */}
      <Tabs tabs={tabs} activeTab={activeTab} onTabChange={setActiveTab} />

      <div className={styles.tabContent}>
        <TabComponent founder={founder} />
      </div>
    </div>
  );
}
