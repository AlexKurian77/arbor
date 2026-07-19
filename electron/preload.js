const { contextBridge, ipcRenderer } = require('electron');

contextBridge.revealInMainWorld('api', {
  version: '1.0.0',
  platform: process.platform,
  
  // System Ping test
  ping: () => ipcRenderer.invoke('system:ping'),
  
  // Get platform and system details
  getInfo: () => ipcRenderer.invoke('system:getInfo'),

  // Secure channel invocation whitelist
  invoke: (channel, data) => {
    const whitelist = [
      'system:ping',
      'system:getInfo',
      'hermes:invoke',
      'db:query'
    ];
    
    if (whitelist.includes(channel)) {
      return ipcRenderer.invoke(channel, data);
    }
    return Promise.reject(new Error(`Blocked invocation on unauthorized channel: ${channel}`));
  }
});
