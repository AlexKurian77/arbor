import Timeline from '../../../components/Timeline/Timeline';
import { getSignalsForFounder } from '../../../data/signals';

export default function TimelineTab({ founder }) {
  const signals = getSignalsForFounder(founder.id);

  const timelineEvents = signals
    .sort((a, b) => new Date(b.date) - new Date(a.date))
    .map(s => ({
      id: s.id,
      date: s.date,
      title: s.title,
      description: s.description,
      tag: s.category,
      highlight: s.strength === 'strong',
    }));

  // Add some milestone events
  const milestones = [
    { id: 'tm1', date: '2024-01-15', title: `${founder.company} founded`, description: `${founder.name} incorporated ${founder.company}`, tag: 'Milestone', highlight: true },
  ];

  const allEvents = [...timelineEvents, ...milestones].sort((a, b) => new Date(b.date) - new Date(a.date));

  if (allEvents.length === 0) {
    return <p style={{ color: 'var(--color-text-tertiary)', fontSize: '0.8125rem' }}>No timeline events yet.</p>;
  }

  return (
    <div>
      <p style={{ fontSize: '0.8125rem', color: 'var(--color-text-secondary)', marginBottom: 'var(--space-5)' }}>
        Chronological progression of {founder.name}'s journey.
      </p>
      <Timeline events={allEvents} />
    </div>
  );
}
