const dataset = require('./dataset');

const TOOL_SCHEMAS = [
  {
    type: 'function',
    function: {
      name: 'get_founder_dossier',
      description: 'Retrieve the complete stored profile for a single founder, including their pitch deck text, all collected signals with source and confidence tags, their founder score and full score history across past ventures, known data gaps, and pipeline timestamps. Use this before scoring any founder or writing any memo.',
      parameters: {
        type: 'object',
        properties: {
          founder_id: { type: 'string', description: 'The unique identifier of the founder' }
        },
        required: ['founder_id']
      }
    }
  },
  {
    type: 'function',
    function: {
      name: 'list_founders',
      description: 'Retrieve a lightweight list of all founders currently in the system, including their id, name, company, status, and a short signal summary. Use this when answering a natural-language query that needs to rank, filter, or compare across multiple founders, or when populating a pipeline view.',
      parameters: {
        type: 'object',
        properties: {
          status_filter: { type: 'string', enum: ['all', 'inbound', 'outbound_discovered'], description: 'Filter by status' }
        },
        required: ['status_filter']
      }
    }
  },
  {
    type: 'function',
    function: {
      name: 'get_fund_thesis',
      description: 'Retrieve the investor\'s currently configured fund thesis: target sectors, stage, geography, check size, ownership targets, and risk appetite. Always call this before running the Thesis Engine filter on a founder.',
      parameters: {
        type: 'object',
        properties: {},
        required: []
      }
    }
  },
  {
    type: 'function',
    function: {
      name: 'get_outbound_signal',
      description: 'Retrieve the specific discovery narrative explaining why an outbound founder was proactively surfaced before they applied. Only returns data for founders with status \'outbound_discovered\'; returns null otherwise.',
      parameters: {
        type: 'object',
        properties: {
          founder_id: { type: 'string', description: 'The unique identifier of the founder' }
        },
        required: ['founder_id']
      }
    }
  },
  {
    type: 'function',
    function: {
      name: 'check_claim_evidence',
      description: 'Cross-reference a specific claim made in a founder\'s pitch deck against that founder\'s collected signals to determine whether it is corroborated, contradicted, or unverifiable. Use this once per material claim before assigning a Trust Score.',
      parameters: {
        type: 'object',
        properties: {
          founder_id: { type: 'string', description: 'The unique identifier of the founder' },
          claim_text: { type: 'string', description: 'The claim text to verify' }
        },
        required: ['founder_id', 'claim_text']
      }
    }
  },
  {
    type: 'function',
    function: {
      name: 'log_pipeline_event',
      description: 'Record that a founder has moved to a new pipeline stage with the current timestamp.',
      parameters: {
        type: 'object',
        properties: {
          founder_id: { type: 'string', description: 'The unique identifier of the founder' },
          stage: { type: 'string', enum: ['screened', 'diligence_started', 'decision_made'], description: 'The stage to log' }
        },
        required: ['founder_id', 'stage']
      }
    }
  }
];

const TOOL_IMPLEMENTATIONS = {
  get_founder_dossier: async (args) => {
    const founder = dataset.getFounderById(args.founder_id);
    if (!founder) return { error: 'Founder not found' };
    
    // Attach signals to dossier using the frontend loader if possible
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
    
    const founderSignals = signalsData[args.founder_id] || [];
    return { ...founder, signals: founderSignals };
  },
  list_founders: async (args) => {
    return dataset.listFounders(args.status_filter);
  },
  get_fund_thesis: async () => {
    return dataset.getFundThesis();
  },
  get_outbound_signal: async (args) => {
    return dataset.getOutboundSignal(args.founder_id);
  },
  check_claim_evidence: async (args) => {
    return dataset.checkClaimEvidence(args);
  },
  log_pipeline_event: async (args) => {
    return dataset.logPipelineEvent(args);
  }
};

module.exports = {
  TOOL_SCHEMAS,
  TOOL_IMPLEMENTATIONS
};
