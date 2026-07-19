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

  // Placeholder handler for future Hermes/AI communication
  ipcMain.handle('hermes:invoke', async (event, payload) => {
    console.log('[Electron IPC] Hermes invoke received with payload:', payload);
    return { success: true, message: 'Hermes response placeholder' };
  });

  // Placeholder handler for future Database operations
  ipcMain.handle('db:query', async (event, { query, params }) => {
    console.log('[Electron IPC] Database query received:', query, params);
    return { success: true, rows: [] };
  });
}

module.exports = {
  registerIpcHandlers,
};
