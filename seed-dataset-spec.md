# VC Brain — Seed Dataset Specification

This is the full context needed to write the 3–5 founder dossiers that power the entire demo. Every field here maps back to a specific requirement in the challenge brief — this doc exists so nothing gets missed while writing the actual content.

---

## 1. Why this dataset shape, and what it has to prove

The dataset **is** your Ingestion Layer and Memory Layer output — pre-computed rather than live-scraped, but it has to visibly demonstrate:

- Smart sourcing (inbound *and* outbound)
- Deduplication and source-tagging
- A persistent Founder Score that survives across ventures
- Momentum/trend over time, not a static snapshot
- The cold-start case handled explicitly, not ignored
- Enough variety that Multi-Attribute Reasoning queries return different, sensible results
- Enough evidence gaps that Trust Scores and memo gap-flagging have something real to flag

Each founder in the set is doing **specific evaluative work** — don't make them generic. The table below assigns each founder a job.

---

## 2. The founder roster (5 recommended, 3 minimum)

| # | Archetype | Status | Job it does in the demo |
|---|---|---|---|
| 1 | **Cold-start founder** | inbound | Proves the system doesn't just reward network/pedigree. Near-empty signal set. |
| 2 | **Outbound-discovered founder** | outbound_discovered | Proves the sourcing/activation flow works end-to-end. |
| 3 | **Repeat founder (multi-venture)** | inbound | Proves the Founder Score persists and compounds across companies. |
| 4 | **Dedup/multi-source founder** | inbound | Proves ingestion merges overlapping signals into one entity. |
| 5 | **Contradiction/red-flag founder** | inbound | Proves the Adversarial Validator and Trust Score actually catch something. |

If you only have time for 3, keep #1, #2, and #5 — those map to the three things the FAQ calls out by name as differentiators (cold-start, outbound sourcing, trust/validation).

---

## 3. Full schema (per founder)

```json
{
  "founder_id": "f001",
  "founder_name": "...",
  "company_name": "...",
  "status": "inbound" | "outbound_discovered",
  "applied_at": "ISO timestamp",

  "deck_text": "Flattened markdown-style text as if extracted by the PDF MCP. Include: problem, product, market claim, traction claim, team background, ask. Deliberately vary how complete this is per founder.",

  "signals": [
    {
      "source": "pitch_deck" | "github" | "exa_search" | "firecrawl_linkedin" | "firecrawl_twitter" | "hackernews" | "arxiv" | "accelerator_cohort",
      "content": "Short factual summary of what this source 'found'",
      "collected_at": "ISO timestamp",
      "confidence": "high" | "medium" | "low"
    }
  ],

  "dedup_note": "null, or a sentence describing which two signals were merged and why (only populate for founder #4)",

  "founder_score_history": [
    { "date": "...", "score": 0-100, "context": "e.g. 'Shipped v1 of previous startup, 40 users'", "venture": "company name at the time" }
  ],
  "founder_score_current": 0-100,

  "discovery_narrative": "null, or — for outbound founder only — the story of how/why this person was surfaced before applying (specific signal + why it crossed the conviction threshold)",

  "pipeline_timestamps": {
    "signal_detected": "ISO timestamp",
    "screened": "ISO timestamp",
    "diligence_started": "ISO timestamp",
    "decision_made": "ISO timestamp or null if still in progress"
  },

  "known_gaps": [
    "Cap table: not disclosed",
    "Customer references: unavailable at this stage"
  ],

  "planted_contradiction": "null, or — for founder #5 only — a specific claim in deck_text that conflicts with a signal (e.g. deck says '50K MAU', GitHub/Firecrawl signal suggests a much smaller/newer footprint)"
}
```

---

## 4. Per-founder content briefs

### Founder #1 — Cold-start
- `signals`: 0–1 entries max, low confidence, maybe just a LinkedIn stub with almost nothing on it.
- `deck_text`: solid and complete — this founder's *only* real evidence is the deck itself and their application answers. Give them a genuinely good idea and clear problem/product section so the Idea-vs-Market axis has something to work with even though Founder axis data is thin.
- `founder_score_history`: single entry, `founder_score_current` should be marked with an explicit "low confidence" flag alongside the number, not just a low number — this is the detail that answers FAQ Q10 directly.
- `known_gaps`: several — team pedigree, prior track record, cap table.

### Founder #2 — Outbound-discovered
- `status`: `outbound_discovered`.
- `discovery_narrative`: be specific — name the exact trigger (e.g. "starred/forked repo activity across 3 AI infra projects, plus a top-3 finish at an MIT hackathon two months prior, with zero prior VC contact"). This sentence is what you'll say out loud in the demo.
- `signals`: GitHub signal should be rich (commit frequency, repo stars, languages), plus one hackathon/accelerator signal.
- `pipeline_timestamps.signal_detected` should predate `applied_at` — show the gap, since that's literally the point of outbound (surfaced *before* they applied).
- Include a `discovery_narrative`-adjacent field or a separate note showing the cold outreach message that "triggered" the application (useful if you also want a live Hermes call drafting outreach).

### Founder #3 — Repeat founder
- `founder_score_history`: 3+ entries spanning two different `venture` names — e.g. first venture shut down but shipped something and had users; second venture (current one) starts already elevated.
- Deck for the *current* venture should reference the prior company briefly ("previously founded X, acquired/shut down in Y").
- This is the founder to point at when demoing that the score "persists across applications and never resets."

### Founder #4 — Dedup/multi-source
- `signals`: include two entries that clearly describe the *same* underlying event from two sources — e.g. a GitHub repo README mentions a hackathon, and a separate Exa search result surfaces that same hackathon's winner list with this founder's name on it.
- `dedup_note`: explicitly written out, e.g. `"Merged: GitHub repo signal and Exa hackathon-winner signal both reference '[Hackathon Name] 2025' — treated as one corroborating event rather than two separate signals."`
- This is your literal proof-point for "deduplicated, enriched, tagged by source."

### Founder #5 — Contradiction/red flag
- `deck_text`: include one specific, checkable quantitative claim (e.g. "50,000 monthly active users" or "$80K MRR").
- `signals`: include one signal that quietly conflicts with it (e.g. a Firecrawl/social signal suggesting the product only launched 6 weeks ago, or a GitHub signal showing the repo is brand new/low commit count).
- `planted_contradiction`: state the conflict explicitly here so you can verify Hermes' Validator actually catches it during testing — this is your safety net if the live reasoning call doesn't flag it on its own.
- This founder is what you point to when demoing the Trust Score / Adversarial Validator / contradiction-flagging.

---

## 5. Fund thesis config (separate from founder data, but required)

This isn't part of the founder dataset but must exist alongside it — it's what the Thesis Engine filters against, and it should be editable in the UI, not hardcoded into the prompt.

```json
{
  "sectors": ["AI infrastructure", "developer tools", "..."],
  "stage": "Pre-seed / Seed",
  "geography": ["North America", "Europe", "..."],
  "check_size": "$50K–$150K",
  "ownership_target": "5-10%",
  "risk_appetite": "high" // since this is a fund built for exactly this kind of founder
}
```

Make sure at least one of your 5 founders would **fail** this filter if the investor tightens the thesis (e.g. wrong geography or stage) — this lets you demo the fast-pass rejection path live, which is an explicit MVP requirement (#4, Screen step) that's easy to forget to actually exercise in the demo.

---

## 6. Cross-cutting checklist before you call the dataset "done"

- [ ] At least one founder has near-empty signals (cold-start)
- [ ] At least one founder has `status: outbound_discovered` with a `discovery_narrative` and pre-`applied_at` `signal_detected` timestamp
- [ ] At least one founder has 2+ `founder_score_history` entries across different `venture` names
- [ ] At least one founder has a `dedup_note` describing a real merge
- [ ] At least one founder has a `planted_contradiction` your Trust Score logic can catch
- [ ] Every founder has at least one entry in `known_gaps` (nobody's data is ever "complete" — this is what makes the memo's honesty-over-polish requirement visible)
- [ ] Every signal has a `source` and `confidence` — no untagged data
- [ ] At least one founder would fail the fund thesis as configured, to demo the rejection path
- [ ] Deck texts are varied in completeness/quality so the 3-axis scores actually differ meaningfully across founders (avoid every founder scoring 7/10 on everything — flat results look fake)

---

## 7. What NOT to overbuild here

- No need for real PDF files — `deck_text` as plain markdown/text is enough; you're allowed to skip the PDF MCP entirely and just write the extracted text directly.
- No need for a real SQLite file unless you want it for demo credibility — a single JSON file the backend reads at startup is functionally identical for a 24-hour demo.
- Don't write more than 5 founders — variety matters more than volume, and the brief explicitly says dataset size doesn't matter, ingestion quality does.
