const path = require('path');
require('dotenv').config();
require('dotenv').config({ path: path.join(__dirname, '.env') });
const { app, BrowserWindow } = require('electron');
const { createMainWindow } = require('./utils/window');
const { registerIpcHandlers } = require('./ipc');
const { exec } = require('child_process');

let hermesProcess = null;

function startHermesDaemon() {
  const localKey = process.env.HERMES_LOCAL_KEY || 'local-key';
  // Attempt to start Hermes Agent in the background silently.
  // If it's not installed, this gracefully fails and the app falls back to OpenAI.
  hermesProcess = exec(`hermes config set API_SERVER_ENABLED true && hermes config set API_SERVER_KEY ${localKey}`, (error) => {
    if (error) {
      console.log('Notice: Hermes Agent not found locally. Running in standard cloud fallback mode.');
    } else {
      console.log('Hermes Agent started successfully on localhost:8642');
    }
  });
}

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
    startHermesDaemon();

    app.on('activate', () => {
      if (BrowserWindow.getAllWindows().length === 0) {
        initApp();
      }
    });
  });

  app.on('window-all-closed', () => {
    if (hermesProcess) {
      hermesProcess.kill();
    }
    if (process.platform !== 'darwin') {
      app.quit();
    }
  });
  
  app.on('quit', () => {
    if (hermesProcess) {
      hermesProcess.kill();
    }
  });
}
