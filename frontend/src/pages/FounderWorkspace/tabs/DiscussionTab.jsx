import { useState } from 'react';
import { MessageSquare } from 'lucide-react';

const sampleComments = [
  {
    id: 'dc1',
    author: 'Investment Team',
    time: '2 hours ago',
    content: 'Strong technical signals. The NeurIPS paper and HackMIT win are independently verified. Recommend moving to deep evaluation.',
  },
  {
    id: 'dc2',
    author: 'Risk Review',
    time: '1 hour ago',
    content: 'Flagging the lack of paying customers as a concern. Strong technical ability but no revenue validation yet. Need to see conversion from free tier.',
  },
];

export default function DiscussionTab({ founder }) {
  const [comments, setComments] = useState(sampleComments);
  const [newComment, setNewComment] = useState('');

  function addComment() {
    if (!newComment.trim()) return;
    setComments([
      ...comments,
      {
        id: `dc-${Date.now()}`,
        author: 'You',
        time: 'Just now',
        content: newComment,
      },
    ]);
    setNewComment('');
  }

  function handleKeyDown(e) {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      addComment();
    }
  }

  return (
    <div>
      <p style={{ fontSize: '0.8125rem', color: 'var(--color-text-secondary)', marginBottom: 'var(--space-5)' }}>
        Team discussion about {founder.name}. All notes are private to your organization.
      </p>

      <div style={{ display: 'flex', flexDirection: 'column', gap: 'var(--space-4)', marginBottom: 'var(--space-5)' }}>
        {comments.map(c => (
          <div key={c.id} style={{
            padding: 'var(--space-4)',
            border: '1px solid var(--color-border)',
            borderRadius: 'var(--radius-md)',
          }}>
            <div style={{
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'space-between',
              marginBottom: 'var(--space-2)',
            }}>
              <span style={{ fontSize: '0.8125rem', fontWeight: 500 }}>{c.author}</span>
              <span style={{ fontSize: '0.6875rem', color: 'var(--color-text-tertiary)' }}>{c.time}</span>
            </div>
            <p style={{ fontSize: '0.8125rem', color: 'var(--color-text-secondary)', lineHeight: 1.6 }}>
              {c.content}
            </p>
          </div>
        ))}
      </div>

      <div style={{
        display: 'flex',
        gap: 'var(--space-2)',
        alignItems: 'flex-end',
      }}>
        <textarea
          value={newComment}
          onChange={(e) => setNewComment(e.target.value)}
          onKeyDown={handleKeyDown}
          placeholder="Add a note..."
          style={{
            flex: 1,
            padding: 'var(--space-3) var(--space-4)',
            border: '1px solid var(--color-border)',
            borderRadius: 'var(--radius-md)',
            fontSize: '0.8125rem',
            resize: 'none',
            minHeight: 40,
            fontFamily: 'var(--font-sans)',
            lineHeight: 1.5,
          }}
          rows={2}
        />
        <button
          onClick={addComment}
          style={{
            padding: 'var(--space-2) var(--space-4)',
            background: 'var(--color-text)',
            color: 'var(--color-bg)',
            borderRadius: 'var(--radius-md)',
            fontSize: '0.8125rem',
            fontWeight: 500,
            height: 40,
            cursor: 'pointer',
            display: 'flex',
            alignItems: 'center',
            gap: 'var(--space-2)',
            border: 'none',
          }}
        >
          <MessageSquare size={14} /> Add Note
        </button>
      </div>
    </div>
  );
}
