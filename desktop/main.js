/* =========================================================
   FAUNÓPOLIS — app para computador (Electron)
   - Abre o jogo numa janela própria (tela cheia com F11).
   - Salvamentos em ARQUIVO, em Documentos\Faunópolis\saves,
     além do armazenamento interno: o progresso fica no PC,
     sobrevive a atualizações e pode ser copiado/backup.
   ========================================================= */
'use strict';
const {app, BrowserWindow, ipcMain, shell, Menu, dialog} = require('electron');
const path = require('path');
const fs = require('fs');

const SAVE_DIR = path.join(app.getPath('documents'), 'Faunópolis', 'saves');
// v2.9: os manuais ficam fora do pacote do app (asarUnpack) para abrir no navegador padrão
const DOCS = path.join(__dirname, '..', 'docs').replace('app.asar' + path.sep, 'app.asar.unpacked' + path.sep);
const BAK_MS = 10 * 60 * 1000; // o backup guarda a gravação de pelo menos 10 min atrás
const safe = s => String(s).replace(/[^\w\-]+/g, '_').slice(0, 60) || 'slot';
function ensureDir(){ fs.mkdirSync(SAVE_DIR, {recursive: true}); }

/* ---------- Salvamentos (chamadas síncronas a partir do jogo) ---------- */
ipcMain.on('save:write', (e, slot, data, meta) => {
  try {
    ensureDir();
    const f = path.join(SAVE_DIR, safe(slot) + '.faunopolis');
    const tmp = f + '.tmp';
    fs.writeFileSync(tmp, data, 'utf8');
    // backup da versão anterior. v2.9: ao fechar o app o jogo grava 2 ou 3 vezes seguidas, e o
    // backup virava uma cópia idêntica do salvamento; agora ele só é trocado depois de 10 min.
    let bak = 0; try { bak = fs.statSync(f + '.bak').mtimeMs; } catch (_){}
    if (fs.existsSync(f) && Date.now() - bak > BAK_MS){ fs.copyFileSync(f, f + '.bak'); const n = new Date(); fs.utimesSync(f + '.bak', n, n); }
    fs.renameSync(tmp, f);
    if (meta) fs.writeFileSync(path.join(SAVE_DIR, safe(slot) + '.meta.json'), meta, 'utf8');
    e.returnValue = {ok: true, file: f};
  } catch (err){ e.returnValue = {ok: false, msg: err.message}; }
});
ipcMain.on('save:list', e => {
  try {
    ensureDir();
    e.returnValue = fs.readdirSync(SAVE_DIR).filter(n => n.endsWith('.faunopolis')).map(n => {
      const slot = n.replace(/\.faunopolis$/, ''), f = path.join(SAVE_DIR, n);
      let meta = null; try { meta = fs.readFileSync(path.join(SAVE_DIR, slot + '.meta.json'), 'utf8'); } catch (_){}
      return {slot, mtime: fs.statSync(f).mtimeMs, meta};
    });
  } catch (err){ e.returnValue = []; }
});
ipcMain.on('save:read', (e, slot) => {
  try { e.returnValue = fs.readFileSync(path.join(SAVE_DIR, safe(slot) + '.faunopolis'), 'utf8'); }
  catch (err){ e.returnValue = null; }
});
ipcMain.on('save:readBackup', (e, slot) => {
  try { e.returnValue = fs.readFileSync(path.join(SAVE_DIR, safe(slot) + '.faunopolis.bak'), 'utf8'); }
  catch (err){ e.returnValue = null; }
});
ipcMain.on('save:remove', (e, slot) => {
  for (const ext of ['.faunopolis', '.meta.json', '.faunopolis.bak']) { try { fs.unlinkSync(path.join(SAVE_DIR, safe(slot) + ext)); } catch (_){} }
  e.returnValue = true;
});
ipcMain.on('save:dir', e => { e.returnValue = SAVE_DIR; });
ipcMain.handle('save:open', () => { ensureDir(); return shell.openPath(SAVE_DIR); });

/* ---------- Janela ---------- */
let mainWin = null;
function openDoc(name){
  shell.openPath(path.join(DOCS, name)).then(err => { if (err) dialog.showErrorBox('Manual', 'Não foi possível abrir o manual:\n' + err); });
}
function createWindow(){
  const win = mainWin = new BrowserWindow({
    width: 1440, height: 900, minWidth: 1024, minHeight: 640,
    backgroundColor: '#1E2A2F', title: 'Faunópolis',
    icon: path.join(__dirname, '..', 'build', 'icon.png'),
    show: false,
    webPreferences: {preload: path.join(__dirname, 'preload.js'), contextIsolation: true, nodeIntegration: false, backgroundThrottling: false}
  });
  win.once('ready-to-show', () => { win.maximize(); win.show(); });
  win.loadFile(path.join(__dirname, '..', 'index.html'));
  // links externos (créditos, manuais online) abrem no navegador padrão
  // v2.9: o manual (arquivo local) abre a partir da pasta docs desempacotada; outros file:// são ignorados
  win.webContents.setWindowOpenHandler(({url}) => {
    if (/^https?:/.test(url)) shell.openExternal(url);
    else if (/^file:/.test(url)){ const m = /\/docs\/([\w-]+\.(?:html|pdf))(?:[?#]|$)/.exec(url); if (m) openDoc(m[1]); }
    return {action: 'deny'};
  });
  // "Exportar jogo": pergunta onde salvar o arquivo
  win.webContents.session.on('will-download', (ev, item) => {
    const p = dialog.showSaveDialogSync(win, {title: 'Exportar jogo', defaultPath: path.join(app.getPath('documents'), item.getFilename()), filters: [{name: 'Jogo do Faunópolis', extensions: ['faunopolis']}]});
    if (p) item.setSavePath(p); else item.cancel();
  });
  const menu = Menu.buildFromTemplate([
    {label: 'Jogo', submenu: [
      {label: 'Abrir pasta de jogos salvos', click: () => { ensureDir(); shell.openPath(SAVE_DIR); }},
      {type: 'separator'},
      {label: 'Tela cheia', accelerator: 'F11', role: 'togglefullscreen'},
      {label: 'Recarregar', accelerator: 'Ctrl+R', role: 'reload'},
      {type: 'separator'},
      {label: 'Sair', role: 'quit'}
    ]},
    {label: 'Ajuda', submenu: [
      {label: 'Manual do jogo', click: () => openDoc('MANUAL_DO_JOGO.html')},
      {label: 'Manual de instalação', click: () => openDoc('MANUAL_DE_INSTALACAO.html')},
      {label: 'Ferramentas de desenvolvedor', accelerator: 'Ctrl+Shift+I', role: 'toggleDevTools'},
      {label: 'Sobre', click: () => dialog.showMessageBox(win, {title: 'Faunópolis', message: 'Faunópolis ' + app.getVersion(), detail: 'Jogos salvos em:\n' + SAVE_DIR})}
    ]}
  ]);
  Menu.setApplicationMenu(menu);
}
// v2.9: uma janela só — duas abertas ao mesmo tempo gravariam por cima do mesmo salvamento
if (!app.requestSingleInstanceLock()) app.quit();
else {
  app.on('second-instance', () => { if (mainWin){ if (mainWin.isMinimized()) mainWin.restore(); mainWin.focus(); } });
  app.whenReady().then(createWindow);
}
app.on('window-all-closed', () => app.quit());
