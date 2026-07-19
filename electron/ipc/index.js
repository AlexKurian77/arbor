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

  const { founders, getFundThesis, updateFundThesis } = require('../backend/dataset');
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
  async function handleHermes(action, data) {
    try {
      let prompt = '';
      if (action === 'score') {
        prompt = `Score the application for founder "${data}" against the current fund thesis. Return your full structured output as specified in your instructions.`;
      } else if (action === 'query') {
        prompt = `An investor is searching with this natural-language query: "${data}". List all founders, then return the ones that match, ranked, with a one-line reason each.`;
      } else if (action === 'pipeline') {
        prompt = `Return a summary of every founder currently in the pipeline, including status and current stage, for the dashboard view.`;
      } else if (action === 'chat') {
        prompt = data;
      }
      const result = await runHermes(prompt);
      try {
        return { success: true, data: JSON.parse(result) };
      } catch (err) {
        return { success: true, data: result };
      }
    } catch (err) {
      return { success: false, error: err.message };
    }
  }

  ipcMain.handle('hermes:score', (e, id) => handleHermes('score', id));
  ipcMain.handle('hermes:query', (e, text) => handleHermes('query', text));
  ipcMain.handle('hermes:pipeline', () => handleHermes('pipeline'));
  ipcMain.handle('hermes:chat', (e, text) => handleHermes('chat', text));

  ipcMain.handle('hermes:invoke', async (event, payload) => {
    return handleHermes(payload.action, payload.data);
  });

  ipcMain.handle('db:query', async (event, { query, params }) => {
    console.log('[Electron IPC] Database query received:', query, params);
    return { success: true, rows: [] };
  });
}

module.exports = {
  registerIpcHandlers,
};
