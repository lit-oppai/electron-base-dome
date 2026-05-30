/*
 * @Author: zhanghengxin zhanghengxinwork@gmail.com
 * @Date: 2025-02-17 15:19:46
 * @LastEditors: zhanghengxinwork@gmail.com
 * @LastEditTime: 2025-02-17 15:54:56
 * @FilePath: /electron-base-dome/src/preload.js
 * @Description: 
 * 
 * Copyright (c) 2025 by Author, All Rights Reserved.
 */
const { contextBridge, ipcRenderer } = require('electron');

// 安全暴露 IPC 方法给渲染进程
contextBridge.exposeInMainWorld('electron', {
  saveTodo: (todo) => ipcRenderer.invoke('save-todo', todo),
});
