const { BrowserWindow } = require('electron');
const path = require('path');

function createMainWindow(preloadPath) {
  const win = new BrowserWindow({
    width: 1600,
    height: 1000,
    minWidth: 1200,
    minHeight: 800,
    backgroundColor: '#FFFFFF',
    title: 'The VC Brain',
    icon: path.join(__dirname, '../assets/foundry.png'),
    autoHideMenuBar: true,
    webPreferences: {
      preload: preloadPath,
      contextIsolation: true,
      nodeIntegration: false,
      sandbox: true,
    },
  });

  return win;
}

module.exports = {
  createMainWindow,
};
