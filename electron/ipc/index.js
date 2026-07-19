const { ipcMain } = require('electron');

function registerIpcHandlers() {
  // Test ping handler
  ipcMain.handle('system:ping', async () => {
    return 'pong';
  });

  // System info handler
  ipcMain.handle('system:getInfo', async () => {
    return {
      version: '1.0.0',
      platform: process.platform,
      arch: process.arch,
    };
  });

  const { founders, getFundThesis, updateFundThesis, updateFounderData, getSystemLogs } = require('../backend/dataset');
  const { runHermes } = require('../backend/hermes');
  const fs = require('fs');
  const path = require('path');
  
  function loadFrontendData(filename, exportName) {
    try {
      const filePath = path.join(__dirname, '../../frontend/src/data', filename);
      let content = fs.readFileSync(filePath, 'utf8');
      content = content.replace(/export\s+const\s+(\w+)/g, 'exports.$1');
      content = content.replace(/export\s+function\s+(\w+)/g, 'exports.$1 = function $1');
      const m = new module.constructor();
      m.paths = module.paths;
      m._compile(content, filePath);
      return m.exports[exportName] || m.exports;
    } catch (e) {
      console.error('Failed to load ' + filename, e);
      return null;
    }
  }

  // Data endpoints
  ipcMain.handle('system:logs', async () => getSystemLogs());
  ipcMain.handle('data:founders', async () => founders);
  ipcMain.handle('data:signals', async (e, id) => {
    const signals = loadFrontendData('signals.js', 'signals');
    return signals ? (signals[id] || []) : [];
  });
  ipcMain.handle('data:evidence', async (e, id) => {
    const evidence = loadFrontendData('evidence.js', 'evidence');
    return evidence ? (evidence[id] || []) : [];
  });
  ipcMain.handle('data:memos', async () => loadFrontendData('memos.js', 'memos'));
  ipcMain.handle('data:intelligence', async () => loadFrontendData('intelligence.js', 'intelligence'));
  ipcMain.handle('data:portfolio', async () => loadFrontendData('portfolio.js', 'portfolio'));
  ipcMain.handle('data:companies', async () => loadFrontendData('companies.js', 'companies'));

  // Thesis endpoints
  ipcMain.handle('thesis:get', async () => getFundThesis());
  ipcMain.handle('thesis:update', async (e, config) => {
    updateFundThesis(config);
    return getFundThesis();
  });

  // Hermes helpers
  async function handleHermes(action, data, history, openAiKey) {
    try {
      let prompt = '';
      if (action === 'score') {
        prompt = `Score the application for founder "${data}" against the current fund thesis. Return your full structured output as specified in your instructions.`;
      } else if (action === 'query') {
        prompt = `An investor is searching with this natural-language query: "${data}". List all founders, then return the ones that match, ranked, with a one-line reason each.`;
      } else if (action === 'pipeline') {
        prompt = `Return a summary of every founder currently in the pipeline, including status and current stage, for the dashboard view.`;
      } else if (action === 'chat') {
        prompt = `${data}\n\nIMPORTANT: Since this is a live conversation in the Chat Workspace, you MUST respond in the "chat" format (with 'type: "chat"', 'response': "your detailed markdown analysis...", 'referencedFounders': [...], 'toolsUsed': [...]). Do NOT return a raw 'query' or 'scoring' object. In the 'response' field, provide a comprehensive, deep-dive evaluation and analysis answering the user's request. First call list_founders, then call get_founder_dossier for each founder, check_claim_evidence, etc., as needed to load all necessary context, metrics, and facts before writing your analysis.`;
      }
      const result = await runHermes(prompt, history, openAiKey);
      
      let cleanedResult = result;
      if (typeof result === 'string') {
        let trimmed = result.trim();
        if (trimmed.startsWith('\`\`\`')) {
          const nextNewline = trimmed.indexOf('\n');
          if (nextNewline !== -1) {
            trimmed = trimmed.slice(nextNewline + 1);
          } else {
            trimmed = trimmed.slice(3);
          }
        }
        if (trimmed.endsWith('\`\`\`')) {
          trimmed = trimmed.slice(0, -3);
        }
        cleanedResult = trimmed.trim();
      }

      let parsedData;
      try {
        parsedData = JSON.parse(cleanedResult);
      } catch (err) {
        parsedData = result;
      }

      // Safety check: if chat action got a query or scoring response, convert it to a chat format
      if (action === 'chat' && parsedData && typeof parsedData === 'object' && parsedData.type !== 'chat') {
        let convertedResponse = '';
        if (parsedData.type === 'query') {
          convertedResponse = `### Search Results for "${parsedData.query || data}"\n\n${parsedData.reasoning || ''}\n\n`;
          if (parsedData.results && Array.isArray(parsedData.results)) {
            parsedData.results.forEach(r => {
              convertedResponse += `- **${r.founderName}** (${r.company}): Match Score: **${r.matchScore || r.founderScore || ''}**\n  *Recommendation:* **${r.recommendation || ''}**\n  *Match Reason:* ${r.matchReason || ''}\n\n`;
            });
          }
        } else if (parsedData.type === 'scoring') {
          convertedResponse = `### Evaluation of ${parsedData.founderName} (${parsedData.company})\n\n**Recommendation:** **${parsedData.recommendation}** | **Status:** **${parsedData.status}**\n\n#### Scores:\n- **Founder Score:** ${parsedData.scores?.founder?.value} (${parsedData.scores?.founder?.confidence} confidence)\n- **Market Score:** ${parsedData.scores?.market?.value} (${parsedData.scores?.market?.confidence} confidence)\n- **Idea vs. Market Score:** ${parsedData.scores?.idea?.value} (${parsedData.scores?.idea?.confidence} confidence)\n- **Trust Score:** ${parsedData.trustScore}%\n- **Momentum:** ${parsedData.momentum > 0 ? '+' : ''}${parsedData.momentum}\n\n#### Thesis Match:\n${parsedData.thesisMatch?.passes ? '✅ PASS' : '❌ FAIL'} — ${parsedData.thesisMatch?.details}\n\n#### Executive Summary:\n${parsedData.memo?.executiveSummary}\n\n#### Investment Thesis:\n${parsedData.memo?.investmentThesis}`;
        } else {
          convertedResponse = JSON.stringify(parsedData, null, 2);
        }
        parsedData = {
          type: 'chat',
          response: convertedResponse,
          referencedFounders: parsedData.results?.map(r => r.founderId) || (parsedData.founderId ? [parsedData.founderId] : []),
          toolsUsed: []
        };
      }

      if (action === 'score' && parsedData && parsedData.scores) {
        updateFounderData(data, {
          founderScore: parsedData.scores.founder?.value,
          marketScore: parsedData.scores.market?.value,
          ideaScore: parsedData.scores.idea?.value,
          trustScore: parsedData.trustScore,
          momentum: parsedData.momentum,
          recommendation: parsedData.recommendation,
          status: parsedData.status
        });
      }

      return { success: true, data: parsedData };
    } catch (err) {
      return { success: false, error: err.message };
    }
  }

  ipcMain.handle('hermes:score', (e, id) => handleHermes('score', id));
  ipcMain.handle('hermes:query', (e, text) => handleHermes('query', text));
  ipcMain.handle('hermes:pipeline', () => handleHermes('pipeline'));
  ipcMain.handle('hermes:chat', (e, text, history, openAiKey) => handleHermes('chat', text, history, openAiKey));
  ipcMain.handle('hermes:invoke', async (event, payload) => {
    return handleHermes(payload.action, payload.data, payload.history, payload.openAiKey);
  });

  const { exec } = require('child_process');
  
  ipcMain.handle('hermes:toggle', async (e, enable, openAiKey) => {
    if (enable) {
      if (hermesProcess) return { success: true, status: 'already running' };
      const localKey = process.env.HERMES_LOCAL_KEY || 'local-key';
      const keyToUse = openAiKey || '';
      return new Promise((resolve) => {
        hermesProcess = exec(`hermes config set API_SERVER_ENABLED true && hermes config set API_SERVER_KEY ${localKey} && hermes config set PROVIDER openai && hermes config set OPENAI_API_KEY ${keyToUse}`, (error) => {
          if (error) {
            console.log('Notice: Hermes Agent failed to start from UI toggle.');
            resolve({ success: false, error: error.message });
          } else {
            console.log('Hermes Agent started successfully on localhost:8642');
            resolve({ success: true });
          }
        });
      });
    } else {
      if (hermesProcess) {
        hermesProcess.kill();
        hermesProcess = null;
      }
      return { success: true };
    }
  });

  ipcMain.handle('db:query', async (event, { query, params }) => {
    console.log('[Electron IPC] Database query received:', query, params);
    return { success: true, rows: [] };
  });
}

let hermesProcess = null;
module.exports = {
  registerIpcHandlers,
  killHermesDaemon: () => {
    if (hermesProcess) {
      hermesProcess.kill();
      hermesProcess = null;
    }
  }
};
