# Implementing Hermes — Lowest-Friction Path

The core decision that removes the most risk: **don't use an agent framework at all.** No LangChain, no agent SDK, no orchestration library. Just the raw Anthropic API (`@anthropic-ai/sdk`) with tool-use, called directly from your Electron main process, with a manual tool loop you write yourself in ~40 lines. This is the version with the fewest things that can break, the easiest to debug live, and the easiest to explain if a judge asks "how does this actually work."

Frameworks add a layer of abstraction that's more to learn, more that can silently misbehave, and harder to fix under time pressure. Raw API calls mean every request/response is something you can `console.log` and read directly.

---

## 1. Where Hermes lives

Everything runs in your **Electron main process** (Node), never in the renderer (React). The renderer never sees the API key and never talks to Anthropic directly — it only calls IPC methods that your main process exposes. This is also just correct security practice: an API key sitting in frontend JS is trivially extractable.

```
your-app/
  main.js              ← Electron entry point
  preload.js            ← already exists, exposes window.vcBrainAPI
  backend/
    hermes.js           ← the agent loop (new)
    tools.js            ← the 6 tool schemas + implementations (from earlier doc)
    dataset.json         ← the seed founders (from earlier doc)
    system-prompt.js     ← the Hermes system prompt (next thing to write)
```

---

## 2. Install the one dependency you need

```bash
npm install @anthropic-ai/sdk
```

That's it. No other packages required for the agent itself.

---

## 3. The entire agent loop (`backend/hermes.js`)

```javascript
const Anthropic = require('@anthropic-ai/sdk');
const { TOOL_SCHEMAS, TOOL_IMPLEMENTATIONS } = require('./tools');
const { HERMES_SYSTEM_PROMPT } = require('./system-prompt');

const client = new Anthropic({ apiKey: process.env.ANTHROPIC_API_KEY });

const MAX_TOOL_ROUNDS = 6; // safety cap so it can never hang live

async function runHermes(userMessage) {
  const messages = [{ role: 'user', content: userMessage }];

  for (let round = 0; round < MAX_TOOL_ROUNDS; round++) {
    const response = await client.messages.create({
      model: 'claude-sonnet-4-6',
      max_tokens: 2000,
      system: HERMES_SYSTEM_PROMPT,
      tools: TOOL_SCHEMAS,
      messages,
    });

    const toolUseBlocks = response.content.filter(b => b.type === 'tool_use');

    if (toolUseBlocks.length === 0) {
      // Hermes is done — extract final text/structured answer
      const textBlock = response.content.find(b => b.type === 'text');
      return textBlock ? textBlock.text : null;
    }

    // Run every tool call, feed results back, loop again
    messages.push({ role: 'assistant', content: response.content });

    const toolResults = await Promise.all(
      toolUseBlocks.map(async (block) => {
        const fn = TOOL_IMPLEMENTATIONS[block.name];
        let result;
        try {
          result = fn ? await fn(block.input) : { error: `unknown tool ${block.name}` };
        } catch (err) {
          result = { error: err.message };
        }
        return {
          type: 'tool_result',
          tool_use_id: block.id,
          content: JSON.stringify(result),
        };
      })
    );

    messages.push({ role: 'user', content: toolResults });
  }

  return null; // hit the round cap — handle gracefully in the caller
}

module.exports = { runHermes };
```

This is genuinely the whole agent. No hidden magic — a loop that calls the API, checks if it asked for tools, runs them, feeds results back, repeats until it stops asking.

---

## 4. Wiring it to Electron (`main.js`)

```javascript
const { ipcMain } = require('electron');
const { runHermes } = require('./backend/hermes');

ipcMain.handle('score-application', async (event, founderId) => {
  const prompt = `Score the application for founder_id "${founderId}" against the current fund thesis. Return your full structured output as specified in your instructions.`;
  const result = await runHermes(prompt);
  return result;
});

ipcMain.handle('run-query', async (event, queryText) => {
  const prompt = `An investor is searching with this natural-language query: "${queryText}". List all founders, then return the ones that match, ranked, with a one-line reason each.`;
  const result = await runHermes(prompt);
  return result;
});

ipcMain.handle('get-pipeline', async () => {
  const prompt = `Return a summary of every founder currently in the pipeline, including status and current stage, for the dashboard view.`;
  const result = await runHermes(prompt);
  return result;
});
```

## 5. Wiring it to React (`preload.js` + component)

`preload.js` (likely already close to this if the UI is done):
```javascript
const { contextBridge, ipcRenderer } = require('electron');

contextBridge.exposeInMainWorld('vcBrainAPI', {
  scoreApplication: (founderId) => ipcRenderer.invoke('score-application', founderId),
  runQuery: (queryText) => ipcRenderer.invoke('run-query', queryText),
  getPipeline: () => ipcRenderer.invoke('get-pipeline'),
});
```

React component:
```javascript
const result = await window.vcBrainAPI.scoreApplication('f001');
const parsed = JSON.parse(result); // if you're using structured JSON output
setDossierData(parsed);
```

---

## 6. Getting structured JSON output reliably

Two options, pick based on friction tolerance:

**Option A (lowest friction): instruct it in the prompt.** Add to your system prompt: *"Always respond with a single valid JSON object matching this exact shape, and nothing else — no markdown fences, no commentary."* Then in your loop, when there are no more tool calls, `JSON.parse()` the text block directly (wrap in try/catch, strip ```json fences if present as a fallback).

**Option B (more reliable, slightly more setup): use a tool as the final answer.** Define a seventh "tool" like `submit_evaluation` whose input_schema *is* your structured output shape, and instruct Hermes to call it as its final action instead of writing plain text. Your loop then checks for this specific tool name and returns its `input` directly — guaranteed valid JSON, no parsing needed.

For a hackathon under time pressure, start with **Option A**. It's less code. Only move to Option B if you find Hermes occasionally wrapping output in prose or fences despite instructions (common enough that it's worth knowing the fallback exists).

---

## 7. API key handling (keep this simple too)

```bash
# .env file in project root, never committed
ANTHROPIC_API_KEY=sk-ant-...
```

```javascript
// top of main.js
require('dotenv').config();
```

```bash
npm install dotenv
```

That's the entire key management story. No secrets manager, no vault — this is a hackathon demo running on your own machine.

---

## 8. Test it completely outside Electron first

Before wiring any of this to the UI, write one throwaway script and run it from the terminal:

```javascript
// test-hermes.js
require('dotenv').config();
const { runHermes } = require('./backend/hermes');

runHermes('Score founder_id "f001" against the current fund thesis.')
  .then(result => console.log(result))
  .catch(err => console.error(err));
```

```bash
node test-hermes.js
```

This removes Electron, IPC, and React entirely from your debugging loop while you're getting the system prompt and tool calls right — which is where almost all your iteration time will actually go. Only move to wiring the UI once this script reliably returns good structured output for all 5 founders and a couple of test queries.

---

## 9. What this deliberately skips (and why that's fine)

- **No streaming** — request/response is simpler to reason about and debug; only add streaming later if the UI needs a typing effect, and even then it's cosmetic, not architectural.
- **No agent framework** (LangChain, CrewAI, Agent SDK, etc.) — one fewer dependency to configure correctly under time pressure, one fewer place for version mismatches or unfamiliar abstractions to eat your evening.
- **No conversation persistence across app restarts** — each `runHermes()` call starts fresh; you don't need chat history for this use case since every action (score, query, pipeline view) is a self-contained request.
- **No retry/backoff logic** — for a demo on a hackathon budget, a failed call can just surface an error in the UI; building resilience infrastructure isn't worth the time here.

---

## 10. Order of operations to actually build this

1. Write `system-prompt.js` and `tools.js` (dataset already spec'd)
2. Write `hermes.js` exactly as above
3. Run `test-hermes.js` from the terminal against 2-3 founders until output is reliable
4. Only then wire `main.js` + `preload.js` + the React call sites
5. Test the full click-through in the actual app last, once the agent logic is already proven to work standalone
