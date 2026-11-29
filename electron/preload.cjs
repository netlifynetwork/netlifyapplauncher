const {contextBridge,ipcRenderer}=require('electron');
contextBridge.exposeInMainWorld('launcher',{openExternal:(url)=>ipcRenderer.invoke('open-external',url),chooseFolder:()=>ipcRenderer.invoke('choose-folder')});
