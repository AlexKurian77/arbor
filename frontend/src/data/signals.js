export const signals = {
  'sarah-chen': [
    { id: 's1', type: 'github', source: 'GitHub', date: '2025-07-15', title: 'NeuralFlow repo hits 2,400 stars', description: 'Main repository gained 800 stars in the past 30 days. 47 contributors.', category: 'Technical', strength: 'strong' },
    { id: 's2', type: 'paper', source: 'arXiv', date: '2025-07-10', title: 'Paper accepted at NeurIPS 2025', description: '"Efficient Inference Scheduling for Multi-Tenant LLM Deployments" — accepted as spotlight paper.', category: 'Research', strength: 'strong' },
    { id: 's3', type: 'hackathon', source: 'HackMIT', date: '2025-06-20', title: 'Won HackMIT AI Track', description: 'First place in AI infrastructure track. Beat 340 teams.', category: 'Competition', strength: 'strong' },
    { id: 's4', type: 'product', source: 'Product Hunt', date: '2025-06-01', title: 'NeuralFlow Beta Launch', description: 'Launched on Product Hunt. #3 Product of the Day. 450 upvotes.', category: 'Product', strength: 'medium' },
    { id: 's5', type: 'funding', source: 'Crunchbase', date: '2025-05-15', title: 'Angel round closed', description: 'Closed $200K angel round from 3 notable AI investors.', category: 'Funding', strength: 'medium' },
    { id: 's6', type: 'appearance', source: 'TechCrunch', date: '2025-04-28', title: 'Featured in TechCrunch AI newsletter', description: 'Mentioned as "one to watch" in weekly AI infrastructure roundup.', category: 'Press', strength: 'medium' },
  ],
  'marcus-rivera': [
    { id: 's7', type: 'github', source: 'GitHub', date: '2025-07-12', title: 'StackLayer SDK reaches 500 stars', description: 'Open-source SDK gaining traction. 12 external contributors.', category: 'Technical', strength: 'medium' },
    { id: 's8', type: 'product', source: 'Hacker News', date: '2025-07-08', title: 'Show HN: StackLayer', description: 'Front page of Hacker News. 280 points, 95 comments.', category: 'Product', strength: 'strong' },
    { id: 's9', type: 'appearance', source: 'Fintech Meetup', date: '2025-06-15', title: 'Keynote at Fintech Meetup NYC', description: 'Presented composable infrastructure thesis to 200+ attendees.', category: 'Visibility', strength: 'medium' },
  ],
  'priya-patel': [
    { id: 's10', type: 'paper', source: 'Nature Medicine', date: '2025-07-05', title: 'Clinical validation study published', description: 'Peer-reviewed study showing 94% accuracy in radiology screening.', category: 'Research', strength: 'strong' },
    { id: 's11', type: 'funding', source: 'Crunchbase', date: '2025-06-20', title: 'Pre-seed round closed', description: '$500K pre-seed from healthcare-focused VCs.', category: 'Funding', strength: 'strong' },
    { id: 's12', type: 'product', source: 'Internal', date: '2025-06-01', title: 'FDA pre-submission meeting', description: 'Completed pre-submission meeting with FDA. Positive feedback on regulatory pathway.', category: 'Regulatory', strength: 'strong' },
  ],
  'abrez-khan': [
    { id: 's13', type: 'hackathon', source: 'HackMIT', date: '2025-06-20', title: 'Won HackMIT 2025', description: 'Grand prize winner. Built code migration tool in 36 hours.', category: 'Competition', strength: 'strong' },
    { id: 's14', type: 'github', source: 'GitHub', date: '2025-07-17', title: 'Repository stars exploded', description: 'CodeWeave repo gained 340 stars in 48 hours after HackMIT demo.', category: 'Technical', strength: 'strong' },
    { id: 's15', type: 'paper', source: 'arXiv', date: '2025-07-14', title: 'Paper accepted at NeurIPS', description: '"Automated Code Migration via Semantic Program Analysis" — accepted.', category: 'Research', strength: 'strong' },
    { id: 's16', type: 'appearance', source: 'TechCrunch', date: '2025-07-16', title: 'TechCrunch feature', description: 'Featured article: "This 22-year-old is automating legacy code migration."', category: 'Press', strength: 'medium' },
  ],
  'david-okonkwo': [
    { id: 's17', type: 'product', source: 'Internal', date: '2025-07-10', title: 'First paying customers', description: '3 farms in Illinois signed pilot agreements. $15K MRR.', category: 'Revenue', strength: 'strong' },
    { id: 's18', type: 'github', source: 'GitHub', date: '2025-07-01', title: 'Open-source satellite imagery toolkit', description: 'Released AgriSat toolkit. 180 stars in first week.', category: 'Technical', strength: 'medium' },
  ],
  'alex-kim': [
    { id: 's19', type: 'product', source: 'Internal', date: '2025-07-05', title: 'Beta launch with 50 users', description: 'Private beta with 50 developer teams. NPS of 72.', category: 'Product', strength: 'medium' },
  ],
  'elena-volkov': [
    { id: 's20', type: 'funding', source: 'Crunchbase', date: '2025-03-15', title: 'Angel round closed', description: '$250K from angel investors. Slow traction since.', category: 'Funding', strength: 'weak' },
  ],
  'rachel-tanaka': [
    { id: 's21', type: 'product', source: 'Internal', date: '2025-07-01', title: 'Pilot with 3 schools', description: 'Running pilot program with 3 LA-area schools. 200 students.', category: 'Product', strength: 'medium' },
    { id: 's22', type: 'appearance', source: 'EdTech Conference', date: '2025-06-25', title: 'Demo at ASU+GSV Summit', description: 'Selected for startup showcase. Positive reception from education VCs.', category: 'Visibility', strength: 'medium' },
  ],
};

export function getSignalsForFounder(founderId) {
  return signals[founderId] || [];
}
