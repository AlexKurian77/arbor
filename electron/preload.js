const { contextBridge, ipcRenderer } = require('electron');

contextBridge.exposeInMainWorld('api', {
  version: '1.0.0',
  platform: process.platform,
  
  // System
  ping: () => ipcRenderer.invoke('system:ping'),
  getInfo: () => ipcRenderer.invoke('system:getInfo'),
  
  // Hermes AI
  toggleHermes: (enable, openAiKey) => ipcRenderer.invoke('hermes:toggle', enable, openAiKey),
  scoreFounder: (founderId) => ipcRenderer.invoke('hermes:score', founderId),
  queryFounders: (queryText) => ipcRenderer.invoke('hermes:query', queryText),
  getPipeline: () => ipcRenderer.invoke('hermes:pipeline'),
  chat: (message, history, openAiKey) => ipcRenderer.invoke('hermes:chat', message, history, openAiKey),
  
  // Thesis
  getThesis: () => ipcRenderer.invoke('thesis:get'),
  updateThesis: (config) => ipcRenderer.invoke('thesis:update', config),
  
  // Direct data access (no AI needed)
  getFounders: () => ipcRenderer.invoke('data:founders'),
  getSignals: (founderId) => ipcRenderer.invoke('data:signals', founderId),
  getEvidence: (founderId) => ipcRenderer.invoke('data:evidence', founderId),
  getMemos: () => ipcRenderer.invoke('data:memos'),
  getIntelligence: () => ipcRenderer.invoke('data:intelligence'),
  getPortfolio: () => ipcRenderer.invoke('data:portfolio'),
  getCompanies: () => ipcRenderer.invoke('data:companies'),
  
  // Generic secure invoke
  getSystemLogs: () => ipcRenderer.invoke('system:logs'),
  invoke: (channel, data) => {
    const whitelist = [
      'system:ping', 'system:getInfo', 'system:logs',
      'hermes:toggle', 'hermes:invoke', 'hermes:score', 'hermes:query', 'hermes:pipeline', 'hermes:chat',
      'thesis:get', 'thesis:update',
      'data:founders', 'data:signals', 'data:evidence', 'data:memos',
      'data:intelligence', 'data:portfolio', 'data:companies',
      'db:query'
    ];
    if (whitelist.includes(channel)) {
      return ipcRenderer.invoke(channel, data);
    }
    return Promise.reject(new Error(`Blocked invocation on unauthorized channel: ${channel}`));
  }
});
