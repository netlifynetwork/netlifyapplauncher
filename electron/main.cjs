const { app, BrowserWindow, ipcMain, shell, dialog } = require('electron');
const path = require('node:path');
function createWindow(){const win=new BrowserWindow({width:1280,height:820,minWidth:760,minHeight:600,backgroundColor:'#080d20',title:'Netlify Launcher',webPreferences:{preload:path.join(__dirname,'preload.cjs'),contextIsolation:true,nodeIntegration:false}});if(!app.isPackaged)win.loadURL('http://127.0.0.1:5173');else win.loadFile(path.join(__dirname,'../dist/index.html'));}
app.whenReady().then(()=>{ipcMain.handle('open-external',(_,url)=>shell.openExternal(url));ipcMain.handle('choose-folder',async()=>{const r=await dialog.showOpenDialog({properties:['openDirectory','createDirectory']});return r.canceled?null:r.filePaths[0];});createWindow();app.on('activate',()=>{if(BrowserWindow.getAllWindows().length===0)createWindow();});});
app.on('window-all-closed',()=>{if(process.platform!=='darwin')app.quit();});
