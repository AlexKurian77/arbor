import { useState, useRef, useEffect } from 'react';
import { Send } from 'lucide-react';
import styles from './ChatInterface.module.css';

const quickPrompts = [
  { label: 'Compare founders', wide: false },
  { label: 'Challenge a memo', wide: false },
  { label: 'Explain a score', wide: false },
  { label: 'Find similar startups', wide: false },
  { label: 'Show contradictory evidence', wide: true },
];

const sampleHistory = [
  { id: 'c1', title: 'Sarah Chen analysis', active: false },
  { id: 'c2', title: 'NeuralFlow vs StackLayer', active: false },
  { id: 'c3', title: 'Market size validation', active: false },
];

const sampleMessages = [
  {
    id: 'm1',
    role: 'user',
    content: 'Compare Sarah Chen and Marcus Rivera. Which is a stronger investment?',
  },
  {
    id: 'm2',
    role: 'assistant',
    content: `**Sarah Chen (NeuralFlow)** scores higher overall.

**Founder Score:** 92 vs 81
**Market Score:** 74 vs 90
**Trust Score:** 93% vs 82%
**Momentum:** +12 vs +5

Chen has stronger technical validation (NeurIPS paper, HackMIT win) and higher trust. However, Rivera operates in a larger market (Market: 90 vs 74).

**Recommendation:** Chen for technical conviction. Rivera if prioritizing market size. Chen is the stronger seed bet given our thesis focus on technical moats.`,
  },
];

export default function ChatInterface() {
  const [messages, setMessages] = useState([]);
  const [input, setInput] = useState('');
  const [activeConvo, setActiveConvo] = useState(null);
  const messagesEndRef = useRef(null);

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages]);

  function handleSend() {
    if (!input.trim()) return;
    const userMsg = { id: `u-${Date.now()}`, role: 'user', content: input };
    setMessages(prev => [...prev, userMsg]);
    setInput('');
    if (!activeConvo) setActiveConvo('new');

    // Simulate assistant response
    setTimeout(() => {
      setMessages(prev => [
        ...prev,
        {
          id: `a-${Date.now()}`,
          role: 'assistant',
          content: 'I\'ll analyze that for you. Based on the available evidence and signals in our system, here\'s what I found...\n\nThis is a simulated response. In production, this would be powered by the VC Brain AI agent with access to all founder data, evidence chains, and investment memos.',
        },
      ]);
    }, 800);
  }

  function handlePromptClick(label) {
    setInput(label);
  }

  function handleLoadSample() {
    setMessages(sampleMessages);
    setActiveConvo('c1');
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
        <div className={styles.historyHeader}>Conversations</div>
        <div className={styles.historyList}>
          {sampleHistory.map(item => (
            <div
              key={item.id}
              className={`${styles.historyItem} ${activeConvo === item.id ? styles.historyItemActive : ''}`}
              onClick={handleLoadSample}
            >
              {item.title}
            </div>
          ))}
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
                >
                  {msg.role === 'assistant' ? 'VC' : 'You'}
                </div>
                <div
                  className={`${styles.messageBubble} ${
                    msg.role === 'assistant' ? styles.messageBubbleAssistant : styles.messageBubbleUser
                  }`}
                  style={{ whiteSpace: 'pre-wrap' }}
                >
                  {msg.content}
                </div>
              </div>
            ))}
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
