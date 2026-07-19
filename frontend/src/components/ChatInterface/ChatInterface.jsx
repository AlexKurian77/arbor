import { useState, useRef, useEffect } from 'react';
import { Send, User } from 'lucide-react';
import { marked } from 'marked';
import arborLogo from '../../assets/foundry.png';
import styles from './ChatInterface.module.css';

const quickPrompts = [
  { label: 'Compare founders', wide: false },
  { label: 'Challenge a memo', wide: false },
  { label: 'Explain a score', wide: false },
  { label: 'Find similar startups', wide: false },
  { label: 'Show contradictory evidence', wide: true },
];


export default function ChatInterface() {
  const [messages, setMessages] = useState([]);
  const [input, setInput] = useState('');
  const [convoTitle, setConvoTitle] = useState('New Chat');
  const [isLoading, setIsLoading] = useState(false);
  const messagesEndRef = useRef(null);

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages]);

  function handleNewChat() {
    setMessages([]);
    setInput('');
    setConvoTitle('New Chat');
  }

  async function handleSend() {
    if (!input.trim() || isLoading) return;
    const userMsg = { id: `u-${Date.now()}`, role: 'user', content: input };
    
    // Set the conversation title based on the first query
    if (messages.length === 0) {
      const firstLine = input.trim().split('\n')[0];
      const title = firstLine.length > 22 ? firstLine.slice(0, 22) + '...' : firstLine;
      setConvoTitle(title);
    }

    setMessages(prev => [...prev, userMsg]);
    setInput('');
    setIsLoading(true);

    try {
      const openAiKey = localStorage.getItem('openAiKey') || '';
      const response = await window.api.chat(input, messages, openAiKey);
      let assistantContent = '';

      if (response && response.success) {
        if (typeof response.data === 'string') {
          assistantContent = response.data;
        } else if (response.data && response.data.response) {
          assistantContent = response.data.response;
        } else {
          assistantContent = JSON.stringify(response.data, null, 2);
        }
      } else {
        assistantContent = response?.error || 'Error: Could not reach Hermes.';
      }

      setMessages(prev => [
        ...prev,
        {
          id: `a-${Date.now()}`,
          role: 'assistant',
          content: assistantContent,
        },
      ]);
    } catch (err) {
      setMessages(prev => [
        ...prev,
        {
          id: `a-${Date.now()}`,
          role: 'assistant',
          content: `Error: ${err.message}`,
        },
      ]);
    } finally {
      setIsLoading(false);
    }
  }

  function handlePromptClick(label) {
    setInput(label);
  }



  function handleKeyDown(e) {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      handleSend();
    }
  }

  return (
    <div className={styles.chatLayout}>
      <div className={styles.historyPanel}>
        <div className={styles.historyHeader} style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
          <span>Conversations</span>
          {messages.length > 0 && (
            <button 
              onClick={handleNewChat}
              style={{
                background: 'none',
                border: 'none',
                color: 'var(--color-primary)',
                fontSize: '11px',
                cursor: 'pointer',
                fontWeight: 500,
                padding: 0
              }}
            >
              + New Chat
            </button>
          )}
        </div>
        <div className={styles.historyList}>
          {messages.length > 0 && (
            <div
              className={`${styles.historyItem} ${styles.historyItemActive}`}
            >
              {convoTitle}
            </div>
          )}
        </div>
      </div>
      <div className={styles.chatMain}>
        {messages.length === 0 ? (
          <div className={styles.emptyState}>
            <div className={styles.emptyTitle}>Ask about any founder...</div>
            <div className={styles.promptGrid}>
              {quickPrompts.map((p) => (
                <button
                  key={p.label}
                  className={`${styles.promptBtn} ${p.wide ? styles.promptBtnWide : ''}`}
                  onClick={() => handlePromptClick(p.label)}
                >
                  {p.label}
                </button>
              ))}
            </div>
          </div>
        ) : (
          <div className={styles.messages}>
            {messages.map((msg) => (
              <div
                key={msg.id}
                className={`${styles.message} ${msg.role === 'user' ? styles.messageUser : ''}`}
              >
                <div
                  className={`${styles.messageAvatar} ${
                    msg.role === 'assistant' ? styles.messageAvatarAssistant : styles.messageAvatarUser
                  }`}
                  style={msg.role === 'assistant' ? { background: 'none' } : undefined}
                >
                  {msg.role === 'assistant' ? (
                    <img src={arborLogo} style={{ width: '100%', height: '100%', objectFit: 'cover', borderRadius: 'var(--radius-md)' }} alt="Arbor" />
                  ) : (
                    <User size={14} />
                  )}
                </div>
                {msg.role === 'assistant' ? (
                  <div
                    className={`${styles.messageBubble} ${styles.messageBubbleAssistant}`}
                    dangerouslySetInnerHTML={{ __html: marked.parse(msg.content || '') }}
                  />
                ) : (
                  <div
                    className={`${styles.messageBubble} ${styles.messageBubbleUser}`}
                    style={{ whiteSpace: 'pre-wrap' }}
                  >
                    {msg.content}
                  </div>
                )}
              </div>
            ))}
            {isLoading && (
              <div className={styles.message}>
                <div className={`${styles.messageAvatar} ${styles.messageAvatarAssistant}`} style={{ background: 'none' }}>
                  <img src={arborLogo} style={{ width: '100%', height: '100%', objectFit: 'cover', borderRadius: 'var(--radius-md)' }} alt="Arbor" />
                </div>
                <div 
                  className={`${styles.messageBubble} ${styles.messageBubbleAssistant}`} 
                  style={{ display: 'flex', alignItems: 'center', gap: '4px', padding: '12px 16px' }}
                >
                  <span className={styles.loadingDot}></span>
                  <span className={styles.loadingDot}></span>
                  <span className={styles.loadingDot}></span>
                </div>
              </div>
            )}
            <div ref={messagesEndRef} />
          </div>
        )}
        <div className={styles.inputArea}>
          <div className={styles.inputWrap}>
            <textarea
              className={styles.input}
              placeholder="Ask anything..."
              value={input}
              onChange={(e) => setInput(e.target.value)}
              onKeyDown={handleKeyDown}
              rows={1}
            />
            <button className={styles.sendBtn} onClick={handleSend}>
              <Send size={14} />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
