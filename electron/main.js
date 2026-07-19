const path = require('path');
require('dotenv').config();
require('dotenv').config({ path: path.join(__dirname, '.env') });
const { app, BrowserWindow } = require('electron');
const { createMainWindow } = require('./utils/window');
const { registerIpcHandlers, killHermesDaemon } = require('./ipc');

const gotTheLock = app.requestSingleInstanceLock();
let mainWindow = null;

if (!gotTheLock) {
  app.quit();
} else {
  app.on('second-instance', () => {
    if (mainWindow) {
      if (mainWindow.isMinimized()) mainWindow.restore();
      mainWindow.focus();
    }
  });

  const isDev = !app.isPackaged && !process.argv.includes('--prod') && !process.argv.includes('--production');

  function initApp() {
    // Setup IPC Handlers
    registerIpcHandlers();

    // Create Main Window
    const preloadPath = path.join(__dirname, 'preload.js');
    mainWindow = createMainWindow(preloadPath);

    // Dev Server loading vs Production Build loading
    if (isDev) {
      mainWindow.loadURL('http://localhost:5173');
      mainWindow.webContents.openDevTools({ mode: 'detach' });
    } else {
      mainWindow.loadFile(path.join(__dirname, '../frontend/dist/index.html'));
    }

    mainWindow.on('closed', () => {
      mainWindow = null;
    });
  }

  app.whenReady().then(() => {
    initApp();

    app.on('activate', () => {
      if (BrowserWindow.getAllWindows().length === 0) {
        initApp();
      }
    });
  });

  app.on('window-all-closed', () => {
    killHermesDaemon();
    if (process.platform !== 'darwin') {
      app.quit();
    }
  });
  
  app.on('quit', () => {
    killHermesDaemon();
  });
}
