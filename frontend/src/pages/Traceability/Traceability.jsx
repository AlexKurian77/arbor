import { useState, useEffect } from 'react';
import { Terminal, Activity } from 'lucide-react';
import styles from './Traceability.module.css';

export default function Traceability() {
  const [logs, setLogs] = useState([]);

  useEffect(() => {
    async function fetchLogs() {
      try {
        const data = await window.api.getSystemLogs();
        setLogs(data || []);
      } catch (err) {
        console.error('Failed to fetch system logs:', err);
      }
    }
    
    fetchLogs();
    // Poll for logs every 2 seconds
    const interval = setInterval(fetchLogs, 2000);
    return () => clearInterval(interval);
  }, []);

  return (
    <div className={styles.container}>
      <div className={styles.header}>
        <h1 className={styles.title}>System Traceability & Agent Logs</h1>
        <p className={styles.subtitle}>
          Live feed of Model Context Protocol (MCP) tool calls, memory indexing, and orchestrator reasoning.
        </p>
      </div>

      <div className={styles.terminal}>
        {logs.length === 0 ? (
          <div className={styles.emptyState}>
            <Activity size={32} style={{ marginBottom: '16px' }} />
            <p>Listening for Hermes Agent activity...</p>
          </div>
        ) : (
          logs.map((log) => (
            <div key={log.id} className={styles.logEntry}>
              <div className={styles.logHeader}>
                <span className={`${styles.logType} ${styles[`type_${log.type}`]}`}>{log.type}</span>
                <span className={styles.logTime}>{new Date(log.timestamp).toLocaleTimeString()}</span>
              </div>
              <div className={styles.logMessage}>{log.message}</div>
              {log.details && (
                <div className={styles.logDetails}>{log.details}</div>
              )}
            </div>
          ))
        )}
      </div>
    </div>
  );
}
