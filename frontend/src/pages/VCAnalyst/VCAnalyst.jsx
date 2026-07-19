import ChatInterface from '../../components/ChatInterface/ChatInterface';

export default function VCAnalyst() {
  return (
    <div style={{ height: 'calc(100vh - var(--header-height) - var(--space-12))', display: 'flex', flexDirection: 'column' }}>
      <h1 style={{ fontSize: '1.25rem', fontWeight: 600, letterSpacing: '-0.02em', marginBottom: 'var(--space-4)' }}>
        Arbor Analyst Workspace
      </h1>
      <div style={{ flex: 1, minHeight: 0, background: 'var(--color-bg)', border: '1px solid var(--color-border)', borderRadius: 'var(--radius-lg)', overflow: 'hidden' }}>
        <ChatInterface />
      </div>
    </div>
  );
}
