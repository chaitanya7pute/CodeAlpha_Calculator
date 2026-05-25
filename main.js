// Task 2: Calculator.

  // { app, BrowserWindow } → Destructuring import: pulls out two specific objects from Electron.
  // app → Controls the lifecycle of your application (start, quit, etc.).
  // BrowserWindow → Creates and manages application windows.
  // require('electron') → Loads the Electron library.
const { app, BrowserWindow } = require('electron');

  // Defines a function to create a new window.
function createWindow() {

    // Creates a new window object.
  const win = new BrowserWindow({
    width: 400,
    height: 600,

      // Allows Node.js features inside your HTML/JS (so you can use require in frontend code).
    webPreferences: {
      nodeIntegration: true
    }
  });

    // Hides the default menu bar (File, Edit, etc.).
  win.setMenuBarVisibility(false); // hides default menu bar
  
    // Loads your calculator’s HTML file into the window.
  win.loadFile('index.html');      // loads your calculator
}

  // app.whenReady() → Waits until Electron is fully initialized.
  // .then(createWindow) → Calls createWindow once ready.
app.whenReady().then(createWindow);

  // Event listener: Runs when all windows are closed.
app.on('window-all-closed', () => {

    // process.platform → Detects operating system.
    // !== 'darwin' → Checks if OS is not macOS (macOS keeps apps running even with no windows).
    // app.quit() → Quits the app on Windows/Linux.  
  if (process.platform !== 'darwin') app.quit();
});
