# VC Brain — Tool Functions & Schema Specification

This defines every tool Hermes needs, what each one actually does behind the scenes (against your static seed dataset), the exact schema to register with the API, and how they get invoked from Electron. This is the "Super MCP," reduced to its honest final form: a handful of functions and one dispatcher.

---

## 1. Design principles for this layer

- **Hermes should never know the data is static.** Tool descriptions are written as if they hit live sources. The implementation behind each one is a lookup — that gap is invisible to the model and to anyone watching the demo.
- **Each tool does one job.** Don't build a mega-tool that returns everything — Hermes deciding *which* tool to call, and *when*, is itself part of what makes the reasoning look agentic rather than scripted.
- **Every tool call and result should be logged**, even though the data is fake — this log is what feeds your "real-time agentic updates" UI and your Agentic Traceability stretch goal. A tool call that isn't logged is a missed opportunity for both.
- **Keep parameters minimal and typed.** The model is more reliable calling tools with 1-2 required params than ones with many optional fields.

---

## 2. The tool list

| Tool name | Purpose | Maps to brief requirement |
|---|---|---|
| `get_founder_dossier` | Fetch everything known about one founder | Memory Layer / context hydration |
| `list_founders` | Fetch all founders, optionally filtered by status | Multi-Attribute Reasoning, dashboard population |
| `get_fund_thesis` | Fetch the investor's current configured thesis | Thesis Engine |
| `get_outbound_signal` | Fetch the discovery narrative for an outbound founder | Outbound: Founder Identification |
| `check_claim_evidence` | Cross-reference one specific claim against a founder's signals | Adversarial Validator / Trust Score |
| `log_pipeline_event` | Record a stage transition (screened, diligence started, etc.) | Investment Utility instrumentation, traceability |

Six tools is enough. Resist adding more — each additional tool is another thing that can fail to be called correctly under demo pressure.

---

## 3. Full schemas (Anthropic tool-use format)

Register these exactly as you would real MCP tool definitions.

### `get_founder_dossier`
```json
{
  "name": "get_founder_dossier",
  "description": "Retrieve the complete stored profile for a single founder, including their pitch deck text, all collected signals (GitHub, social, hackathon, etc.) with source and confidence tags, their founder score and full score history across past ventures, known data gaps, and pipeline timestamps. Use this before scoring any founder or writing any memo.",
  "input_schema": {
    "type": "object",
    "properties": {
      "founder_id": {
        "type": "string",
        "description": "The unique identifier of the founder, e.g. 'f001'"
      }
    },
    "required": ["founder_id"]
  }
}
```

### `list_founders`
```json
{
  "name": "list_founders",
  "description": "Retrieve a lightweight list of all founders currently in the system, including their id, name, company, status (inbound or outbound_discovered), and a short signal summary. Use this when answering a natural-language query that needs to rank, filter, or compare across multiple founders, or when populating a pipeline view.",
  "input_schema": {
    "type": "object",
    "properties": {
      "status_filter": {
        "type": "string",
        "enum": ["all", "inbound", "outbound_discovered"],
        "description": "Optionally restrict the list to one sourcing status. Defaults to 'all'."
      }
    },
    "required": []
  }
}
```

### `get_fund_thesis`
```json
{
  "name": "get_fund_thesis",
  "description": "Retrieve the investor's currently configured fund thesis: target sectors, stage, geography, check size, ownership targets, and risk appetite. Always call this before running the Thesis Engine filter on a founder, since the investor may have changed these settings.",
  "input_schema": {
    "type": "object",
    "properties": {},
    "required": []
  }
}
```

### `get_outbound_signal`
```json
{
  "name": "get_outbound_signal",
  "description": "Retrieve the specific discovery narrative explaining why an outbound founder was proactively surfaced before they applied — the exact signal or combination of signals that crossed the conviction threshold. Only returns data for founders with status 'outbound_discovered'; returns null otherwise.",
  "input_schema": {
    "type": "object",
    "properties": {
      "founder_id": { "type": "string" }
    },
    "required": ["founder_id"]
  }
}
```

### `check_claim_evidence`
```json
{
  "name": "check_claim_evidence",
  "description": "Cross-reference a specific claim made in a founder's pitch deck (e.g. a traction number, user count, revenue figure, or team background claim) against that founder's collected signals to determine whether it is corroborated, contradicted, or unverifiable. Use this once per material claim before assigning a Trust Score or writing the memo's traction/team sections.",
  "input_schema": {
    "type": "object",
    "properties": {
      "founder_id": { "type": "string" },
      "claim_text": {
        "type": "string",
        "description": "The specific claim to check, quoted or closely paraphrased from the deck, e.g. '50,000 monthly active users'"
      }
    },
    "required": ["founder_id", "claim_text"]
  }
}
```

### `log_pipeline_event`
```json
{
  "name": "log_pipeline_event",
  "description": "Record that a founder has moved to a new pipeline stage (screened, diligence_started, decision_made) with the current timestamp. Call this immediately after completing the corresponding step, so the system can display and measure time-to-decision.",
  "input_schema": {
    "type": "object",
    "properties": {
      "founder_id": { "type": "string" },
      "stage": {
        "type": "string",
        "enum": ["screened", "diligence_started", "decision_made"]
      }
    },
    "required": ["founder_id", "stage"]
  }
}
```

---

## 4. What each function does behind the schema (implementation notes)

All of these are plain Node functions living in your Electron main process or a small backend module. None require a network call.

**`get_founder_dossier(founder_id)`**
- `dataset.find(f => f.founder_id === founder_id)`
- Return the full object as defined in the seed dataset spec.
- If not found, return a clear `{ error: "founder not found" }` rather than `null` or throwing — the model handles explicit errors far better than empty results.

**`list_founders(status_filter)`**
- Map over the dataset, return `{ founder_id, founder_name, company_name, status, signal_summary }` for each (don't return full dossiers here — keep it light so multi-founder queries don't blow up context).
- Filter by `status` if provided and not `"all"`.

**`get_fund_thesis()`**
- Read from whatever config object the investor's settings form in the UI last wrote to (in-memory state or a small JSON file the frontend updates via IPC).
- This is the one "tool" that reflects live user input rather than static seed data — make sure it's wired to actually update when the investor changes the form, or the Thesis Engine demo moment won't work.

**`get_outbound_signal(founder_id)`**
- Look up the founder, return `discovery_narrative` if `status === "outbound_discovered"`, else return `{ result: null, note: "no outbound discovery record — this founder applied inbound" }`.

**`check_claim_evidence(founder_id, claim_text)`**
- This is the only "smart" function in the layer. Simplest honest version: don't try to do real semantic matching in code — just return the founder's full `signals` array (with the `planted_contradiction` field if present) and let Hermes itself reason about whether the claim holds up. The function's job is retrieval, not judgment; judgment stays with the agent.
- This keeps the "validator" logic inside the LLM reasoning (which is real and inspectable) rather than in brittle string-matching code (which would be fake intelligence dressed up as a function).

**`log_pipeline_event(founder_id, stage)`**
- Append `{ stage, timestamp: now() }` to that founder's `pipeline_timestamps` in memory (or write to the JSON file if you want it to persist across app restarts — not necessary for a demo).
- Also push an event onto a small in-memory event log array — this is what your scripted "real-time updates" UI reads from to show live-feeling progress.

---

## 5. The dispatcher (wiring tool calls to functions)

One switch/map connecting tool name to function, called whenever Hermes' response includes a tool-use block:

```javascript
const TOOL_IMPLEMENTATIONS = {
  get_founder_dossier: ({ founder_id }) => getFounderDossier(founder_id),
  list_founders: ({ status_filter }) => listFounders(status_filter),
  get_fund_thesis: () => getFundThesis(),
  get_outbound_signal: ({ founder_id }) => getOutboundSignal(founder_id),
  check_claim_evidence: ({ founder_id, claim_text }) => checkClaimEvidence(founder_id, claim_text),
  log_pipeline_event: ({ founder_id, stage }) => logPipelineEvent(founder_id, stage),
};

async function handleToolCall(toolUseBlock) {
  const fn = TOOL_IMPLEMENTATIONS[toolUseBlock.name];
  if (!fn) return { error: `unknown tool: ${toolUseBlock.name}` };
  try {
    return await fn(toolUseBlock.input);
  } catch (err) {
    return { error: err.message };
  }
}
```

Standard multi-turn tool-use loop: send message with `tools` array → if response contains `tool_use` blocks, run each through `handleToolCall` → send results back as `tool_result` blocks in a follow-up message → repeat until Hermes returns a final text/structured response with no more tool calls.

---

## 6. Registering tools in the API call

```javascript
const response = await fetch("https://api.anthropic.com/v1/messages", {
  method: "POST",
  headers: { "Content-Type": "application/json" },
  body: JSON.stringify({
    model: "claude-sonnet-4-6",
    max_tokens: 2000,
    system: HERMES_SYSTEM_PROMPT,
    tools: [
      GET_FOUNDER_DOSSIER_SCHEMA,
      LIST_FOUNDERS_SCHEMA,
      GET_FUND_THESIS_SCHEMA,
      GET_OUTBOUND_SIGNAL_SCHEMA,
      CHECK_CLAIM_EVIDENCE_SCHEMA,
      LOG_PIPELINE_EVENT_SCHEMA,
    ],
    messages: conversationHistory,
  }),
});
```

Keep all six schemas as separate exported constants in one `tools.js` file — makes it trivial to add/remove one without touching the call site.

---

## 7. Mapping tool usage to each demo flow

**Scoring an inbound application:**
`get_fund_thesis` → `get_founder_dossier` → (thesis check happens in reasoning) → `check_claim_evidence` (once per material claim) → `log_pipeline_event("screened")` → ... → `log_pipeline_event("decision_made")`

**Natural-language query:**
`list_founders` → Hermes reasons over the lightweight list directly (no need to call `get_founder_dossier` for every match unless it needs deep detail to break a tie)

**Outbound discovery demo beat:**
`get_outbound_signal` called explicitly, its result narrated in the UI before the founder "converges" into the same scoring flow as inbound

**Trust Score / contradiction founder:**
`check_claim_evidence` called on the specific planted claim — verify during testing that Hermes actually calls this tool and correctly flags the contradiction; if it doesn't call it reliably, strengthen the system prompt instruction ("you must call check_claim_evidence for every quantitative claim before scoring")

---

## 8. Failure modes to test for before the demo

- **Founder ID typos/mismatches** between what the UI sends and what's in the dataset — validate this wiring early, it's the most likely silent failure.
- **Hermes skipping tool calls** and just answering from its own assumptions — mitigate with an explicit system prompt line: "You must call get_founder_dossier before making any claim about a founder. Never invent founder details."
- **Multi-turn loop not terminating** — cap it (e.g. max 6 tool-call rounds) and fall back to whatever partial answer exists if it's hit, so the app never hangs live in front of judges.
- **`get_fund_thesis` not reflecting a live UI edit** — test this specifically, since it's your one tool touching real (non-seed) state, and it's exactly the thing a judge will tweak to see if anything changes.

---

## 9. What NOT to build here

- No need for real MCP server processes, stdio piping, or child-process spawning — these are in-process function calls.
- No need for a vector DB or embedding search for `list_founders` — five founders fit fine in a single context window, so let Hermes reason over the full list directly rather than building retrieval infrastructure you don't need.
- No need for `check_claim_evidence` to do its own NLP/matching — keep the judgment in Hermes' reasoning, keep the function as dumb retrieval.
