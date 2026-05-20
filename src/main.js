const { app, BrowserWindow } = require('electron');
const path = require('node:path');

// Handle creating/removing shortcuts on Windows when installing/uninstalling.
if (require('electron-squirrel-startup')) {
  app.quit();
}

const createWindow = () => {
  // Create the browser window.
  const mainWindow = new BrowserWindow({
    width: 1000,
    height: 800,
    // Agar menu File, Edit, dll hilang (lebih profesional)
    autoHideMenuBar: true, 
    // Memasang logo di pojok jendela aplikasi
    icon: path.join(__dirname, 'icon.png'), 
    webPreferences: {
      preload: MAIN_WINDOW_PRELOAD_WEBPACK_ENTRY,
    },
  });

  // Memuat langsung dari GitHub Pages kamu
  mainWindow.loadURL('https://whitecat-12.github.io/sea-route/');

  // Matikan DevTools agar tidak muncul jendela kode saat aplikasi dibuka
  // mainWindow.webContents.openDevTools();
};

app.whenReady().then(() => {
  createWindow();

  app.on('activate', () => {
    if (BrowserWindow.getAllWindows().length === 0) {
      createWindow();
    }
  });
});

app.on('window-all-closed', () => {
  if (process.platform !== 'darwin') {
    app.quit();
  }
});