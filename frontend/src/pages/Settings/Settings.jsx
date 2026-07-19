import { useState } from 'react';
import Card from '../../components/Card/Card';
import styles from './Settings.module.css';

export default function Settings() {
  const [name, setName] = useState('Alexander');
  const [email, setEmail] = useState('alexander@vcbrain.com');
  const [role, setRole] = useState('General Partner');
  
  const [notifHighConviction, setNotifHighConviction] = useState(true);
  const [notifNewSignals, setNotifNewSignals] = useState(true);
  const [notifWeeklyDigest, setNotifWeeklyDigest] = useState(false);

  const [openAiKey, setOpenAiKey] = useState(() => localStorage.getItem('openAiKey') || '');

  const [githubConnected, setGithubConnected] = useState(true);
  const [crunchbaseConnected, setCrunchbaseConnected] = useState(true);
  const [arxivConnected, setArxivConnected] = useState(true);
  const [slackConnected, setSlackConnected] = useState(false);
  const [hermesConnected, setHermesConnected] = useState(false);
  const [hermesLoading, setHermesLoading] = useState(false);

  const [saved, setSaved] = useState(false);

  async function toggleHermes() {
    if (hermesConnected) {
      await window.api.toggleHermes(false);
      setHermesConnected(false);
    } else {
      setHermesLoading(true);
      try {
        const res = await window.api.toggleHermes(true, openAiKey);
        setHermesLoading(false);
        if (res.success) {
          setHermesConnected(true);
        } else {
          alert('Failed to start Hermes Agent: ' + (res.error || 'Unknown error'));
        }
      } catch (err) {
        setHermesLoading(false);
        alert('Error: ' + err.message);
      }
    }
  }

  function handleSave(e) {
    e.preventDefault();
    localStorage.setItem('openAiKey', openAiKey);
    setSaved(true);
    setTimeout(() => setSaved(false), 3000);
  }

  return (
    <div className={styles.container}>
      <h1 className={styles.title}>System Settings</h1>

      <form onSubmit={handleSave}>
        {/* Account Info */}
        <div className={styles.section}>
          <h2 className={styles.sectionTitle}>Investor Profile</h2>
          <Card>
            <div className={styles.grid}>
              <div className={styles.formGroup}>
                <label className={styles.label}>Full Name</label>
                <input
                  type="text"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  className={styles.input}
                />
              </div>
              <div className={styles.formGroup}>
                <label className={styles.label}>Email Address</label>
                <input
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className={styles.input}
                />
              </div>
              <div className={styles.formGroup}>
                <label className={styles.label}>Role</label>
                <input
                  type="text"
                  value={role}
                  disabled
                  className={styles.input}
                  style={{ background: 'var(--color-surface)', color: 'var(--color-text-secondary)', cursor: 'not-allowed' }}
                />
              </div>
            </div>
          </Card>
        </div>

        {/* API Keys */}
        <div className={styles.section}>
          <h2 className={styles.sectionTitle}>API Credentials</h2>
          <Card>
            <div className={styles.grid}>
              <div className={styles.formGroup}>
                <label className={styles.label}>OpenAI API Key</label>
                <input
                  type="password"
                  value={openAiKey}
                  onChange={(e) => setOpenAiKey(e.target.value)}
                  placeholder="sk-..."
                  className={styles.input}
                />
                <div style={{ fontSize: '0.75rem', color: 'var(--color-text-secondary)', marginTop: 'var(--space-2)' }}>
                  Your key is stored securely on your local machine and never transmitted anywhere except directly to OpenAI.
                </div>
              </div>
            </div>
          </Card>
        </div>

        {/* Notification Preferences */}
        <div className={styles.section}>
          <h2 className={styles.sectionTitle}>Notification Alerts</h2>
          <Card>
            <div style={{ display: 'flex', flexDirection: 'column', gap: 'var(--space-4)' }}>
              <div className={styles.checkboxGroup}>
                <input
                  type="checkbox"
                  id="highConviction"
                  checked={notifHighConviction}
                  onChange={(e) => setNotifHighConviction(e.target.checked)}
                  className={styles.checkbox}
                />
                <label htmlFor="highConviction" className={styles.checkboxLabel}>
                  Notify immediately on new High Conviction founders
                </label>
              </div>

              <div className={styles.checkboxGroup}>
                <input
                  type="checkbox"
                  id="newSignals"
                  checked={notifNewSignals}
                  onChange={(e) => setNotifNewSignals(e.target.checked)}
                  className={styles.checkbox}
                />
                <label htmlFor="newSignals" className={styles.checkboxLabel}>
                  Notify on significant developer or research signals
                </label>
              </div>

              <div className={styles.checkboxGroup}>
                <input
                  type="checkbox"
                  id="weeklyDigest"
                  checked={notifWeeklyDigest}
                  onChange={(e) => setNotifWeeklyDigest(e.target.checked)}
                  className={styles.checkbox}
                />
                <label htmlFor="weeklyDigest" className={styles.checkboxLabel}>
                  Send weekly thesis metrics digest
                </label>
              </div>
            </div>
          </Card>
        </div>

        {/* Integration Statuses */}
        <div className={styles.section}>
          <h2 className={styles.sectionTitle}>Data Integrations</h2>
          <Card>
            <div style={{ display: 'flex', flexDirection: 'column', gap: 'var(--space-3)' }}>
              
              <div className={styles.integrationCard} style={{ borderColor: hermesConnected ? 'var(--color-primary)' : 'transparent', borderWidth: '1px', borderStyle: 'solid' }}>
                <div>
                  <span className={styles.integrationName}>Hermes Agent (Local Orchestrator)</span>
                  <div style={{ fontSize: '0.75rem', color: 'var(--color-text-secondary)' }}>Enable SOTA MCP capabilities and persistent memory</div>
                </div>
                <div>
                  {hermesLoading ? (
                    <span className={styles.integrationStatus}>Starting...</span>
                  ) : hermesConnected ? (
                    <div style={{ display: 'flex', gap: 'var(--space-2)', alignItems: 'center' }}>
                      <span className={styles.integrationStatus}>Active</span>
                      <button type="button" className={styles.connectBtn} onClick={toggleHermes}>Disconnect</button>
                    </div>
                  ) : (
                    <button type="button" className={styles.connectBtn} onClick={toggleHermes} style={{ background: 'var(--color-primary)', color: 'white', borderColor: 'var(--color-primary)' }}>Connect</button>
                  )}
                </div>
              </div>
              <div className={styles.integrationCard}>
                <div>
                  <span className={styles.integrationName}>GitHub Developer Scanner</span>
                  <div style={{ fontSize: '0.75rem', color: 'var(--color-text-secondary)' }}>Automated repo parsing & star tracking</div>
                </div>
                <div>
                  {githubConnected ? (
                    <span className={styles.integrationStatus}>Active</span>
                  ) : (
                    <button type="button" className={styles.connectBtn} onClick={() => setGithubConnected(true)}>Connect</button>
                  )}
                </div>
              </div>

              <div className={styles.integrationCard}>
                <div>
                  <span className={styles.integrationName}>Crunchbase API Daemon</span>
                  <div style={{ fontSize: '0.75rem', color: 'var(--color-text-secondary)' }}>Company funding rounds sync</div>
                </div>
                <div>
                  {crunchbaseConnected ? (
                    <span className={styles.integrationStatus}>Active</span>
                  ) : (
                    <button type="button" className={styles.connectBtn} onClick={() => setCrunchbaseConnected(true)}>Connect</button>
                  )}
                </div>
              </div>

              <div className={styles.integrationCard}>
                <div>
                  <span className={styles.integrationName}>arXiv Research Parser</span>
                  <div style={{ fontSize: '0.75rem', color: 'var(--color-text-secondary)' }}>Tracks peer-reviewed NeurIPS/arXiv academic publications</div>
                </div>
                <div>
                  {arxivConnected ? (
                    <span className={styles.integrationStatus}>Active</span>
                  ) : (
                    <button type="button" className={styles.connectBtn} onClick={() => setArxivConnected(true)}>Connect</button>
                  )}
                </div>
              </div>

              <div className={styles.integrationCard}>
                <div>
                  <span className={styles.integrationName}>Slack Integration</span>
                  <div style={{ fontSize: '0.75rem', color: 'var(--color-text-secondary)' }}>Broadcast alert channels</div>
                </div>
                <div>
                  {slackConnected ? (
                    <div style={{ display: 'flex', gap: 'var(--space-2)', alignItems: 'center' }}>
                      <span className={styles.integrationStatus}>Connected</span>
                      <button type="button" className={styles.connectBtn} onClick={() => setSlackConnected(false)}>Disconnect</button>
                    </div>
                  ) : (
                    <button type="button" className={styles.connectBtn} onClick={() => setSlackConnected(true)}>Connect</button>
                  )}
                </div>
              </div>
            </div>
          </Card>
        </div>

        {/* Save Bar */}
        <div style={{ display: 'flex', justifyContent: 'flex-end', gap: 'var(--space-3)', marginTop: 'var(--space-4)' }}>
          {saved && (
            <span style={{ color: 'var(--color-success)', fontSize: '0.8125rem', alignSelf: 'center' }}>
              ✓ Settings saved successfully
            </span>
          )}
          <button type="submit" className={styles.saveBtn}>
            Save Changes
          </button>
        </div>
      </form>
    </div>
  );
}
