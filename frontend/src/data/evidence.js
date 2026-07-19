export const evidence = {
  'sarah-chen': [
    {
      id: 'e1',
      claim: 'Strong Technical Founder',
      confidence: 95,
      status: 'Validated',
      summary: 'Multiple independent signals confirm deep technical expertise.',
      sources: [
        { type: 'GitHub', detail: 'NeuralFlow repo: 2,400 stars, 47 contributors, consistent commit history over 14 months', validator: 'Automated GitHub Analysis', confidence: 96 },
        { type: 'Research', detail: 'NeurIPS 2025 spotlight paper on inference scheduling', validator: 'Publication Verification', confidence: 98 },
        { type: 'Competition', detail: 'HackMIT 2025 AI Track winner — beat 340 teams', validator: 'Event Records', confidence: 99 },
        { type: 'Employment', detail: 'Google DeepMind — 3 years, ML Infrastructure team', validator: 'LinkedIn Verification', confidence: 92 },
      ],
      relatedClaims: ['Execution Capability', 'Domain Expertise'],
      contradictions: [],
    },
    {
      id: 'e2',
      claim: 'Strong Product-Market Fit Indicators',
      confidence: 78,
      status: 'Partially Validated',
      summary: 'Early signals suggest market pull but revenue data is limited.',
      sources: [
        { type: 'Product Launch', detail: 'Product Hunt: #3 Product of the Day, 450 upvotes', validator: 'Product Hunt API', confidence: 85 },
        { type: 'User Traction', detail: 'Beta waitlist of 1,200 developers', validator: 'Self-Reported', confidence: 65 },
        { type: 'Press', detail: 'TechCrunch AI newsletter mention', validator: 'Media Monitoring', confidence: 90 },
      ],
      relatedClaims: ['Market Timing', 'Revenue Potential'],
      contradictions: [
        { detail: 'No paying customers yet — all traction is free-tier', severity: 'medium' }
      ],
    },
    {
      id: 'e3',
      claim: 'Market Timing is Favorable',
      confidence: 82,
      status: 'Validated',
      summary: 'LLM inference costs are a top concern for enterprises deploying AI.',
      sources: [
        { type: 'Market Research', detail: 'Inference cost reduction is #1 priority for 73% of enterprise AI teams (Gartner 2025)', validator: 'Report Verification', confidence: 88 },
        { type: 'Competitive', detail: 'Only 2 direct competitors, both >$10M funded — validates market', validator: 'Competitive Analysis', confidence: 80 },
      ],
      relatedClaims: ['Revenue Potential', 'Competitive Position'],
      contradictions: [
        { detail: 'Cloud providers may build native inference optimization, reducing market', severity: 'high' }
      ],
    },
    {
      id: 'e4',
      claim: 'Execution Capability',
      confidence: 89,
      status: 'Validated',
      summary: 'Demonstrated ability to ship, win competitions, and publish research simultaneously.',
      sources: [
        { type: 'Track Record', detail: 'Shipped beta in 6 months from founding with 2-person team', validator: 'Timeline Analysis', confidence: 90 },
        { type: 'Multitasking', detail: 'Published paper, won hackathon, and launched product within same quarter', validator: 'Event Correlation', confidence: 88 },
      ],
      relatedClaims: ['Strong Technical Founder'],
      contradictions: [],
    },
  ],
  'marcus-rivera': [
    {
      id: 'e5',
      claim: 'Deep Fintech Domain Expertise',
      confidence: 90,
      status: 'Validated',
      summary: 'Verified employment at Stripe and Plaid in payments infrastructure roles.',
      sources: [
        { type: 'Employment', detail: 'Stripe — 4 years, Senior Engineer on Payments Infrastructure', validator: 'LinkedIn Verification', confidence: 94 },
        { type: 'Employment', detail: 'Plaid — 2 years, API Platform team', validator: 'LinkedIn Verification', confidence: 92 },
      ],
      relatedClaims: ['Technical Capability'],
      contradictions: [],
    },
    {
      id: 'e6',
      claim: 'Product Has Developer Traction',
      confidence: 72,
      status: 'Partially Validated',
      summary: 'Open-source SDK showing early traction but limited production usage.',
      sources: [
        { type: 'GitHub', detail: '500 GitHub stars, 12 external contributors', validator: 'GitHub Analysis', confidence: 78 },
        { type: 'Community', detail: 'Front page Hacker News — 280 points', validator: 'HN API', confidence: 85 },
      ],
      relatedClaims: ['Product-Market Fit'],
      contradictions: [
        { detail: 'No production deployments confirmed yet', severity: 'medium' }
      ],
    },
  ],
  'abrez-khan': [
    {
      id: 'e7',
      claim: 'Exceptional Technical Talent',
      confidence: 91,
      status: 'Validated',
      summary: 'Competition wins and rapid repository growth indicate strong technical ability.',
      sources: [
        { type: 'Competition', detail: 'HackMIT 2025 Grand Prize Winner', validator: 'Event Records', confidence: 99 },
        { type: 'GitHub', detail: '340 stars in 48 hours post-demo', validator: 'GitHub Analysis', confidence: 94 },
        { type: 'Research', detail: 'NeurIPS paper accepted on code migration', validator: 'Publication Verification', confidence: 97 },
      ],
      relatedClaims: ['Execution Speed'],
      contradictions: [
        { detail: 'First-time founder — no prior startup experience', severity: 'low' }
      ],
    },
  ],
};

export function getEvidenceForFounder(founderId) {
  return evidence[founderId] || [];
}
