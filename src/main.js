const { app, BrowserWindow, Menu, shell } = require('electron');
const path = require('path');

app.setAppUserModelId('com.reloj.app'); // necesario para notificaciones en Windows
if (!app.requestSingleInstanceLock()) app.quit();

let win;
function crearVentana() {
  Menu.setApplicationMenu(null);
  win = new BrowserWindow({
    width: 1280, height: 800, minWidth: 900, minHeight: 600,
    title: 'Reloj', backgroundColor: '#0e1117',
    webPreferences: {
      backgroundThrottling: false,               // las alarmas y temporizadores siguen aunque esté minimizada
      autoplayPolicy: 'no-user-gesture-required' // permite que suene la alarma sin haber pulsado nada
    }
  });
  win.loadFile(path.join(__dirname, 'index.html'));
  win.webContents.setWindowOpenHandler(({ url }) => { shell.openExternal(url); return { action: 'deny' }; });
}

app.on('second-instance', () => { if (win) { if (win.isMinimized()) win.restore(); win.focus(); } });
app.whenReady().then(() => {
  crearVentana();
  if (app.isPackaged) {            // buscar actualizaciones solo en la versión instalada
    try { require('electron-updater').autoUpdater.checkForUpdatesAndNotify(); } catch (e) { console.error(e); }
  }
});
app.on('window-all-closed', () => app.quit());
