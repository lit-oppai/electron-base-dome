/*
 * @Author: zhanghengxin zhanghengxinwork@gmail.com
 * @Date: 2025-02-17 14:09:47
 * @LastEditors: zhanghengxinwork@gmail.com
 * @LastEditTime: 2025-03-08 13:09:10
 * @FilePath: /electron-base-dome/src/main.js
 * @Description: 
 * 
 * Copyright (c) 2025 by Author, All Rights Reserved.
 */
const { app, BrowserWindow, Menu, Tray, Notification, ipcMain } = require('electron');
const path = require('path');
const fs = require('fs');

// 主窗口
let mainWindow = null;
// 托盘
let tray = null;

// 创建主窗口
const createWindow = () => {
  mainWindow = new BrowserWindow({
    width: 800,
    height: 600,
    // 性能优化
    webPreferences: {
      nodeIntegration: true,
      contextIsolation: false  // 开发时临时设置
    },
  });

  console.log('正在加载页面...')
  mainWindow.loadFile(path.join(__dirname, 'renderer/index.html'));
  
  // 打开开发者工具
  mainWindow.webContents.openDevTools();

  // 添加页面加载事件监听
  mainWindow.webContents.on('did-fail-load', (event, errorCode, errorDescription) => {
    console.error('页面加载失败:', errorCode, errorDescription);
  });

  mainWindow.webContents.on('did-finish-load', () => {
    console.log('页面加载完成');
  });

  // 自定义菜单
  const menuTemplate = [
    {
      label: "${app.status}",
      submenu: [
        {
          label: '退出',
          role: 'quit',
          click: () => app.quit(),
          accelerator: 'Command+Q',
        },
      ],
    },
    {
      label: "开发",
      submenu: [
        {
          label: "打开开发者工具",
          role: "toggleDevTools",
          click: () => mainWindow.webContents.openDevTools(),
          accelerator: 'Command+I',
        },
      ],
    },
  ];
  Menu.setApplicationMenu(Menu.buildFromTemplate(menuTemplate));

  // 系统托盘
  tray = new Tray(path.join(__dirname, 'icon.png'));
  tray.setToolTip('我的待办事项');
};



// 托盘
ipcMain.handle('save-todo', (event, todo) => {
  const todos = JSON.parse(fs.readFileSync(path.join(__dirname, 'todos.json'), 'utf-8'));
  todos.push(todo);
  fs.writeFileSync(path.join(__dirname, 'todos.json'), JSON.stringify(todos, null, 2));

  new Notification({
    title: '提醒',
    body: '任务已保存',
  }).show();
});

// 启动
app.whenReady().then(() => {
  createWindow();
  // createTray();
});

