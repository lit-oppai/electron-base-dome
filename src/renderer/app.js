/*
 * @Author: zhanghengxin zhanghengxinwork@gmail.com
 * @Date: 2025-02-17 15:19:55
 * @LastEditors: zhanghengxinwork@gmail.com
 * @LastEditTime: 2025-02-17 15:55:14
 * @FilePath: /electron-base-dome/src/renderer/app.js
 * @Description: 
 * 
 * Copyright (c) 2025 by Author, All Rights Reserved.
 */
document.getElementById('saveBtn').addEventListener('click', async () => {
  const input = document.getElementById('todoInput');
  const todo = { text: input.value, done: false };
  
  // 通过预加载脚本调用主进程
  await window.electronAPI.saveTodo(todo);
  input.value = '';
  
  // 更新界面
  loadTodos();
});

// 加载任务列表
async function loadTodos() {
  const todos = await window.electronAPI.loadTodos();
  const list = document.getElementById('todoList');
  list.innerHTML = todos.map(todo => `
    <li class="${todo.done ? 'done' : ''}">${todo.text}</li>
  `).join('');
}

// 初始化加载
loadTodos();
