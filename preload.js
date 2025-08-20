const { contextBridge, ipcRenderer } = require('electron');

contextBridge.exposeInMainWorld('electronAPI', {
    addTodo: (text) => ipcRenderer.invoke('add-todo', text),
    getTodos: () => ipcRenderer.invoke('get-todos'),
    deleteTodo: (id) => ipcRenderer.invoke('delete-todo', id)
});