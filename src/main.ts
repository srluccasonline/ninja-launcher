import { app, BrowserWindow, Menu } from 'electron';
import path from 'node:path';
import started from 'electron-squirrel-startup';

// Handle creating/removing shortcuts on Windows when installing/uninstalling.
if (started) {
  app.quit();
}

async function isOnline(): Promise<boolean> {
  // try a DNS resolve - lightweight
  try {
    await import('node:dns').then(dns => dns.promises.resolve('www.google.com'));
    return true;
  } catch (e) {
    return false;
  }
}

const createWindow = async () => {
  // Create the browser window.
  const mainWindow = new BrowserWindow({
    width: 800,
    height: 600,
    webPreferences: {
      preload: path.join(__dirname, 'preload.js'),
    },
    // Hide the menu bar for this window. On Windows/Linux you can press Alt
    // to reveal the menu; to fully remove menus app-wide, we also call
    // Menu.setApplicationMenu(null) below.
    autoHideMenuBar: true,
  });

  // and load the index.html of the app.
  const online = await isOnline();
  if (online) {
    // If there is an internet connection, load the desired URL.
    await mainWindow.loadURL('https://ninjabr-one.vercel.app');
  } else if (MAIN_WINDOW_VITE_DEV_SERVER_URL) {
    // DEV: If offline but local dev server is present, load the dev server (useful for development);
    await mainWindow.loadURL(MAIN_WINDOW_VITE_DEV_SERVER_URL);
  } else {
    await mainWindow.loadFile(
      path.join(__dirname, `../renderer/${MAIN_WINDOW_VITE_NAME}/index.html`),
    );
  }

  // Remove the menu for this window. This is a per-window call; we also
  // remove the application menu below to avoid having a menu available.
  mainWindow.removeMenu();

  // Open the DevTools.
  //mainWindow.webContents.openDevTools();
};

// This method will be called when Electron has finished
// initialization and is ready to create browser windows.
// Some APIs can only be used after this event occurs.
app.on('ready', () => {
  // Disable the application menu (works app-wide). On macOS, apps are
  // expected to have a menu bar so you might want to skip this on darwin.
  if (process.platform !== 'darwin') {
    Menu.setApplicationMenu(null);
  }
  createWindow();
});

// Quit when all windows are closed, except on macOS. There, it's common
// for applications and their menu bar to stay active until the user quits
// explicitly with Cmd + Q.
app.on('window-all-closed', () => {
  if (process.platform !== 'darwin') {
    app.quit();
  }
});

app.on('activate', () => {
  // On OS X it's common to re-create a window in the app when the
  // dock icon is clicked and there are no other windows open.
  if (BrowserWindow.getAllWindows().length === 0) {
    createWindow();
  }
});

// In this file you can include the rest of your app's specific main process
// code. You can also put them in separate files and import them here.
