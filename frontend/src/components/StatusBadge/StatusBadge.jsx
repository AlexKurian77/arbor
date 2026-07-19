import styles from './StatusBadge.module.css';

const statusMap = {
  'High Conviction': 'highConviction',
  'Evaluating': 'evaluating',
  'Tracking': 'tracking',
  'Passed': 'passed',
  'Invest': 'invest',
  'Monitor': 'monitor',
  'Pass': 'pass',
  'Draft': 'draft',
  'Final': 'final',
  'Review': 'review',
  'Active': 'active',
  'Inactive': 'inactive',
  'Validated': 'validated',
  'Partially Validated': 'partiallyValidated',
  'due-soon': 'dueSoon',
  'upcoming': 'upcoming',
};

export default function StatusBadge({ status }) {
  const cls = statusMap[status] || 'draft';
  return (
    <span className={`${styles.badge} ${styles[cls]}`}>
      {status}
    </span>
  );
}
