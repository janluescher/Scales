const { contextBridge } = require('electron');
contextBridge.exposeInMainWorld('env', { appName: 'Music Scales App' });
