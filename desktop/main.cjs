'use strict';

const { app, BrowserWindow, Menu, dialog, session } = require('electron');
const path = require('node:path');

const HOME = 'http://mhsd.doutenet.com/web/';
const DEFAULT_ZOOM_FACTOR = 0.8;
const TITLE = '欧阳漫画｜知乎小说推广授权 / 提取素材：微信小程序「抖特网络」｜注册邀请码：66688｜客服微信：mechodd';
app.setName('欧阳漫画');
// Preserve the profile used by existing installations.
app.setPath('userData', path.join(app.getPath('appData'), '漫画制作工具'));
app.setAppUserModelId('com.comicweb.desktop');
let mainWindow;
let quitting = false;
const webPreferences = {
  nodeIntegration: false, contextIsolation: true, sandbox: true,
  webSecurity: true, partition: 'persist:comic-web', zoomFactor: DEFAULT_ZOOM_FACTOR
};

function isWebUrl(value) {
  try { return ['http:', 'https:'].includes(new URL(value).protocol); }
  catch { return false; }
}
function activeContents(win) {
  return win?.webContents;
}
function showLoadError(win, contents, code) {
  if (quitting || win.isDestroyed() || contents.isDestroyed()) return;
  dialog.showMessageBox(win, {
    type: 'warning', title: TITLE, message: '暂时无法连接漫画服务',
    detail: `请检查网络连接，或稍后重试。错误代码：${code}`,
    buttons: ['重新连接', '稍后再试'], defaultId: 0, cancelId: 1
  }).then(({ response }) => {
    if (response === 0 && !win.isDestroyed() && !contents.isDestroyed()) contents.loadURL(HOME).catch(() => {});
  });
}
function keepWindowTitle(win) {
  win.setTitle(TITLE);
  win.on('page-title-updated', event => { event.preventDefault(); win.setTitle(TITLE); });
}
function attachRemoteContents(contents, win) {
  // Override any zoom saved by an older installation after the first page loads.
  contents.once('did-finish-load', () => contents.setZoomFactor(DEFAULT_ZOOM_FACTOR));
  contents.on('will-navigate', (event, url) => { if (!isWebUrl(url)) event.preventDefault(); });
  contents.on('will-redirect', (event, url) => { if (!isWebUrl(url)) event.preventDefault(); });
  contents.setWindowOpenHandler(({ url }) => {
    if (!isWebUrl(url) && !url.startsWith('blob:') && url !== 'about:blank') return { action: 'deny' };
    return {
      action: 'allow', overrideBrowserWindowOptions: {
        title: TITLE, icon: path.join(__dirname, 'icon.ico'), width: 1100,
        height: 800, autoHideMenuBar: true, webPreferences
      }
    };
  });
  contents.on('did-create-window', child => {
    keepWindowTitle(child);
    attachRemoteContents(child.webContents, child);
  });
  contents.on('did-fail-load', (_event, code, _description, _url, isMainFrame) => {
    if (isMainFrame && code !== -3) showLoadError(win, contents, code);
  });
  contents.on('render-process-gone', () => showLoadError(win, contents, 'RENDERER_EXIT'));
}
function changeZoom(win, delta) {
  const contents = activeContents(win);
  if (!contents || contents.isDestroyed()) return;
  if (delta === 0) contents.setZoomFactor(DEFAULT_ZOOM_FACTOR);
  else contents.setZoomLevel(contents.getZoomLevel() + delta);
}

if (!app.requestSingleInstanceLock()) {
  app.quit();
} else {
  app.on('second-instance', () => {
    if (!mainWindow || mainWindow.isDestroyed()) return;
    if (mainWindow.isMinimized()) mainWindow.restore();
    mainWindow.show();
    mainWindow.focus();
  });
  app.whenReady().then(async () => {
    const webSession = session.fromPartition('persist:comic-web');
    webSession.setPermissionRequestHandler((_contents, permission, callback) => callback(permission === 'clipboard-sanitized-write'));
    webSession.setPermissionCheckHandler((_contents, permission) => permission === 'clipboard-sanitized-write');
    webSession.on('will-download', (_event, item) => {
      item.setSaveDialogOptions({ title: '保存漫画文件', buttonLabel: '保存' });
      item.on('done', (_downloadEvent, state) => {
        if (state === 'interrupted' && !quitting && mainWindow && !mainWindow.isDestroyed()) {
          dialog.showMessageBox(mainWindow, { type: 'warning', title: TITLE, message: '下载中断，请检查网络后重新下载。' });
        }
      });
    });
    Menu.setApplicationMenu(Menu.buildFromTemplate([
      { label: '操作', submenu: [
        { label: '返回', accelerator: 'Alt+Left', click: (_item, win) => { const c = activeContents(win); if (c?.navigationHistory.canGoBack()) c.navigationHistory.goBack(); } },
        { label: '刷新', accelerator: 'CmdOrCtrl+R', click: (_item, win) => activeContents(win)?.reload() },
        { label: '刷新页面', accelerator: 'F5', click: (_item, win) => activeContents(win)?.reload() },
        { label: '回到首页', click: () => mainWindow?.webContents.loadURL(HOME).catch(() => {}) },
        { type: 'separator' }, { role: 'quit', label: '退出' }
      ] },
      { label: '编辑', submenu: [
        { role: 'undo', label: '撤销' }, { role: 'redo', label: '重做' }, { type: 'separator' },
        { role: 'cut', label: '剪切' }, { role: 'copy', label: '复制' },
        { role: 'paste', label: '粘贴' }, { role: 'selectAll', label: '全选' }
      ] },
      { label: '窗口', submenu: [
        { label: '恢复默认缩放（80%）', accelerator: 'CmdOrCtrl+0', click: (_item, win) => changeZoom(win, 0) },
        { label: '放大', accelerator: 'CmdOrCtrl+Plus', click: (_item, win) => changeZoom(win, 0.5) },
        { label: '缩小', accelerator: 'CmdOrCtrl+-', click: (_item, win) => changeZoom(win, -0.5) },
        { role: 'togglefullscreen', label: '全屏' }
      ] }
    ]));
    mainWindow = new BrowserWindow({
      title: TITLE, width: 1440, height: 940, minWidth: 1000, minHeight: 680,
      icon: path.join(__dirname, 'icon.ico'), backgroundColor: '#09090b',
      autoHideMenuBar: true, show: false,
      webPreferences
    });
    keepWindowTitle(mainWindow);
    attachRemoteContents(mainWindow.webContents, mainWindow);
    mainWindow.once('ready-to-show', () => mainWindow.show());
    setTimeout(() => { if (!mainWindow.isDestroyed()) mainWindow.show(); }, 1500).unref();
    await mainWindow.loadURL(HOME).catch(() => {});
  }).catch(error => { console.error(error.message); app.quit(); });
}
app.on('before-quit', () => { quitting = true; });
app.on('window-all-closed', () => app.quit());
