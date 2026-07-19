import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import SearchBar from '../../components/SearchBar/SearchBar';
import { founders } from '../../data/founders';
import { companies } from '../../data/companies';
import { signals } from '../../data/signals';
import { evidence } from '../../data/evidence';
import { memos } from '../../data/memos';
import styles from './Search.module.css';

// Mock static markets and technologies data for searching
const markets = [
  { id: 'mkt-ai', name: 'AI Infrastructure', desc: 'Inference optimization, LLMs orchestration, custom hardware schedulers.' },
  { id: 'mkt-dev', name: 'Developer Tools', desc: 'Code migration platforms, composable SDKs, API infrastructure.' },
  { id: 'mkt-health', name: 'HealthTech Diagnostics', desc: 'Clinical LLMs, radiology imaging, medical workflow automation.' },
  { id: 'mkt-ag', name: 'Precision Agriculture', desc: 'Satellite ML analysis, crop yield calculations, agtech solutions.' },
];

const technologies = [
  { id: 'tech-llm', name: 'Large Language Models (LLMs)', desc: 'Transformer-based neural networks, inference batching.' },
  { id: 'tech-cuda', name: 'CUDA Parallel Computing', desc: 'NVIDIA hardware optimizations, heterogenous GPU orchestration.' },
  { id: 'tech-fintech', name: 'Fintech Composable APIs', desc: 'Ledgering systems, payments logic routing, bank integrations.' },
  { id: 'tech-cv', name: 'Computer Vision & Satellite', desc: 'Spectral imaging parsing, automated crop health mapping.' },
];

export default function Search() {
  const [query, setQuery] = useState('');
  const [aiResults, setAiResults] = useState(null);
  const [isSearching, setIsSearching] = useState(false);
  const navigate = useNavigate();

  async function handleKeyDown(e) {
    if (e.key === 'Enter' && query.trim() !== '') {
      setIsSearching(true);
      setAiResults(null);
      try {
        const res = await window.api.queryFounders(query);
        if (res.success && res.data && res.data.results) {
          setAiResults(res.data);
        } else {
          setAiResults({ error: 'Could not parse results from Hermes.' });
        }
      } catch (err) {
        setAiResults({ error: err.message });
      } finally {
        setIsSearching(false);
      }
    }
  }

  if (query.trim() === '') {
    return (
      <div className={styles.container}>
        <div className={styles.searchWrap}>
          <SearchBar
            value={query}
            onChange={(val) => { setQuery(val); setAiResults(null); }}
            onKeyDown={handleKeyDown}
            placeholder="Search founders, companies, technologies, markets... (Press Enter for AI Search)"
            large
            autoFocus
          />
        </div>
        <div className={styles.emptyState}>
          Type query to search across the operating system
        </div>
      </div>
    );
  }

  const q = query.toLowerCase();

  // 1. Founders
  const foundFounders = founders.filter(f =>
    f.name.toLowerCase().includes(q) ||
    f.company.toLowerCase().includes(q) ||
    f.bio.toLowerCase().includes(q)
  );

  // 2. Companies
  const foundCompanies = companies.filter(c =>
    c.name.toLowerCase().includes(q) ||
    c.description.toLowerCase().includes(q) ||
    c.sector.toLowerCase().includes(q)
  );

  // 3. Markets
  const foundMarkets = markets.filter(m =>
    m.name.toLowerCase().includes(q) ||
    m.desc.toLowerCase().includes(q)
  );

  // 4. Technologies
  const foundTechnologies = technologies.filter(t =>
    t.name.toLowerCase().includes(q) ||
    t.desc.toLowerCase().includes(q)
  );

  // 5. Signals
  const foundSignals = Object.entries(signals).flatMap(([founderId, list]) =>
    list.filter(s =>
      s.title.toLowerCase().includes(q) ||
      s.description.toLowerCase().includes(q)
    ).map(s => ({ ...s, founderId }))
  );

  // 6. Evidence
  const foundEvidence = Object.entries(evidence).flatMap(([founderId, list]) =>
    list.filter(e =>
      e.claim.toLowerCase().includes(q) ||
      e.summary.toLowerCase().includes(q)
    ).map(e => ({ ...e, founderId }))
  );

  // 7. Investment Memos
  const foundMemos = memos.filter(m =>
    m.founderName.toLowerCase().includes(q) ||
    m.company.toLowerCase().includes(q) ||
    m.sections.executiveSummary.toLowerCase().includes(q) ||
    m.sections.investmentThesis.toLowerCase().includes(q)
  );

  const hasResults =
    foundFounders.length > 0 ||
    foundCompanies.length > 0 ||
    foundMarkets.length > 0 ||
    foundTechnologies.length > 0 ||
    foundSignals.length > 0 ||
    foundEvidence.length > 0 ||
    foundMemos.length > 0;

  return (
    <div className={styles.container}>
      <div className={styles.searchWrap}>
        <SearchBar
          value={query}
          onChange={(val) => { setQuery(val); setAiResults(null); }}
          onKeyDown={handleKeyDown}
          placeholder="Search founders, companies, technologies, markets... (Press Enter for AI Search)"
          large
          autoFocus
        />
      </div>

      {isSearching ? (
        <div className={styles.emptyState}>Hermes is searching the database...</div>
      ) : aiResults ? (
        <div>
          <div className={styles.resultTitle} style={{ color: 'var(--color-primary)' }}>Hermes AI Results</div>
          {aiResults.error ? (
            <div className={styles.emptyState}>{aiResults.error}</div>
          ) : (
            <>
              <div style={{ marginBottom: 'var(--space-4)', fontSize: '0.875rem', color: 'var(--color-text-secondary)' }}>
                {aiResults.reasoning}
              </div>
              <div className={styles.resultsList}>
                {aiResults.results.map((r, i) => (
                  <div
                    key={i}
                    className={styles.resultCard}
                    onClick={() => navigate(`/founders/${r.founderId}`)}
                  >
                    <div className={styles.resultContent}>
                      <div className={styles.resultHead}>{r.founderName} ({r.company})</div>
                      <div className={styles.resultDesc}>{r.matchReason}</div>
                    </div>
                    <span className={styles.resultBadge} style={{ 
                      backgroundColor: r.recommendation === 'Invest' ? 'var(--color-success-light)' : 'var(--color-surface)',
                      color: r.recommendation === 'Invest' ? 'var(--color-success)' : 'inherit',
                    }}>{r.recommendation} - {r.founderScore}</span>
                  </div>
                ))}
              </div>
            </>
          )}
        </div>
      ) : !hasResults ? (
        <div className={styles.emptyState}>No local results found for "{query}". Press Enter to ask Hermes.</div>
      ) : (
        <div>
          {/* Founders */}
          {foundFounders.length > 0 && (
            <div>
              <div className={styles.resultTitle}>Founders</div>
              <div className={styles.resultsList}>
                {foundFounders.map(f => (
                  <div
                    key={f.id}
                    className={styles.resultCard}
                    onClick={() => navigate(`/founders/${f.id}`)}
                  >
                    <div className={styles.resultContent}>
                      <div className={styles.resultHead}>{f.name}</div>
                      <div className={styles.resultDesc}>{f.company} · {f.bio}</div>
                    </div>
                    <span className={styles.resultBadge}>Score: {f.founderScore}</span>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Companies */}
          {foundCompanies.length > 0 && (
            <div>
              <div className={styles.resultTitle}>Companies</div>
              <div className={styles.resultsList}>
                {foundCompanies.map(c => (
                  <div
                    key={c.id}
                    className={styles.resultCard}
                    onClick={() => navigate(`/founders/${c.founders[0]}`)}
                  >
                    <div className={styles.resultContent}>
                      <div className={styles.resultHead}>{c.name}</div>
                      <div className={styles.resultDesc}>{c.description}</div>
                    </div>
                    <span className={styles.resultBadge}>{c.sector}</span>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Markets */}
          {foundMarkets.length > 0 && (
            <div>
              <div className={styles.resultTitle}>Markets</div>
              <div className={styles.resultsList}>
                {foundMarkets.map(m => (
                  <div key={m.id} className={styles.resultCard}>
                    <div className={styles.resultContent}>
                      <div className={styles.resultHead}>{m.name}</div>
                      <div className={styles.resultDesc}>{m.desc}</div>
                    </div>
                    <span className={styles.resultBadge}>Market</span>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Technologies */}
          {foundTechnologies.length > 0 && (
            <div>
              <div className={styles.resultTitle}>Technologies</div>
              <div className={styles.resultsList}>
                {foundTechnologies.map(t => (
                  <div key={t.id} className={styles.resultCard}>
                    <div className={styles.resultContent}>
                      <div className={styles.resultHead}>{t.name}</div>
                      <div className={styles.resultDesc}>{t.desc}</div>
                    </div>
                    <span className={styles.resultBadge}>Tech</span>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Signals */}
          {foundSignals.length > 0 && (
            <div>
              <div className={styles.resultTitle}>Signals</div>
              <div className={styles.resultsList}>
                {foundSignals.map(s => (
                  <div
                    key={s.id}
                    className={styles.resultCard}
                    onClick={() => navigate(`/founders/${s.founderId}`)}
                  >
                    <div className={styles.resultContent}>
                      <div className={styles.resultHead}>{s.title}</div>
                      <div className={styles.resultDesc}>{s.description}</div>
                    </div>
                    <span className={styles.resultBadge}>{s.source}</span>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Evidence */}
          {foundEvidence.length > 0 && (
            <div>
              <div className={styles.resultTitle}>Evidence Claims</div>
              <div className={styles.resultsList}>
                {foundEvidence.map(e => (
                  <div
                    key={e.id}
                    className={styles.resultCard}
                    onClick={() => navigate(`/founders/${e.founderId}`)}
                  >
                    <div className={styles.resultContent}>
                      <div className={styles.resultHead}>{e.claim}</div>
                      <div className={styles.resultDesc}>{e.summary}</div>
                    </div>
                    <span className={styles.resultBadge}>Confidence: {e.confidence}%</span>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Investment Memos */}
          {foundMemos.length > 0 && (
            <div>
              <div className={styles.resultTitle}>Investment Memos</div>
              <div className={styles.resultsList}>
                {foundMemos.map(m => (
                  <div
                    key={m.id}
                    className={styles.resultCard}
                    onClick={() => navigate(`/founders/${m.founderId}`)}
                  >
                    <div className={styles.resultContent}>
                      <div className={styles.resultHead}>Memo: {m.founderName} ({m.company})</div>
                      <div className={styles.resultDesc}>{m.sections.executiveSummary}</div>
                    </div>
                    <span className={styles.resultBadge}>{m.status}</span>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>
      )}
    </div>
  );
}
