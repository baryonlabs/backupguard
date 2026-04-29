import { contextBridge } from 'electron';

contextBridge.exposeInMainWorld('backupguard', {
  appVersion: '0.1.0-mock'
});
