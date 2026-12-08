const { app, BrowserWindow, Menu, shell, ipcMain } = require('electron');
const path = require('path');

app.setAppUserModelId('com.reloj.app'); // necesario para notificaciones en Windows
if (!app.requestSingleInstanceLock()) app.quit();

const prefs = () => ({
  preload: path.join(__dirname, 'preload.js'),
  backgroundThrottling: false,               // alarmas y temporizadores siguen con la ventana minimizada
  autoplayPolicy: 'no-user-gesture-required' // la alarma puede sonar sin haber pulsado nada
});

let win;
function crearVentana() {
  Menu.setApplicationMenu(null);
  win = new BrowserWindow({ width: 1280, height: 800, minWidth: 900, minHeight: 600, title: 'Reloj', backgroundColor: '#0e1117', webPreferences: prefs() });
  win.loadFile(path.join(__dirname, 'index.html'));
  win.webContents.setWindowOpenHandler(({ url }) => { shell.openExternal(url); return { action: 'deny' }; });
  win.on('closed', () => app.quit());
}

const tam = { reloj: [300, 200], actividad: [320, 220], pomodoro: [300, 240] };
function abrirWidget(k) {
  if (!tam[k]) return;
  const w = new BrowserWindow({ width: tam[k][0], height: tam[k][1], minWidth: 220, minHeight: 140, frame: false, alwaysOnTop: true, backgroundColor: '#0e1117', title: 'Reloj · ' + k, webPreferences: prefs() });
  w.setAlwaysOnTop(true, 'floating');
  w.loadFile(path.join(__dirname, 'widget.html'), { hash: k });
}

ipcMain.on('zoom', (e, f) => e.sender.setZoomFactor(Math.min(2, Math.max(0.6, +f || 1))));
ipcMain.on('widget', (e, k) => abrirWidget(k));
ipcMain.on('pin', (e, v) => BrowserWindow.fromWebContents(e.sender)?.setAlwaysOnTop(!!v, 'floating'));
ipcMain.on('closew', e => BrowserWindow.fromWebContents(e.sender)?.close());

app.on('second-instance', () => { if (win) { if (win.isMinimized()) win.restore(); win.focus(); } });
app.whenReady().then(() => {
  crearVentana();
  if (app.isPackaged) {
    try { require('electron-updater').autoUpdater.checkForUpdatesAndNotify(); } catch (e) { console.error(e); }
  }
});
app.on('window-all-closed', () => app.quit());
