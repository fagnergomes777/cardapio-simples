const { app, BrowserWindow, nativeTheme, Menu, shell, ipcMain } = require("electron");

function createWindow() {
  nativeTheme.themeSource = "dark";
  const win = new BrowserWindow({
    width: 800,
    height: 600,
    webPreferences: {
      nodeIntegration: true,
      contextIsolation: false,
    },
  });
  Menu.setApplicationMenu(Menu.buildFromTemplate(template));
  win.loadFile("../src/app/index.html");
}

app.whenReady().then(() => {
  createWindow();
  app.on("activate", () => {
    if (BrowserWindow.getAllWindows().length === 0) createWindow();
  });
});

app.on("window-all-closed", () => {
  if (process.platform !== "darwin") app.quit();
});

// MENU
const template = [
  {
    label: "Menu",
    submenu: [
      {
        label: "Novo item",
        click: () => {
          BrowserWindow.getFocusedWindow().webContents.send("novo-item");
        },
      },
      {
        label: "Limpar cardápio",
        click: () => {
          BrowserWindow.getFocusedWindow().webContents.send("limpar-cardapio");
        },
      },
      {
        label: "Sobre",
        click: () => {
          BrowserWindow.getFocusedWindow().webContents.send("sobre");
        },
      },
      { type: "separator" },
      {
        label: "Sair",
        click: () => app.quit(),
        accelerator: "Alt+F4",
      },
    ],
  },
  {
    label: "Exibir",
    submenu: [
      { label: "Recarregar", role: "reload" },
      { label: "Ferramentas do desenvolvedor", role: "toggleDevTools" },
      { type: "separator" },
      { label: "Aumentar Zoom", role: "zoomIn" },
      { label: "Restaurar zoom padrão", role: "resetZoom" },
      { label: "Reduzir zoom", role: "zoomOut" },
    ],
  },
  {
    label: "Ajuda",
    submenu: [
      {
        label: "Documentação Electron",
        click: () => shell.openExternal("https://www.electronjs.org/docs/latest/"),
      },
    ],
  },
];

// IPC LISTENERS
ipcMain.on("novo-item", (event) => {
  event.sender.send("focus-nome");
});

ipcMain.on("limpar-cardapio", (event) => {
  event.sender.send("executar-limpar-cardapio");
});

ipcMain.on("sobre", (event) => {
  event.sender.send("executar-sobre");
});
