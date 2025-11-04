// Імпортуємо модулі 'app' (керує життєвим циклом)
// та 'BrowserWindow' (створює вікна)
const { app, BrowserWindow } = require('electron');
const path = require('path');

// Функція для створення вікна
function createWindow() {
  // Створюємо нове вікно браузера
  const win = new BrowserWindow({
    width: 800,
    height: 600,
    webPreferences: {
      // за потреби додай preload: path.join(__dirname, 'preload.js')
      contextIsolation: true
    }
  });

  // Завантажуємо файл index.html у це вікно
  win.loadFile(path.join(__dirname, 'index.html'));
}

// Викликаємо createWindow(), коли Electron готовий
app.whenReady().then(() => {
  createWindow();

  // Для macOS: відкривати нове вікно, якщо всі були закриті,
  // коли користувач тисне на іконку програми в Dock
  app.on('activate', () => {
    if (BrowserWindow.getAllWindows().length === 0) {
      createWindow();
    }
  });
});

// Закриваємо додаток, коли всі вікна закриті
// (окрім macOS, де це стандартна поведінка)
app.on('window-all-closed', () => {
  if (process.platform !== 'darwin') {
    app.quit();
  }
});
