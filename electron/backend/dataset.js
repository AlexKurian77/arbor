const founders = [
  {
    id: 'sarah-chen',
    name: 'Sarah Chen',
    avatar: null,
    company: 'NeuralFlow',
    role: 'CEO & Co-Founder',
    founderScore: 92,
    marketScore: 74,
    ideaScore: 88,
    trustScore: 93,
    momentum: 12,
    recommendation: 'Invest',
    status: 'High Conviction',
    trend: 'up',
    lastUpdated: '12 mins ago',
    location: 'San Francisco, CA',
    linkedIn: 'linkedin.com/in/sarahchen',
    previousCompanies: ['Google DeepMind', 'Stanford AI Lab'],
    education: 'PhD Computer Science, Stanford',
    sector: 'AI Infrastructure',
    stage: 'Seed',
    bio: 'Former Google DeepMind researcher building next-gen inference optimization for LLMs. 3 published papers at NeurIPS, 2 patents pending.',
    sourcingStatus: 'inbound',
    founder_score_history: [
      { date: '2023-03-15', score: 68, context: 'Founded InferLab — ML inference library, gained 400 GitHub stars but pivoted after 8 months', venture: 'InferLab' },
      { date: '2024-01-10', score: 78, context: 'Joined Google DeepMind, published 2 papers on inference optimization', venture: 'Google DeepMind (employment)' },
      { date: '2024-11-01', score: 85, context: 'Left DeepMind to found NeuralFlow, combining InferLab learnings with DeepMind research', venture: 'NeuralFlow' },
      { date: '2025-07-15', score: 92, context: 'NeuralFlow beta shipped, NeurIPS spotlight, HackMIT win, 2400 GitHub stars', venture: 'NeuralFlow' }
    ],
    deck_text: 'Problem: LLM inference costs account for 60-80% of production AI expenses, making large-scale deployments financially unviable for many enterprises. Existing solutions require manual optimization and hardware-specific tuning.\\n\\nProduct: NeuralFlow is a dynamic scheduling and model partitioning engine that distributes inference workloads across heterogeneous hardware automatically, reducing latency by 40% and costs by up to 60%.\\n\\nMarket: The LLM inference market is projected to reach $12B by 2027, driven by the shift from training to production deployment of generative AI models.\\n\\nTraction: 2,400 GitHub stars, 47 external contributors, beta waitlist of 1,200 developers, #3 Product of the Day on Product Hunt, closed $200K angel round.\\n\\nTeam: Sarah Chen (CEO, ex-DeepMind researcher, 3 NeurIPS papers, PhD Stanford). Looking to hire a founding engineer.\\n\\nAsk: Raising $100K seed at a $5M valuation to fund the next 18 months of development and go-to-market.',
    known_gaps: ['No paying customers yet — all free tier', 'First-time CEO — no management experience', 'CUDA dependency limits cloud portability'],
    planted_contradiction: null,
    discovery_narrative: null,
    dedup_note: null,
    pipeline_timestamps: { signal_detected: '2025-04-10T00:00:00Z', screened: '2025-05-20T00:00:00Z', diligence_started: '2025-06-15T00:00:00Z', decision_made: null }
  },
  {
    id: 'marcus-rivera',
    name: 'Marcus Rivera',
    avatar: null,
    company: 'StackLayer',
    role: 'Founder & CTO',
    founderScore: 81,
    marketScore: 90,
    ideaScore: 76,
    trustScore: 82,
    momentum: 5,
    recommendation: 'Monitor',
    status: 'Evaluating',
    trend: 'up',
    lastUpdated: '2 hours ago',
    location: 'Austin, TX',
    linkedIn: 'linkedin.com/in/marcusrivera',
    previousCompanies: ['Stripe', 'Plaid'],
    education: 'MS Computer Science, MIT',
    sector: 'Developer Tools',
    stage: 'Pre-Seed',
    bio: 'Ex-Stripe engineer building composable infrastructure APIs for fintech startups. Deep payments domain expertise.',
    sourcingStatus: 'inbound',
    deck_text: 'Problem: Fintech startups spend months rebuilding the same payment and compliance infrastructure.\\n\\nProduct: StackLayer provides composable infrastructure APIs that handle KYC, money movement, and ledgering out of the box.\\n\\nMarket: Fintech infrastructure is a massive, growing market as embedded finance expands.\\n\\nTraction: Early beta, 500 GitHub stars on open-source SDK.\\n\\nTeam: Marcus Rivera (CTO, ex-Stripe, ex-Plaid).\\n\\nAsk: $100K pre-seed.',
    founder_score_history: [
      { date: '2025-01-10', score: 81, context: 'Strong domain expertise from Stripe/Plaid', venture: 'StackLayer' }
    ],
    known_gaps: ['Needs a commercial co-founder', 'Pre-revenue'],
    planted_contradiction: null,
    discovery_narrative: null,
    dedup_note: null,
    pipeline_timestamps: { screened: '2025-07-01T00:00:00Z', diligence_started: null, decision_made: null }
  },
  {
    id: 'priya-patel',
    name: 'Priya Patel',
    avatar: null,
    company: 'Medi-AI',
    role: 'CEO',
    founderScore: 88,
    marketScore: 85,
    ideaScore: 91,
    trustScore: 89,
    momentum: -3,
    recommendation: 'Invest',
    status: 'High Conviction',
    trend: 'down',
    lastUpdated: '1 hour ago',
    location: 'Boston, MA',
    linkedIn: 'linkedin.com/in/priyapatel',
    previousCompanies: ['McKinsey', 'Harvard Medical School'],
    education: 'MD/MBA Harvard',
    sector: 'HealthTech',
    stage: 'Seed',
    bio: 'Harvard MD/MBA applying LLMs to radiology diagnostics. Led clinical AI research at Mass General.',
    sourcingStatus: 'inbound',
    deck_text: 'Problem: Radiologist shortages lead to delayed diagnoses and burnout.\\n\\nProduct: Medi-AI uses LLMs and computer vision to pre-screen and draft radiology reports, saving 40% of read time.\\n\\nMarket: $5B radiology software market.\\n\\nTraction: FDA pre-submission meeting completed, clinical validation study published in Nature Medicine showing 94% accuracy.\\n\\nTeam: Priya Patel (CEO, MD/MBA Harvard, Mass General research lead).\\n\\nAsk: Raising additional $100K for seed round extension.',
    founder_score_history: [
      { date: '2025-05-15', score: 88, context: 'Exceptional clinical background and research publications', venture: 'Medi-AI' }
    ],
    known_gaps: ['Regulatory timeline is uncertain', 'High cash burn anticipated'],
    planted_contradiction: null,
    discovery_narrative: null,
    dedup_note: null,
    pipeline_timestamps: { screened: '2025-06-01T00:00:00Z', diligence_started: '2025-06-20T00:00:00Z', decision_made: null }
  },
  {
    id: 'alex-kim',
    name: 'Alex Kim',
    avatar: null,
    company: 'VoxAPI',
    role: 'Co-Founder',
    founderScore: 75,
    marketScore: 68,
    ideaScore: 72,
    trustScore: 78,
    momentum: 8,
    recommendation: 'Monitor',
    status: 'Tracking',
    trend: 'up',
    lastUpdated: '5 hours ago',
    location: 'New York, NY',
    linkedIn: 'linkedin.com/in/alexkim',
    previousCompanies: ['Twilio', 'Amazon'],
    education: 'BS CS, Carnegie Mellon',
    sector: 'Voice AI',
    stage: 'Pre-Seed',
    bio: 'Building enterprise voice APIs with real-time translation. Ex-Twilio, shipped voice products to 10K+ developers.',
    sourcingStatus: 'inbound',
    deck_text: 'Problem: Building scalable voice AI applications is complex and requires stitching together multiple APIs for STT, LLM, and TTS.\\n\\nProduct: VoxAPI is a unified enterprise API for building conversational voice agents with sub-500ms latency and real-time translation.\\n\\nMarket: Voice AI API market is growing rapidly but highly competitive.\\n\\nTraction: Private beta with 50 developer teams, NPS of 72.\\n\\nTeam: Alex Kim (Co-Founder, ex-Twilio voice product lead).\\n\\nAsk: $100K pre-seed.',
    founder_score_history: [
      { date: '2025-06-15', score: 75, context: 'Strong product background, but highly competitive space', venture: 'VoxAPI' }
    ],
    known_gaps: ['Needs stronger differentiator vs established players', 'No clear go-to-market advantage'],
    planted_contradiction: null,
    discovery_narrative: null,
    dedup_note: null,
    pipeline_timestamps: { screened: '2025-07-10T00:00:00Z', diligence_started: null, decision_made: null }
  },
  {
    id: 'elena-volkov',
    name: 'Elena Volkov',
    avatar: null,
    company: 'SecureChain',
    role: 'Founder',
    founderScore: 70,
    marketScore: 62,
    ideaScore: 65,
    trustScore: 71,
    momentum: -7,
    recommendation: 'Pass',
    status: 'Passed',
    trend: 'down',
    lastUpdated: '1 day ago',
    location: 'Seattle, WA',
    linkedIn: 'linkedin.com/in/elenavolkov',
    previousCompanies: ['Microsoft', 'Cloudflare'],
    education: 'MS Cybersecurity, UW',
    sector: 'Cybersecurity',
    stage: 'Seed',
    bio: 'Building blockchain-based supply chain verification. Strong security background but market timing concerns.',
    sourcingStatus: 'inbound',
    deck_text: 'Problem: Supply chain verification is opaque and fraud-prone, costing global enterprises billions annually in lost goods and compliance fines.\\n\\nProduct: SecureChain is a blockchain-based supply chain verification platform that provides immutable, real-time tracking of physical goods from manufacturer to end customer.\\n\\nMarket: $5B supply chain security market.\\n\\nTraction: $80K MRR from 12 enterprise customers, 150% month-over-month growth.\\n\\nTeam: Elena Volkov (Founder, ex-Microsoft, ex-Cloudflare, MS Cybersecurity UW).\\n\\nAsk: Raising $100K seed at a $4M valuation.',
    founder_score_history: [
      { date: '2024-09-01', score: 75, context: 'Strong security background, blockchain expertise', venture: 'SecureChain' },
      { date: '2025-07-01', score: 70, context: 'Trust score dropped — revenue claims unverifiable, GitHub inactive', venture: 'SecureChain' }
    ],
    known_gaps: ['Revenue claims cannot be independently verified', 'No customer references provided', 'LinkedIn employment history has gaps', 'Cap table: not disclosed', 'No independent press or product reviews'],
    planted_contradiction: 'Deck claims "$80K MRR from 12 enterprise customers" but GitHub repository shows last commit was 45 days ago, LinkedIn employment history has a 6-month unexplained gap, and Firecrawl social signal shows the product only publicly launched 8 weeks ago — timeline is inconsistent with claimed enterprise traction.',
    discovery_narrative: null,
    dedup_note: null,
    pipeline_timestamps: { screened: '2025-05-15T00:00:00Z', diligence_started: '2025-06-01T00:00:00Z', decision_made: '2025-07-15T00:00:00Z' }
  },
  {
    id: 'david-okonkwo',
    name: 'David Okonkwo',
    avatar: null,
    company: 'FarmStack',
    role: 'CEO & Co-Founder',
    founderScore: 84,
    marketScore: 79,
    ideaScore: 82,
    trustScore: 87,
    momentum: 15,
    recommendation: 'Invest',
    status: 'Evaluating',
    trend: 'up',
    lastUpdated: '30 mins ago',
    location: 'Chicago, IL',
    linkedIn: 'linkedin.com/in/davidokonkwo',
    previousCompanies: ['John Deere', 'Climate Corp'],
    education: 'MS AgTech, UIUC',
    sector: 'AgTech',
    stage: 'Seed',
    bio: 'Precision agriculture platform using satellite imagery and ML. Deep domain expertise from Climate Corp acquisition team.',
    sourcingStatus: 'inbound',
    deck_text: 'Problem: Crop yield prediction is manual, expensive, and inaccurate, leading to massive inefficiencies in fertilizer use and harvest planning.\\n\\nProduct: FarmStack combines satellite imagery, on-ground sensors, and ML models to deliver precision agriculture recommendations directly to farm management software.\\n\\nMarket: $15B precision ag market by 2027.\\n\\nTraction: 3 paying pilot farms in Illinois, $15K MRR. Open-source AgriSat toolkit has 180 stars.\\n\\nTeam: David Okonkwo (CEO, ex-Climate Corp acquisition team, ex-John Deere, MS AgTech UIUC).\\n\\nAsk: Raising $100K seed.',
    founder_score_history: [
      { date: '2024-06-01', score: 72, context: 'Initial application — strong domain background, pre-product', venture: 'FarmStack' },
      { date: '2025-07-10', score: 84, context: 'First paying customers, open-source traction', venture: 'FarmStack' }
    ],
    known_gaps: ['Agricultural market is slow-moving', 'Seasonal revenue patterns', 'Limited engineering team for ML + hardware integration'],
    planted_contradiction: null,
    discovery_narrative: null,
    dedup_note: 'Merged: GitHub AgriSat repository README references "Climate Corp Alumni Hackathon 2024" as inspiration, and a separate Exa web search surfaced the Climate Corp Alumni Hackathon 2024 winner list with David Okonkwo\'s name — treated as one corroborating event rather than two separate signals.',
    pipeline_timestamps: { screened: '2025-06-10T00:00:00Z', diligence_started: '2025-07-05T00:00:00Z', decision_made: null }
  },
  {
    id: 'abrez-khan',
    name: 'Abrez Khan',
    avatar: null,
    company: 'CodeWeave',
    role: 'Founder & CEO',
    founderScore: 86,
    marketScore: 83,
    ideaScore: 80,
    trustScore: 90,
    momentum: 14,
    recommendation: 'Invest',
    status: 'High Conviction',
    trend: 'up',
    lastUpdated: '3 mins ago',
    location: 'Toronto, ON',
    linkedIn: 'linkedin.com/in/abrezkhan',
    previousCompanies: ['Shopify', 'Waterloo CS'],
    education: 'BS CS, University of Waterloo',
    sector: 'Developer Tools',
    stage: 'Pre-Seed',
    bio: 'Building AI-powered code migration tools. Won HackMIT 2025. Repository stars exploded. Paper accepted at NeurIPS.',
    sourcingStatus: 'outbound_discovered',
    deck_text: 'Problem: Legacy code migration (e.g., COBOL to Java/Python) costs enterprises $40B/year in manual consulting fees, with high failure rates and immense vendor lock-in.\\n\\nProduct: CodeWeave uses semantic program analysis and specialized LLMs for automated, provably correct code migration from legacy languages to modern stacks.\\n\\nMarket: $40B code migration market, highly fragmented with no dominant automated tooling.\\n\\nTraction: HackMIT demo showed 87% accuracy on COBOL→Python translation. Repo hit 500+ GitHub stars. NeurIPS paper accepted.\\n\\nTeam: Abrez Khan (Founder, University of Waterloo CS, ex-Shopify intern, 22 years old).\\n\\nAsk: Raising $100K pre-seed to finalize MVP and hire early engineers.',
    founder_score_history: [
      { date: '2025-07-01', score: 86, context: 'Outbound discovery — exceptional technical signals', venture: 'CodeWeave' }
    ],
    known_gaps: ['First-time founder — zero management experience', 'Pre-revenue, no customer validation', 'No co-founder', 'Cap table: not structured yet'],
    planted_contradiction: null,
    discovery_narrative: 'Surfaced through GitHub signal analysis: starred/forked 5 code migration repositories within 2 weeks, followed by a grand prize win at HackMIT 2025 building a COBOL-to-Python migration tool — all before any VC contact. System flagged conviction threshold crossed when NeurIPS paper acceptance corroborated the technical depth. Cold outreach email sent, triggering formal application 3 days later.',
    dedup_note: null,
    pipeline_timestamps: { signal_detected: '2025-06-22T00:00:00Z', screened: '2025-07-01T00:00:00Z', diligence_started: '2025-07-15T00:00:00Z', decision_made: null },
    applied_at: '2025-07-04T00:00:00Z'
  },
  {
    id: 'rachel-tanaka',
    name: 'Rachel Tanaka',
    avatar: null,
    company: 'EduLens',
    role: 'CEO',
    founderScore: 77,
    marketScore: 71,
    ideaScore: 74,
    trustScore: 80,
    momentum: 2,
    recommendation: 'Monitor',
    status: 'Tracking',
    trend: 'stable',
    lastUpdated: '8 hours ago',
    location: 'Los Angeles, CA',
    linkedIn: 'linkedin.com/in/racheltanaka',
    previousCompanies: ['Coursera', 'Khan Academy'],
    education: 'MS Education Technology, UCLA',
    sector: 'EdTech',
    stage: 'Pre-Seed',
    bio: 'Adaptive learning platform using LLMs for personalized curriculum. Former product lead at Coursera.',
    sourcingStatus: 'inbound',
    deck_text: 'Problem: The current education system fails to provide personalized learning at scale, leaving students behind and overburdening teachers.\\n\\nProduct: EduLens is an LLM-powered adaptive curriculum platform that dynamically adjusts lesson difficulty, pacing, and learning styles to match individual student needs.\\n\\nMarket: $150B global EdTech market, ripe for AI disruption.\\n\\nTraction: Currently running a pilot program with 3 LA-area schools, serving 200 students with early positive results and high engagement.\\n\\nTeam: Rachel Tanaka (CEO, former Coursera product lead, MS EdTech UCLA).\\n\\nAsk: Raising $100K pre-seed to fund 18-month runway to expand pilot programs and build out the core engineering team.',
    founder_score_history: [
      { date: '2025-06-01', score: 77, context: 'Initial application — limited external signals', venture: 'EduLens' }
    ],
    known_gaps: ['No prior founding experience', 'No technical co-founder identified', 'Cap table: not disclosed', 'Customer references: unavailable at pilot stage', 'Revenue model unvalidated'],
    planted_contradiction: null,
    discovery_narrative: null,
    dedup_note: null,
    pipeline_timestamps: { screened: '2025-06-25T00:00:00Z', diligence_started: null, decision_made: null }
  }
];

let fundThesis = {
  focus: 'AI Infrastructure',
  sectors: ['AI Infrastructure', 'Developer Tools', 'HealthTech'],
  geography: ['North America'],
  stage: 'Seed',
  checkSize: '$100K',
  checkSizeValue: 100000,
  ownershipTarget: '2-5%',
  ownershipMin: 2,
  ownershipMax: 5,
  riskAppetite: 'High',
  priorities: [
    'Technical founders with research background',
    'Open-source distribution strategy',
    'Large TAM with timing advantage',
    'Defensible technical moat',
  ],
  antiPatterns: [
    'Pure services business',
    'Crowded markets without differentiation',
    'Founders without domain expertise',
    'Capital-intensive hardware plays',
  ],
};

const eventLog = [];

function getFounderById(id) {
  return founders.find(f => f.id === id);
}

function listFounders(status_filter = 'all') {
  return founders
    .filter(f => status_filter === 'all' || f.sourcingStatus === status_filter)
    .map(f => ({
      id: f.id,
      name: f.name,
      company: f.company,
      status: f.status,
      signal_summary: f.bio
    }));
}

function getFundThesis() {
  return fundThesis;
}

function updateFundThesis(config) {
  fundThesis = { ...fundThesis, ...config };
}

function getOutboundSignal(founder_id) {
  const f = getFounderById(founder_id);
  if (f && f.sourcingStatus === 'outbound_discovered') {
    return { discovery_narrative: f.discovery_narrative };
  }
  return null;
}

function checkClaimEvidence({ founder_id, claim_text }) {
  const f = getFounderById(founder_id);
  if (!f) return { error: 'Founder not found' };
  
  let signalsData = {};
  try {
    const fs = require('fs');
    const path = require('path');
    const filePath = path.join(__dirname, '../../frontend/src/data/signals.js');
    let content = fs.readFileSync(filePath, 'utf8');
    content = content.replace(/export\s+const\s+(\w+)/g, 'exports.$1');
    content = content.replace(/export\s+function\s+(\w+)/g, 'exports.$1 = function $1');
    const m = new module.constructor();
    m.paths = module.paths;
    m._compile(content, filePath);
    signalsData = m.exports.signals || {};
  } catch(e) {}
  
  const signals = signalsData[founder_id] || [];
  
  return {
    founder_id,
    claim_text,
    signals,
    planted_contradiction: f.planted_contradiction
  };
}

function logPipelineEvent({ founder_id, stage }) {
  eventLog.push({
    founder_id,
    stage,
    timestamp: new Date().toISOString()
  });
  return { success: true };
}

function updateFounderData(founderId, newData) {
  const index = founders.findIndex(f => f.id === founderId);
  if (index !== -1) {
    founders[index] = { ...founders[index], ...newData, lastUpdated: 'Just now' };
    return { success: true, founder: founders[index] };
  }
  return { success: false, error: 'Founder not found' };
}

const systemLogs = [];

function logSystemEvent(type, message, details = null) {
  systemLogs.unshift({
    id: Date.now().toString() + Math.random().toString(36).substring(7),
    timestamp: new Date().toISOString(),
    type,
    message,
    details
  });
  // Keep memory footprint bounded
  if (systemLogs.length > 500) systemLogs.length = 500;
}

function getSystemLogs() {
  return systemLogs;
}

module.exports = {
  founders,
  getFounderById,
  listFounders,
  getFundThesis,
  updateFundThesis,
  getOutboundSignal,
  checkClaimEvidence,
  logPipelineEvent,
  updateFounderData,
  logSystemEvent,
  getSystemLogs
};
